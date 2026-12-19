import {Euler, Matrix3, Matrix4, Quaternion, Ray, Vector3} from 'three'
import {chains, clamp, isHand, joints, rangeFor, sideOf, sideSign, sides} from './joints.mjs'
import {Shoulder} from './shoulder.mjs'
import {Knee} from './knee.mjs'

const rad = Math.PI / 180
const down = new Vector3(0,-1,0), forward = new Vector3(0,0,1)
const vec = (a,b) => new Vector3().subVectors(b,a)
function rotation(id,values,out=new Quaternion(),hinge) {
  const {axes,order}=joints[id]
  const r=new Euler(0,0,0,order)
  for (let i=0;i<axes.length;i++) {
    const {component,sign}=axes[i]
    r[component]=sign*values[i]*rad
  }
  out.setFromEuler(r)
  if (hinge) {
    // Carry the first control axis through exactly the rotations that
    // precede it. The signed moment uses positive local coordinates.
    const axis=axes[0].component
    hinge.set(0,0,0)
    hinge[axis]=1
    if (order[0]!==axis.toUpperCase()) {
      for (const c of order.slice(order.indexOf(axis.toUpperCase()))) r[c.toLowerCase()]=0
      hinge.applyEuler(r)
    }
  }
  return out
}

// Return anatomical radians in the same order as the editor controls.
export function jointAngles(id,q,r=new Euler()) {
  const {axes,order}=joints[id]
  r.setFromQuaternion(q,order)
  return axes.map(({component,sign})=>sign*r[component])
}

// Anatomical references shared by the muscle lines, mesh and contact layers.
export function resolveFrame(rig,name,side) {
  if (name==='blade' || name==='collar') return rig.byName['clavicle_'+side].shoulder[name]
  if (name==='patella') return rig.byName['calf_'+side].knee
  if (name==='ulna' || name==='radius') return rig.byName['lowerarm_'+side][name]
  const bone=rig.byName[name+'_'+side]??rig.byName[name]
  if (!bone) throw Error('Missing anatomical frame '+name+' '+side)
  return bone
}

// Build the anatomical frame with -Y along the long axis and Z in the
// preferred flexion plane. The source pose has both elbows partly bent.
function basis(direction, front) {
  const y = direction.clone().normalize().negate()
  const x = new Vector3().crossVectors(y,front).normalize()
  const z = new Vector3().crossVectors(x,y)
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x,y,z))
}

// Atlas palm coordinates in units of wrist-to-middle-knuckle length.
// The thumb metacarpal starts on the carpus, proximal to the skin rig's
// thenar landmark. Use the same map with and without the anatomy pack.
export function palmPoint(out,sign,x,y,z) {
  const dist=808-y
  return out.set(-sign*(z-114-.21*dist)*.78,-dist,(sign*x-253-.11*dist)*.83).divideScalar(91)
}

function palmFrame(anchors,side) {
  const at=id=>anchors[side+'-'+id]
  return basis(vec(at('hand'),at('finger-3-1')),vec(at('finger-5-1'),at('finger-2-1')))
}

// The source finger landmarks sit close to the nail side of the skin.
// Centre each hinge between both surfaces along its bending direction.
// Fit only once per body, before constructing the rest and moving rigs.
export function fitHands({quads,bones,indices},vertices,anchors) {
  const ray=new Ray(),hit=new Vector3()
  const point=i=>new Vector3().fromArray(vertices,3*i)
  for (const side of sides) {
    const sign=side==='l'?1:-1
    const frame=palmFrame(anchors,side)
    const wrist=anchors[side+'-hand']
    const faces=[]
    for (let i=0;i<quads.length;i+=4) {
      const name=bones[indices[4*quads[i]]][0]
      if (sideOf(name)!==side || !isHand(name)) continue
      faces.push([point(quads[i]),point(quads[i+1]),point(quads[i+2]),point(quads[i+3])])
    }
    function depth(origin,direction) {
      ray.set(origin,direction)
      let distance=Infinity
      for (const [a,b,c,d] of faces) {
        if (ray.intersectTriangle(a,b,c,false,hit) || ray.intersectTriangle(a,c,d,false,hit)) {
          distance=Math.min(distance,origin.distanceTo(hit))
        }
      }
      return distance
    }
    const corrected={}
    for (let j=1;j<=5;j++) {
      const finger=side+'-finger-'+j+'-'
      const pad=new Vector3(...(j===1?[0,0,-1]:[-sign,0,0])).applyQuaternion(frame)
      for (let i=j===1?2:1;i<=3;i++) {
        const head=anchors[finger+i]
        const axis=vec(anchors[finger+Math.max(1,i-1)],anchors[finger+(i+1)]).normalize()
        const dir=pad.clone().projectOnPlane(axis).normalize()
        const front=depth(head,dir),back=depth(head,dir.clone().negate())
        // Some extreme morphs put a source landmark outside the mesh.
        if (Number.isFinite(front+back)) corrected[finger+i]=head.clone().addScaledVector(dir,(front-back)/2)
      }
    }
    Object.assign(anchors,corrected)
    const span=wrist.distanceTo(anchors[side+'-finger-3-1'])
    anchors[side+'-finger-1-1']=palmPoint(new Vector3(),sign,sign*278.08,793.58,126.24)
      .multiplyScalar(span).applyQuaternion(palmFrame(anchors,side)).add(wrist)
  }
}

