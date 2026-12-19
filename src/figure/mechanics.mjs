import {bundles,motors} from './muscle-anatomy.mjs'
import {Vector3} from 'three'
import {jointAngles} from './rig.mjs'
import {clamp, sides} from './joints.mjs'

// For a drawing reference the volume centroid of the actual posed surface is
// useful: changing the silhouette changes the balance estimate immediately.
// Each triangle plus a common origin defines a signed tetrahedron.
export function volumeCenter(v, quads) {
  let volume=0, x=0, y=0, z=0
  function add(a,b,c) {
    const w = v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1]) +
      v[a+1]*(v[b+2]*v[c]-v[b]*v[c+2]) + v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
    x += w*(v[a]+v[b]+v[c])
    y += w*(v[a+1]+v[b+1]+v[c+1])
    z += w*(v[a+2]+v[b+2]+v[c+2])
    volume += w
  }
  for (let i=0; i<quads.length; i+=4) {
    const a=3*quads[i], b=3*quads[i+1], c=3*quads[i+2], d=3*quads[i+3]
    add(a,b,c)
    add(a,c,d)
  }
  return new Vector3(x,y,z).multiplyScalar(.25/volume)
}

const cross = (a,b,c) => (b.x-a.x)*(c.z-a.z)-(c.x-a.x)*(b.z-a.z)

export function convexHull(points) {
  if (points.length<3) return points
  points.sort((a,b) => a.x-b.x || a.z-b.z)
  const half = list => {
    const out = []
    for (const p of list) {
      while (out.length >= 2 && cross(out.at(-2),out.at(-1),p) <= 0) out.pop()
      out.push(p)
    }
    out.pop()
    return out
  }
  return [...half(points), ...half(points.reverse())]
}

function sole(points) {
  const ring=convexHull(points), centroid=new Vector3()
  let area=0
  for (let i=1;i<ring.length-1;i++) {
    const a=ring[0], b=ring[i], c=ring[i+1], w=cross(a,b,c)
    centroid.addScaledVector(a,w).addScaledVector(b,w).addScaledVector(c,w)
    area+=w
  }
  return area>1e-5 ? centroid.divideScalar(area*3) : null
}

// Static vertical reactions in units of body weight. The per-foot solution
// is underdetermined. Start with load along the line of sole centroids and
// express the residual using the adjacent support edge. The barycentric
// weights are nonnegative, each pressure center stays on its own sole, and
// their first moment is the projected mass center, even for staggered feet.
function reactions(feet,center,polygon,contacts) {
  const {foot_l:l,foot_r:r}=feet
  const c=center.clone().setY(0)
  if (!l && !r) return null
  if (!l || !r) return {[l?'l':'r']:{point:c,share:1}}
  const axis=l.clone().sub(r), span=axis.lengthSq()
  const left=span>1e-10 ? clamp(c.clone().sub(r).dot(axis)/span,0,1) : .5
  const origin=r.clone().lerp(l,left)
  for (let i=0;i<polygon.length;i++) {
    const a=polygon[i], b=polygon[(i+1)%polygon.length]
    const area=cross(origin,a,b)
    if (area<1e-12) continue
    const u=cross(origin,c,b)/area, v=cross(origin,a,c)/area
    if (Math.min(u,v,1-u-v)<-1e-8) continue
    const out={}
    function add(side,p,w) {
      if (w<=0) return
      const reaction=out[side]??={share:0,point:new Vector3()}
      reaction.point.addScaledVector(p,w)
      reaction.share+=w
    }
    add('l',l,left*(1-u-v))
    add('r',r,(1-left)*(1-u-v))
    add(contacts.l.includes(a)?'l':'r',a,u)
    add(contacts.l.includes(b)?'l':'r',b,v)
    for (const x of Object.values(out)) x.point.divideScalar(x.share)
    return out
  }
  return null
}

export function support(v,center,data,snap=false) {
  const points = [], contacts={l:[],r:[]}
  let low=Infinity
  for (let i=1;i<v.length;i+=3) low=Math.min(low,v[i])
  const floor=snap?low:0
  let other=0
  for (let i=0; i<v.length; i+=3) {
    if (Math.abs(v[i+1]-floor)>.012) continue
    const p=new Vector3(v[i],0,v[i+2])
    points.push(p)
    const name=data.bones[data.indices[4*i/3]][0]
    if (/^(foot|ball)_/.test(name)) contacts[name.at(-1)].push(p)
    else other++
  }
  const polygon=convexHull(points)
  const inside = polygon.length >= 3 && polygon.every(
    (a,i) => cross(a,polygon[(i+1)%polygon.length],center) >= 0)
  const feet={}
  if (!other) for (const s of sides) {
    const p=sole(contacts[s])
    if (p) feet['foot_'+s]=p
  }
  const standing=inside && !other && low>=floor-.009 &&
    sides.every(s=>!contacts[s].length || feet['foot_'+s])
  return {polygon,inside,center,feet,reactions:standing?reactions(feet,center,polygon,contacts):null}
}

