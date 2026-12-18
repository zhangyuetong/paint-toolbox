import {Euler, Matrix3, Matrix4, Quaternion, Vector3} from 'three'
import {chains, clamp, rangeFor, sideOf, sideSign} from './joints.mjs'

const rad = Math.PI / 180
const down = new Vector3(0,-1,0), forward = new Vector3(0,0,1)
const vec = (a,b) => new Vector3().subVectors(b,a)
const euler = (x=0,y=0,z=0,order='XYZ') =>
  new Quaternion().setFromEuler(new Euler(rad*x,rad*y,rad*z,order))

// Build the anatomical frame with -Y along the long axis and Z in the
// preferred flexion plane. The source pose has both elbows partly bent.
function basis(direction, front) {
  const y = direction.clone().normalize().negate()
  const x = new Vector3().crossVectors(y,front).normalize()
  const z = new Vector3().crossVectors(x,y)
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x,y,z))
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
  if (/^(hand|thumb|index|middle|ring|pinky)_/.test(name)) {
    const axis = /^(hand|thumb)_/.test(name) ? vec(joint('hand'),joint('finger-3-1')) : direction
    return basis(axis, vec(joint('finger-5-1'),joint('finger-2-1')))
  }
  return new Quaternion()
}

function rotation(name, [a=0,b=0,c=0]) {
  const sign = sideSign(name)
  switch (name.split('_')[0]) {
    case 'clavicle': return euler(0,-sign*b,sign*a)
    case 'upperarm':
    case 'thigh': return euler(-a,sign*c,sign*b,'XZY')
    case 'lowerarm': return euler(-a,sign*b)
    case 'calf': return euler(a,sign*b)
    case 'hand': return euler(-b,0,-sign*a)
    case 'foot': return euler(a,sign*c,sign*b,'YXZ')
    case 'ball': return euler(a)
    case 'thumb': return name.includes('_01_') ? euler(a,b*sign,-a*.45*sign) : euler(a*.82,sign*a*.6)
    case 'index':
    case 'middle':
    case 'ring':
    case 'pinky': return euler(-b,0,-sign*a)
    default: return euler(a,b,-c,'YXZ')
  }
}

const wrap = a => ((a+540)%360)-180
const distance = (a,b) => wrap(a-b)**2

// The two XZY decompositions describe the same orientation. Prefer the
// feasible one closest to the previous angles, including overhead reaches.
function decompose(q, chain, old, limited) {
  const r = new Euler().setFromQuaternion(q,'XZY')
  const {sign,top} = chain
  const base = [-r.x/rad, r.z*sign/rad, r.y*sign/rad]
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

export class Rig {
  constructor(data, anchors) {
    this.anchors = anchors
    this.byName = {}
    this.bones = data.bones.map(([name, parent, start, end], index) => {
      const head = anchors[data.joints[start]], tail = anchors[data.joints[end]]
      const bind = bindFrame(name,head,tail,anchors)
      const bone = {
        index, name, parent, head, tail, bind, inverse:bind.clone().invert(),
        length:head.distanceTo(tail), pos:new Vector3(), tip:new Vector3(),
        frame:new Quaternion(), q:new Quaternion(), shift:new Vector3()
      }
      this.byName[name] = bone
      return bone
    })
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
    }
  }

  forward(pose, assist, order=this.order) {
    const {angles,root} = pose
    for (const b of order) {
      const parent = this.byName[b.parent], id = b.name
      if (parent) b.pos.copy(b.head).applyQuaternion(parent.q).add(parent.shift)
      else b.pos.fromArray(root)
      b.frame.copy(rotation(id, angles[id]))
      if (parent) b.frame.premultiply(parent.shoulderBase ?? parent.frame)
      if (id.startsWith('clavicle')) {
        // Let the shoulder ride up and forward with the arm. Preserve the
        // requested humerus direction independently of the girdle rotation.
        b.shoulderBase ??= new Quaternion()
        b.shoulderBase.copy(b.frame)
        if (assist) {
          const side = sideOf(id), sign = sideSign(id)
          const dir = down.clone().applyQuaternion(rotation('upperarm_'+side, angles['upperarm_'+side]))
          const elevation = Math.acos(clamp(-dir.y,-1,1))/rad
          const lift = clamp((elevation-42)*.205,0,26)
          b.frame.multiply(euler(0,-sign*dir.z*10,sign*lift))
        }
      }
      b.q.copy(b.frame).multiply(b.inverse)
      b.shift.copy(b.head).applyQuaternion(b.q).negate().add(b.pos)
      b.tip.copy(b.tail).applyQuaternion(b.q).add(b.shift)
      if (b.swing && order===this.order) {
        const {q,shift}=b.swing
        if (id.startsWith('lowerarm')) {
          q.copy(parent.frame).multiply(euler(-angles[id][0])).multiply(b.inverse)
        } else {
          const initial=vec(b.head,b.tail).normalize().applyQuaternion(parent.q)
          const current=vec(b.pos,b.tip).normalize()
          q.setFromUnitVectors(initial,current).multiply(parent.q)
        }
        shift.copy(b.head).applyQuaternion(q).negate().add(b.pos)
      }
    }
  }

  translate(delta) {
    for (const b of this.bones) {
      b.pos.add(delta)
      b.tip.add(delta)
      b.shift.add(delta)
      if (b.swing) b.swing.shift.add(delta)
    }
  }

  pin(end) {
    const bone = this.byName[end]
    return {point:bone.pos.toArray(), frame:bone.frame.toArray()}
  }

  // Project an absolute orientation back to the writable wrist/ankle DOFs.
  orientEnd(pose, end, world, limited) {
    const {mid, arm, sign} = chains[end]
    const rel = this.byName[mid].frame.clone().invert().multiply(world)
    const r = new Euler().setFromQuaternion(rel,'YXZ')
    // The wrist itself has no longitudinal twist. Compensate on the forearm.
    if (arm) pose.angles[mid][1]=clamp(wrap(pose.angles[mid][1]+sign*r.y/rad),...rangeFor(mid,1,limited))
    const values = arm ? [-sign*r.z/rad,-r.x/rad] : [r.x/rad,sign*r.z/rad,sign*r.y/rad]
    pose.angles[end] = values.map((v,i) => clamp(v,...rangeFor(end,i,limited)))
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