function bindFrame(name, head, tail, anchors) {
  const side = sideOf(name), direction = vec(head,tail)
  if (!side) return new Quaternion()
  const joint = id => anchors[side+'-'+id]
  if (name.startsWith('upperarm')) {
    return basis(direction, vec(tail, joint('hand')))
  }
  if (name.startsWith('lowerarm')) {
    return basis(direction, vec(head,joint('shoulder')))
  }
  if (/^(thigh|calf)_/.test(name)) return basis(direction, forward)
  if (name.startsWith('hand_')) return palmFrame(anchors,side)
  if (joints[name].digit) {
    return basis(direction,vec(joint('finger-5-1'),joint('finger-2-1')))
  }
  return new Quaternion()
}

const wrap = a => ((a+540)%360)-180
const distance = (a,b) => wrap(a-b)**2

// The two XZY decompositions describe the same orientation. Prefer the
// feasible one closest to the previous angles, including overhead reaches.
function decompose(q, chain, old, limited) {
  const {top}=chain
  const base=jointAngles(top,q).map(x=>x/rad)
  const choices = [base, [wrap(base[0]+180), wrap(180-base[1]), wrap(base[2]+180)]]
  let best, score = Infinity
  for (const values of choices) {
    const bounded = values.map((v,i) => clamp(v,...rangeFor(top,i,limited)))
    const cost = bounded.reduce((sum,v,i) =>
      sum + distance(v,old[i]) + 40*distance(v,values[i]), 0)
    if (cost < score) {
      best = bounded
      score = cost
    }
  }
  return best
}

// Shaft centres measured in the neutral anatomy, scaled by forearm length.
// Both proximal centres follow the hinge. Aim each shaft at its turning
// wrist landmark, keeping its length fixed. Only the radius rolls axially.
export const palmTurn=1.47
class ForearmShaft {
  constructor(bone,palette,radial) {
    this.name=bone.name
    this.index=palette.length
    palette.push(this)
    const sign=sideSign(bone.name)
    const local=(x,y,z)=>new Vector3(sign*x,y,z).multiplyScalar(bone.length)
    const elbow=radial ? local(.0545,-.044,-.0057) : local(-.0125,-.0067,-.0303)
    const wrist=radial ? local(.0261,-.98,.0045) : local(-.0482,-.9726,.005)
    elbow.applyQuaternion(bone.bind)
    wrist.applyQuaternion(bone.bind)
    this.axis=vec(elbow,wrist).normalize()
    this.from=elbow.add(bone.head)
    const turn=bone.bind.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),-sign*palmTurn))
      .multiply(bone.inverse)
    this.wrist=wrist.applyQuaternion(turn).add(bone.head)
    this.turn=radial ? turn : null
    this.q=new Quaternion()
    this.shift=new Vector3()
  }

  pose({swing,q,shift}) {
    const elbow=this.shift.copy(this.from).applyQuaternion(swing.q).add(swing.shift)
    const ray=this.wrist.clone().applyQuaternion(q).add(shift).sub(elbow).normalize()
    if (this.turn) this.q.copy(q).multiply(this.turn)
    else this.q.copy(swing.q)
    const axis=this.axis.clone().applyQuaternion(this.q)
    this.q.premultiply(new Quaternion().setFromUnitVectors(axis,ray))
    elbow.sub(this.from.clone().applyQuaternion(this.q))
  }
}