// Solve a *static* weight shift on demand. Lock each supporting sole at
// its existing transform. Translate the pelvis in XZ and lower it only to
// meet reach constraints. A non-convergent step must not break a user's pin.
export function settle(model,state,left=.5) {
  const {feet}=model.balance
  const ends=Object.keys(feet)
  if (!ends.length || model.pinError>.008 || model.geometry.boundingBox.min.y<-.01) {
    return '请先让脚底贴地，并检查手脚固定点。'
  }
  if (ends.length<2 && left!==.5) return '双脚触地后可以调节左右承重。'
  const target=ends.length===2 ? feet.foot_r.clone().lerp(feet.foot_l,left) : feet[ends[0]]
  const {rig}=model
  const original=state.pose.pins
  const trial={...state,pose:structuredClone(state.pose)}
  for (const id of ends) trial.pose.pins[id]??=rig.pin(id)
  const residual=()=>target.clone().sub(model.balance.center).setY(0)
  const initial=residual().length()
  let best=initial, saved
  for (let i=0;i<8 && best>.002;i++) {
    const shift=residual().multiplyScalar(1.18).clampLength(0,.09)
    const {root,pins}=trial.pose
    root[0]=clamp(root[0]+shift.x,-30,30)
    root[2]=clamp(root[2]+shift.z,-30,30)
    for (const id of ends) {
      const side=id.at(-1)
      const hip=rig.byName['thigh_'+side], knee=rig.byName['calf_'+side]
      const [x,y,z]=pins[id].point
      const dx=hip.pos.x+shift.x-x, dz=hip.pos.z+shift.z-z
      const drop=hip.pos.y-y-Math.sqrt(Math.max(0,(hip.length+knee.length)**2-dx*dx-dz*dz))
      root[1]=Math.min(root[1],rig.byName.pelvis.pos.y-drop)
    }
    model.update(trial)
    const error=residual().length()
    if (model.pinError>.006 || model.geometry.boundingBox.min.y<-.008 || error>=best) break
    best=error
    saved=structuredClone(trial.pose)
  }
  if (saved) state.pose={...saved,pins:original}
  model.update(state)
  if (best<.003) return saved?'重心投影已移至支撑位置。':'已在支撑位置附近。'
  return saved?'已靠近支撑位置，进一步移动会超出关节范围。':'当前约束下无法继续移动。'
}

// Project a vertical force onto the rig's flexion axis. Gravity acts
// down at the distal end, ground reaction up at the pressure centre.
function moment({pos,length,flexionAxis},point,force) {
  return ((pos.z-point.z)*flexionAxis.x+(point.x-pos.x)*flexionAxis.z)*force/length
}

// Only solved frames enter recruitment. A joint may have several equivalent
// slider triples, especially at 90 degrees of abduction and after IK.
function relative(parent,child) {
  return parent.clone().invert().multiply(child)
}

