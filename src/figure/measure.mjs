import {restPose,sides} from './joints.mjs'
import {convexHull} from './mechanics.mjs'
import {FigureModel} from './model.mjs'
import {navelLevel,projectionLevel} from './shape.mjs'

// Gordon et al., NATICK/TR-15/007 (2014), measured dimensions, chapter IV.
// Item, label, P50 for the female/male samples, in cm. These are separate
// marginal medians, not a record of a particular person.
export const survey = {
  stature:[75,'站高',162.6,175.5],
  span:[74,'指距',165.7,181.2],
  breadth:[11,'肩部外宽',45,50.9],
  chest:[24,'胸围',94,105.6],
  waist:[87,'脐位腰围',85.2,93.7],
  hips:[16,'臀围',101.8,101.7],
  hipWidth:[50,'臀宽',35.3,34.4],
  calf:[21,'右小腿围',37.2,39.2],
  foot:[36,'右足长',24.6,27.1]
}
export const surveyURL='https://tools.openlab.psu.edu/publicData/ANSURII-TR15-007.pdf'

// A circumference alone does not constrain either the side view or the
// level of the buttock. Keep these objectives distinct in the reports.
export const profiles = {
  waistWidth:[86,'脐位腰宽',29.8,32.5],
  waistDepth:[88,'脐位腰厚',20.9,23.4],
  hipDepth:[17,'臀厚',23.1,24.6],
  hipHeight:[18,'臀点高',83.1,88.5]
}
export const crossChecks = {
  chestDepth:[25,'胸厚',24.5,25.3],
  chestHeight:[26,'胸点高',116.9,128.9],
  waistHeight:[90,'脐高',97.7,105.5],
  ankle:[4,'右踝围',21.5,22.8]
}

// Take a section through the rendered triangles, once per oriented edge
// crossing the horizontal plane. A taut tape bridges concavities.
export function tape(mesh,h,mask) {
  const f=mesh.index.array, v=mesh.attributes.position.array
  const points=[]
  for (let k=0;k<f.length;k+=3) {
    if (mask && !mask[f[k]]) continue
    for (let i=0;i<3;i++) {
      const a=f[k+i]*3, b=f[k+(i+1)%3]*3
      if (v[a+1]>h || v[b+1]<=h) continue
      const t=(h-v[a+1])/(v[b+1]-v[a+1])
      points.push({x:v[a]+t*(v[b]-v[a]),z:v[a+2]+t*(v[b+2]-v[a+2])})
      break
    }
  }
  if (points.length<3) throw Error('测量平面未截到体表')
  const ring=convexHull(points)
  let length=0, a=ring.at(-1)
  for (const b of ring) {
    length+=Math.hypot(b.x-a.x,b.z-a.z)
    a=b
  }
  const extent=axis=>Math.max(...ring.map(p=>p[axis]))-Math.min(...ring.map(p=>p[axis]))
  return {width:extent('x'),depth:extent('z'),length}
}

// A private model keeps the user's camera, pose, muscle activation and pins
// out of the measurement. No BodyParts3D geometry enters these dimensions.
export class Measurements {
  constructor(data) {
    this.model=new FigureModel(data)
    // Each subdivided triangle starts with its original corner vertex.
    const region=re=>Uint8Array.from({length:data.count},(_,i)=>re.test(data.bones[data.indices[i*4]][0]))
    this.trunk=region(/^(pelvis|spine|thigh|clavicle)/)
    this.leg=region(/^(thigh|calf|foot)_r/)
  }

  measure(shape,inspectStanding) {
    const {model,trunk,leg}=this
    const {geometry:g}=model
    const pose=restPose()
    const state={shape,pose,settings:{shoulders:true,limits:true,ground:false,flex:0}}
    model.reshape(shape)
    const bones=model.rig.byName
    const {upperarm_r:arm,thigh_r:thigh,calf_r:calf}=bones
    // Approximate heels together, with feet level. The seated shoulder
    // measurement is approximated by the same upright torso and bent elbows.
    const place=(gap,spread)=>{
      for (const s of sides) {
        const offset=gap*.5+.033*shape.height/174-Math.abs(bones['thigh_'+s].head.x)
        const angle=Math.asin(offset/(thigh.length+calf.length))*180/Math.PI
        pose.angles['thigh_'+s]=[0,angle,0]
        pose.angles['foot_'+s]=[0,-angle,0]
        pose.angles['upperarm_'+s]=[0,spread?90:0,0]
        pose.angles['lowerarm_'+s]=spread?[0,-90]:[90,0]
      }
      model.update(state)
    }
    place(0,false)
    const size=g.boundingBox.max.y-g.boundingBox.min.y
    const v=g.attributes.position.array
    const low=arm.pos.y-.42*arm.length,high=arm.pos.y+.2*arm.length
    let left=-Infinity,right=Infinity
    const thorax=bones.spine_03.pos.y,depth=arm.pos.y-thorax
    const upper=[],lower=[]
    let front=-Infinity,back=Infinity
    for (let i=0;i<v.length;i+=3) {
      const x=v[i], y=v[i+1], z=v[i+2]
      if (y>=low && y<=high) {
        left=Math.max(left,x)
        right=Math.min(right,x)
      }
      if (i>=3*trunk.length || !trunk[i/3]) continue
      if (x<-.1*depth && y>thorax+.28*depth && y<thorax+.68*depth) {
        front=Math.max(front,z)
        upper.push([y,z])
      }
      // Posterior point of the right buttock. Do not average the two
      // sides or take a midline slice through the gluteal cleft.
      if (x<0 && y>thigh.pos.y-.27*thigh.length && y<thigh.pos.y+.15*thigh.length) {
        back=Math.min(back,z)
        lower.push([y,z])
      }
    }
    const bust=projectionLevel(upper,front,size),seat=projectionLevel(lower,back,size)
    // A midline loop around the navel on this specific MPFB topology.
    const navel=navelLevel(v)
    const hip=tape(g,seat,trunk),chest=tape(g,bust,trunk),waist=tape(g,navel,trunk)
    const floor=g.boundingBox.min.y
    inspectStanding?.({mesh:g,trunk,navel,seat,floor,pose})
    const result={stature:size,breadth:left-right,chest:chest.length,
      waist:waist.length,hips:hip.length,hipWidth:hip.width,
      chestDepth:chest.depth,chestHeight:bust-floor,
      waistWidth:waist.width,waistDepth:waist.depth,waistHeight:navel-floor,
      hipDepth:hip.depth,hipHeight:seat-floor}
    place(.10,true)
    result.span=g.boundingBox.max.x-g.boundingBox.min.x
    result.calf=0
    for (let j=2;j<=11;j++) {
      const h=calf.pos.y-j*.05*calf.length
      result.calf=Math.max(result.calf,tape(g,h,leg).length)
    }
    result.ankle=Infinity
    for (let j=0;j<=10;j++) {
      const h=calf.tip.y+j*.022*calf.length
      result.ankle=Math.min(result.ankle,tape(g,h,leg).length)
    }
    let heel=Infinity,toe=-Infinity
    for (let i=0;i<v.length;i+=3) {
      if (v[i]>=0 || v[i+1]>calf.tip.y+.01) continue
      heel=Math.min(heel,v[i+2])
      toe=Math.max(toe,v[i+2])
    }
    result.foot=toe-heel
    for (const key in result) result[key]*=100
    return result
  }

  dispose() { this.model.dispose() }
}