export class Rig {
  constructor(data, anchors) {
    this.anchors=anchors
    this.byName = {}
    this.bones = data.bones.map(([name, parent, start, end], index) => {
      const head = anchors[data.joints[start]], tail = anchors[data.joints[end]]
      const bind = bindFrame(name,head,tail,anchors)
      const bone = {
        index, name, parent, head, tail, bind, inverse:bind.clone().invert(),
        length:head.distanceTo(tail), pos:new Vector3(), tip:new Vector3(),
        frame:new Quaternion(), q:new Quaternion(), shift:new Vector3()
      }
      if (/^(lowerarm|calf|foot)_/.test(name)) bone.flexionAxis=new Vector3()
      this.byName[name] = bone
      return bone
    })
    // The thumb rays are oblique even at zero input. Preserve their
    // neutral offsets, then bend each segment in its own local frame.
    for (const b of this.bones) if (joints[b.name].digit===1) {
      b.neutral=this.byName[b.parent].inverse.clone().multiply(b.bind)
    }
    this.order = []
    const visit = parent => {
      for (const bone of this.bones) {
        if (bone.parent === parent) {
          this.order.push(bone)
          visit(bone.name)
        }
      }
    }
    visit(null)
    if (this.order.length !== this.bones.length) throw Error('骨架层级不完整')
    // Auxiliary frames carry the swing without axial twist. They only
    // participate in skinning, never change FK or IK chain lengths.
    this.skinBones=[...this.bones]
    for (const arm of this.bones.filter(b=>/^(upper|lower)arm_/.test(b.name))) {
      arm.swing={index:this.skinBones.length,q:new Quaternion(),shift:new Vector3()}
      this.skinBones.push(arm.swing)
      if (arm.name.startsWith('lowerarm_')) {
        arm.radius=new ForearmShaft(arm,this.skinBones,true)
        arm.ulna=new ForearmShaft(arm,this.skinBones,false)
      }
    }
    for (const b of this.bones.filter(b=>b.name.startsWith('clavicle'))) {
      b.shoulderBase=new Quaternion()
      b.shoulder=new Shoulder(b,this.skinBones)
    }
    this.knees=this.bones.filter(b=>b.name.startsWith('calf')).map(b=>{
      b.knee=new Knee(b,this.skinBones)
      return b
    })
  }

  forward(pose, assist, order=this.order) {
    const {angles,root} = pose
    for (const b of order) {
      const parent = this.byName[b.parent], id = b.name
      if (parent) b.pos.copy(b.head).applyQuaternion(parent.q).add(parent.shift)
      else b.pos.fromArray(root)
      rotation(id,angles[id],b.frame,b.flexionAxis)
      if (b.neutral) b.frame.premultiply(b.neutral)
      if (b.flexionAxis) b.flexionAxis.applyQuaternion(parent.frame)
      if (parent) b.frame.premultiply(parent.shoulderBase ?? parent.frame)
      if (b.shoulder) {
        const arm='upperarm_'+sideOf(id)
        b.shoulder.pose(b,parent,assist ? down.clone().applyQuaternion(rotation(arm,angles[arm])) : null)
      }
      b.q.copy(b.frame).multiply(b.inverse)
      b.shift.copy(b.head).applyQuaternion(b.q).negate().add(b.pos)
      b.tip.copy(b.tail).applyQuaternion(b.q).add(b.shift)
      if (b.knee && order===this.order) b.knee.pose(parent,b,angles[id][0])
      if (b.swing && order===this.order) {
        const {q,shift}=b.swing
        if (id.startsWith('lowerarm')) {
          q.copy(parent.frame).multiply(rotation(id,[angles[id][0],0])).multiply(b.inverse)
        } else {
          const initial=vec(b.head,b.tail).normalize().applyQuaternion(parent.q)
          const current=vec(b.pos,b.tip).normalize()
          // At opposite directions there is no unique shortest swing.
          // Fade its contribution to the actual solved arm in point space.
          const t=clamp((1+initial.dot(current))/.02,0,1)
          b.swing.fade=1-t*t*(3-2*t)
          q.setFromUnitVectors(initial,current).multiply(parent.q)
        }
        shift.copy(b.head).applyQuaternion(q).negate().add(b.pos)
        if (b.radius) {
          b.radius.pose(b)
          b.ulna.pose(b)
        }
      }
    }
  }

  translate(delta) {
    for (const b of this.bones) {
      b.pos.add(delta)
      b.tip.add(delta)
      if (b.shoulder) b.shoulder.tip.add(delta)
    }
    for (const b of this.skinBones) b.shift.add(delta)
  }

  pin(end) {
    const bone = this.byName[end]
    return {point:bone.pos.toArray(), frame:bone.frame.toArray()}
  }

  // Project an absolute orientation back to the writable wrist/ankle DOFs.
  orientEnd(pose, end, world, limited) {
    const {mid, arm, sign} = chains[end]
    const rel = this.byName[mid].frame.clone().invert().multiply(world)
    const r=new Euler()
    const values=jointAngles(end,rel,r)
    // The wrist itself has no longitudinal twist. Compensate on the forearm.
    if (arm) pose.angles[mid][1]=clamp(wrap(pose.angles[mid][1]+sign*r.y/rad),...rangeFor(mid,1,limited))
    pose.angles[end] = values.map((v,i) => clamp(v/rad,...rangeFor(end,i,limited)))
  }