export function muscleSignals(rig,reactions=null) {
  const values={}
  const {pelvis,spine_03:chest,neck_01}=rig.byName
  const [neck,neckTurn]=jointAngles(neck_01.name,relative(chest.frame,neck_01.frame))
  const trunk=relative(pelvis.frame,chest.frame)
  // Components of the rotation vector stay continuous past 90° of flexion.
  const r=Math.hypot(trunk.x,trunk.y,trunk.z)
  const scale=r ? 2*Math.atan2(r,Math.abs(trunk.w))*Math.sign(trunk.w)/r : 0
  for (const side of sides) {
    const sign=side==='l'?1:-1
    const get=part=>rig.byName[part+'_'+side]
    const arm=get('upperarm'),fore=get('lowerarm'),thigh=get('thigh'),leg=get('calf'),foot=get('foot')
    const {blade,collar}=get('clavicle').shoulder
    const clavicle=new Vector3(sign,0,0).applyQuaternion(relative(chest.frame,collar.q))
    const shoulder=relative(blade.q,arm.frame)
    const reach=new Vector3(0,-1,0).applyQuaternion(shoulder)
    const front=Math.max(0,new Vector3(0,-1,0).applyQuaternion(relative(chest.frame,arm.frame)).z)
    // Signed swing in the pelvis plane. Suppress the undefined direction
    // of a fully inverted shaft outside the normal range.
    const hip=new Vector3(0,-1,0).applyQuaternion(relative(pelvis.frame,thigh.frame))
    const swing=Math.hypot(hip.x,hip.z)
    const angle=swing<.05 && hip.y<0 ? 1 : Math.atan2(swing,-hip.y)/Math.max(swing,.05)
    const [elbow,supination]=jointAngles(fore.name,relative(arm.frame,fore.frame))
    const [knee]=jointAngles(leg.name,relative(thigh.frame,leg.frame))
    const [ankle]=jointAngles(foot.name,relative(leg.frame,foot.frame))
    const up=(arm.tip.y-arm.pos.y)/arm.length
    const support=reactions?.[side]
    const kneeMoment=support ? moment(leg,support.point,support.share) : 0
    const ankleMoment=support ? moment(foot,support.point,support.share) : 0
    values[side]={bias:1,stance:support?.share??0,
      elbowCurl:Math.sin(.5*elbow),pronation:-supination,armLoad:moment(fore,fore.tip,-1),
      kneeCurl:Math.sin(.5*knee),kneeBend:Math.sin(knee),legLoad:moment(leg,leg.tip,-1),
      hip:hip.z*angle,hipSide:sign*hip.x*angle,ankle,plantar:Math.sin(ankle),
      kneeSupport:Math.max(0,kneeMoment),kneeOpposite:Math.max(0,-kneeMoment),
      ankleSupport:Math.max(0,-ankleMoment),
      armLever:Math.hypot(arm.tip.x-arm.pos.x,arm.tip.z-arm.pos.z)/arm.length,armLift:(up+1)/2,
      swing:reach.z,adduction:Math.max(0,-sign*reach.x),forward2:front*front,
      // The sine of axial twist weighted by cos²(half swing). This has
      // no branch cut when crossing overhead or negating a quaternion.
      inward:-sign*2*shoulder.w*shoulder.y,
      shrug:clavicle.y,protract:clavicle.z,
      bend:scale*trunk.x,twist:sign*scale*trunk.y,lean:-sign*scale*trunk.z,
      neck,neckTurn:-sign*neckTurn}
  }
  return values
}

// A surface patch averages the same bundles it covers in the atlas.
const envelopes=Object.entries(motors).filter(([,m])=>m.field).map(([muscle,m])=>{
  const drivers=bundles.filter(b=>b.motor===muscle && b.field).map(b=>b.id)
  if (!drivers.length) throw Error('Empty muscle field '+muscle)
  return {muscle,drivers,...m.field}
})

// Precompute muscle belly envelopes in bind space. Approximate constant
// volume by increasing cross-section as the active fibers shorten. Keep
// attachment points and the back of a contracting muscle undisturbed.
export function muscleFields(rig, data, positions, shape) {
  const fields = []
  for (const side of sides) {
    for (const {muscle,drivers,part,center,width,facing} of envelopes) {
      const bone = rig.byName[part+'_'+side]
      const delta = [], local = new Vector3()
      for (let i=0; i<data.count; i++) {
        let w=0
        for (let j=4*i; j<4*i+4; j++) if (data.indices[j]===bone.index) w+=data.weights[j]/255
        if (w < .02) continue
        local.fromArray(positions,i*3).sub(bone.head).applyQuaternion(bone.inverse)
        const t = -local.y/bone.length
        const bell = clamp(1-((t-center)/width)**2,0,1)**2
        if (!bell) continue
        local.y = 0
        const radius = local.length()
        const face = facing ? local.z*facing : local.x*(side==='l'?1:-1)
        const mask = w*bell*clamp(.28+.9*face/Math.max(.001,radius),0,1)
        local.applyQuaternion(bone.bind).multiplyScalar(mask)
        delta.push(i*3,local.x,local.y,local.z)
      }
      const strength = (.55+.007*shape.muscle)*(1-.005*shape.fat)
      // Outward is lateral for a shoulder cap, anterior/posterior for
      // flexors and extensors. Carry this axis through the bind rotation.
      const normal=(facing ? new Vector3(0,0,facing) : new Vector3(side==='l'?1:-1,0,0))
        .applyQuaternion(bone.bind)
      fields.push({delta:Float32Array.from(delta),side,muscle,drivers,normal,strength})
    }
  }
  return fields
}

