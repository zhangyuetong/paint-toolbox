import {Vector3} from 'three'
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

function hull(points) {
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
  const ring=hull(points), centroid=new Vector3()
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
  const polygon=hull(points)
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

// Normalized gravitational moment of the distal segment about its hinge.
// The axis is in world space so a dangling arm does not bulge like a held one.
function load(bone) {
  const lever = bone.tip.clone().sub(bone.pos).normalize()
  const axis = new Vector3(1,0,0)
  if (bone.swing) axis.applyQuaternion(bone.bind).applyQuaternion(bone.swing.q)
  else axis.applyQuaternion(bone.frame)
  return new Vector3(lever.z,0,-lever.x).dot(axis)
}

// Project (pressure center - joint) x upward force onto the flexion axis.
// Normalize lengths so changing only the stature keeps the visual response.
function supportMoment(bone,frame,reaction) {
  if (!reaction) return 0
  const {point,share}=reaction, p=bone.pos
  const axis=new Vector3(1,0,0).applyQuaternion(frame)
  return ((p.z-point.z)*axis.x+(point.x-p.x)*axis.z)*share/bone.length
}

export function activation(rig,pose,reactions=null) {
  const values = {}
  for (const side of sides) {
    const get = part => rig.byName[part+'_'+side]
    const angle = part => pose.angles[part+'_'+side][0]*Math.PI/180
    const arm = get('upperarm'), lower = get('lowerarm'), leg = get('calf')
    const elbow = Math.sin(.5*angle('lowerarm')), knee = Math.sin(.5*angle('calf'))
    const up = (arm.tip.y-arm.pos.y)/arm.length
    const flexion = angle('foot')
    const support=reactions?.[side]
    const stance=support?.share??0
    const kneeMoment=supportMoment(leg,get('thigh').frame,support)
    const ankleMoment=supportMoment(get('foot'),leg.frame,support)
    const tension = v => clamp(v,0,1)
    values[side] = {
      biceps:tension(.76*elbow + .42*load(lower)),
      triceps:tension(.25 - .24*elbow - .61*load(lower)),
      deltoid:tension(.78*Math.sqrt(Math.max(0,1-up*up)) + .54*(up+1)/2),
      hamstrings:tension(.76*knee - .27*load(leg) + .65*Math.max(0,-kneeMoment)),
      quadriceps:tension(.13 + .42*Math.sin(angle('calf')) + .26*load(leg) +
        .16*stance + 1.75*Math.max(0,kneeMoment)),
      calves:tension(.13 + .8*Math.sin(flexion) - .24*knee + .12*stance +
        1.35*Math.max(0,-ankleMoment))
    }
  }
  return values
}

// The cast and the atlas must agree on which region contracts, which
// joint to edit and where along the shaft the muscle belly lies.
export const muscles = {
  biceps:     {part:'upperarm',joint:'lowerarm',size:'elbowFlexor',center:.56,width:.32,facing:1,shorten:.38},
  triceps:    {part:'upperarm',joint:'lowerarm',size:'triceps',center:.48,width:.34,facing:-1,shorten:.22},
  deltoid:    {part:'upperarm',joint:'upperarm',size:'deltoid',center:.15,width:.23,facing:0,shorten:.21},
  quadriceps: {part:'thigh',joint:'calf',size:'kneeExtensor',center:.57,width:.4,facing:1,shorten:.19},
  hamstrings: {part:'thigh',joint:'calf',size:'hamstrings',center:.5,width:.34,facing:-1,shorten:.2},
  calves:     {part:'calf',joint:'foot',size:'gastrocnemius',center:.32,width:.28,facing:-1,shorten:.26}
}

// Precompute muscle belly envelopes in bind space. Approximate constant
// volume by increasing cross-section as the active fibers shorten. Keep
// attachment points and the back of a contracting muscle undisturbed.
export function muscleFields(rig, data, positions, shape) {
  const fields = []
  for (const side of sides) {
    for (const [muscle,{part,center,width,facing,shorten}] of Object.entries(muscles)) {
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
      fields.push({delta:Float32Array.from(delta),side,muscle,shorten:shorten*strength})
    }
  }
  return fields
}

export function contract(source,dst,fields,active,amount) {
  dst.set(source)
  for (const {delta,side,muscle,shorten} of fields) {
    const contraction = shorten*active[side][muscle]
    const t = (1/Math.sqrt(1-contraction)-1)*amount/100
    for (let k=0; k<delta.length; k+=4) {
      const i = delta[k]
      dst[i] += t*delta[k+1]
      dst[i+1] += t*delta[k+2]
      dst[i+2] += t*delta[k+3]
    }
  }
}

// Position-based distance constraints on the coarse skin. Deep flexion can
// otherwise stretch one short edge across the whole axilla or kneecap.
// Allow natural compression and modest extension. Quad diagonals transmit
// shear, and alternating the sweep avoids pulling consistently to one side.
export class SkinTension {
  constructor(data,edges,rest) {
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
    }
  }
}