  // Analytic two-link IK. Parallel transport the old bend plane, project the
  // goal into the reachable annulus, then solve the hinge by the cosine rule.
  // A few iterations track the small movement of the shoulder origin.
  reach(pose, end, goal, settings, swivel=0) {
    const chain = chains[end]
    const {top,mid,arm,sign} = chain
    const A = this.byName[top], B = this.byName[mid], C = this.byName[end]
    const before = C.pos.distanceTo(goal)
    if (!swivel && before < .00005) return before
    const parent = this.byName[A.parent]
    const a = A.length, b = B.length
    const old = pose.angles[top]
    const oldHinge = pose.angles[mid][0]
    const oldRay = vec(A.pos,C.pos).normalize()
    const prior = forward.clone().applyQuaternion(A.frame)
      .multiplyScalar(arm?-1:1).projectOnPlane(oldRay).normalize()
    const [minHinge,maxHinge] = rangeFor(mid, 0, settings.limits)
    const steps = arm && settings.shoulders ? 4 : 1
    const path = arm ? [parent,A,B,C] : [A,B,C]
    for (let k = 0; k < steps; k++) {
      const ray = vec(A.pos,goal)
      const d = ray.length()
      if (d < 1e-7) ray.copy(oldRay)
      else ray.divideScalar(d)
      const hinge = clamp(Math.acos(clamp((d*d-a*a-b*b)/(2*a*b),-1,1))/rad,
        Math.max(0,minHinge), Math.min(175,maxHinge))
      const phi = Math.atan2(b*Math.sin(hinge*rad), a+b*Math.cos(hinge*rad))
      const pole = prior.clone().applyQuaternion(new Quaternion().setFromUnitVectors(oldRay,ray))
        .applyAxisAngle(ray,swivel*rad*sign)
      const upper = ray.clone().multiplyScalar(Math.cos(phi)).addScaledVector(pole,Math.sin(phi))
      const bend = pole.multiplyScalar(arm?-1:1)
      const local = basis(upper,bend).premultiply((parent.shoulderBase ?? parent.frame).clone().invert())
      pose.angles[top] = decompose(local,chain,old,settings.limits)
      pose.angles[mid][0] = hinge
      this.forward(pose,settings.shoulders,path)
    }
    if (C.pos.distanceTo(goal)>.00025) {
      this.refine(pose,chain,goal,path,settings)
      if (C.pos.distanceTo(goal)>before+.0005 && !swivel) {
        pose.angles[top]=old
        pose.angles[mid][0]=oldHinge
        this.refine(pose,chain,goal,path,settings)
      }
    }
    this.forward(pose,settings.shoulders)
    return C.pos.distanceTo(goal)
  }

  // Projected damped least squares for joint limits or a moving clavicle.
  // Differentiate only four angles on this limb. Accept a correction only
  // when it brings the end closer to the goal.
  refine(pose,{top,mid,end},goal,path,settings) {
    const step=()=>this.forward(pose,settings.shoulders,path)
    const controls=[[top,0],[top,1],[top,2],[mid,0]].map(([id,i])=>({
      values:pose.angles[id],i,bounds:rangeFor(id,i,settings.limits)
    }))
    const tip=this.byName[end].pos
    step()
    for (let iter=0; iter<12; iter++) {
      const initial=tip.clone(), error=vec(initial,goal)
      if (error.lengthSq()<1e-8) break
      const columns=controls.map(({values,i})=>{
        const saved=values[i]
        values[i]+=.1
        step()
        values[i]=saved
        return vec(initial,tip).multiplyScalar(10/rad)
      })
      const normal=new Matrix3().multiplyScalar(.0004)
      const el=normal.elements
      for (const col of columns) {
        const v=col.toArray()
        for (let j=0;j<9;j++) el[j]+=v[j%3]*v[Math.floor(j/3)]
      }
      const force=error.clone().applyMatrix3(normal.invert())
      const delta=columns.map(c=>clamp(c.dot(force)/rad,-14,14))
      const base=controls.map(({values,i})=>values[i])
      let improved=false
      for (const scale of [1,.35,.1,0]) {
        controls.forEach(({values,i,bounds},j)=>values[i]=clamp(base[j]+scale*delta[j],...bounds))
        step()
        if (tip.distanceToSquared(goal)+1e-10<error.lengthSq()) {
          improved=true
          break
        }
      }
      if (!improved) break
    }
  }

  solve(pose, settings) {
    this.forward(pose,settings.shoulders)
    let error = 0
    for (const [id,pin] of Object.entries(pose.pins)) {
      const distance = this.reach(pose,id,new Vector3().fromArray(pin.point),settings)
      error = Math.max(error,distance)
      this.orientEnd(pose,id,new Quaternion().fromArray(pin.frame),settings.limits)
    }
    if (Object.keys(pose.pins).length) this.forward(pose,settings.shoulders)
    return error
  }
}