export function contract(source,dst,fields,units) {
  dst.set(source)
  for (const {delta,side,drivers,normal,strength} of fields) {
    let t=0,extra=0
    for (const id of drivers) {
      const {width,depth}=units[side][id].stretch
      t+=width-1
      extra+=depth-width
    }
    if (!t && !extra) continue
    t*=strength/drivers.length
    extra*=strength/drivers.length
    for (let k=0; k<delta.length; k+=4) {
      const i = delta[k]
      dst[i] += t*delta[k+1]
      dst[i+1] += t*delta[k+2]
      dst[i+2] += t*delta[k+3]
      if (extra) {
        const d=extra*(normal.x*delta[k+1]+normal.y*delta[k+2]+normal.z*delta[k+3])
        dst[i]+=d*normal.x; dst[i+1]+=d*normal.y; dst[i+2]+=d*normal.z
      }
    }
  }
}

// Resist radial collapse while the tension solver untwists the skin. A
// distance constraint along a short edge alone can squeeze a raised arm
// down to the shaft of the humerus. Use the current body's own radii and
// leave the ends of the shaft free to fold over the neighbouring joints.
class ShaftContact {
  constructor(bone,data,rest) {
    this.bone=bone
    this.axis=new Vector3()
    const p=new Vector3(), samples=[]
    for (let i=0;i<data.count;i++) {
      if (data.indices[4*i]!==bone.index) continue
      p.fromArray(rest,3*i).sub(bone.head).applyQuaternion(bone.inverse)
      const t=-p.y/bone.length
      const influence=clamp((data.weights[4*i]-120)/120,0,1)*
        clamp((t-.08)/.18,0,1)*clamp((.91-t)/.14,0,1)
      if (influence>0) samples.push(3*i,Math.hypot(p.x,p.z)*.94,.56*influence)
    }
    this.samples=Float32Array.from(samples)
  }
  contact(v) {
    const {bone,samples,axis}=this
    const {x,y,z}=axis.copy(bone.tip).sub(bone.pos).normalize()
    for (let k=0;k<samples.length;k+=3) {
      const i=samples[k],r=samples[k+1]
      const u=v[i]-bone.pos.x,w=v[i+1]-bone.pos.y,h=v[i+2]-bone.pos.z
      const along=x*u+y*w+z*h
      const a=u-along*x,b=w-along*y,c=h-along*z
      const d=a*a+b*b+c*c
      if (d>=r*r || d<1e-12) continue
      const s=(r/Math.sqrt(d)-1)*samples[k+2]
      v[i]+=s*a; v[i+1]+=s*b; v[i+2]+=s*c
    }
  }
}

// Position-based distance constraints on the coarse skin. Deep flexion can
// otherwise stretch one short edge across the whole axilla or kneecap.
// Allow natural compression and modest extension. Quad diagonals transmit
// shear, and alternating the sweep avoids pulling consistently to one side.
export class SkinTension {
  constructor(data,edges,rest,rig) {
    const constraints=[]
    const mobile=new Uint8Array(data.count)
    for (let i=0;i<data.count;i++) {
      const name=data.bones[data.indices[4*i]][0]
      mobile[i]=/^(upperarm|lowerarm|thigh|calf|clavicle|spine|pelvis|foot|ball)/.test(name)
    }
    function edge(i,j) {
      if (!mobile[i] || !mobile[j]) return
      const a=i*3,b=j*3
      const len=Math.hypot(rest[a]-rest[b],rest[a+1]-rest[b+1],rest[a+2]-rest[b+2])
      constraints.push(a,b,len*1.24+.0006)
    }
    for (let i=0;i<edges.length;i+=4) edge(edges[i],edges[i+1])
    const q=data.quads
    for (let i=0;i<q.length;i+=4) {
      edge(q[i],q[i+2])
      edge(q[i+1],q[i+3])
    }
    this.links=Float32Array.from(constraints)
    this.contacts=rig.bones.filter(b=>/^(upperarm|lowerarm|thigh|calf)_/.test(b.name))
      .map(b=>new ShaftContact(b,data,rest))
    for (const side of sides) {
      const {shoulder}=rig.byName['clavicle_'+side]
      shoulder.bind(rest,rig.byName.spine_03)
      this.contacts.push(shoulder)
    }
    for (const calf of rig.knees) {
      calf.knee.bind(calf,rest)
      this.contacts.push(calf.knee)
    }
  }
  project(v) {
    const links=this.links
    for (let pass=0;pass<8;pass++) {
      const dir=pass%2?-3:3
      for (let i=pass%2?links.length-3:0;i>=0 && i<links.length;i+=dir) {
        const a=links[i],b=links[i+1],limit=links[i+2]
        const x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2]
        const d=x*x+y*y+z*z
        if (d<=limit*limit) continue
        const t=.42*(1-limit/Math.sqrt(d))
        v[a]+=t*x; v[a+1]+=t*y; v[a+2]+=t*z
        v[b]-=t*x; v[b+1]-=t*y; v[b+2]-=t*z
      }
      for (const c of this.contacts) c.contact(v)
    }
  }
}
