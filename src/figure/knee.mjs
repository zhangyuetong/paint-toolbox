import {Quaternion, Vector3} from 'three'
import {clamp, sideSign} from './joints.mjs'

const lateral=new Vector3(1,0,0)
const rad=Math.PI/180

// Relative to extension. Absolute flexion and lateral offset come from
// the weight-bearing lunge observations of Nha et al. (2008), Fig. 4.
// https://pmc.ncbi.nlm.nih.gov/articles/PMC3740383/
const tracking=[[0,8.1,4.3],[30,21.7,2.8],[90,66.1,5],[135,94.8,4.2]]
export function patellarMotion(angle) {
  const flex=clamp(angle,0,150)
  let i=1
  while (i<tracking.length-1 && flex>tracking[i][0]) i++
  const a=tracking[i-1],b=tracking[i]
  const t=(flex-a[0])/(b[0]-a[0])
  const delta=j=>a[j]+(b[j]-a[j])*t-tracking[0][j]
  return {pitch:delta(1),sideways:delta(2)}
}

export class Knee {
  constructor(calf,palette) {
    this.index=palette.length
    this.name=calf.name
    this.q=new Quaternion()
    this.shift=new Vector3()
    this.normal=new Vector3()
    this.frame=new Quaternion()
    this.scale=calf.length/.426
    this.sign=sideSign(calf.name)
    palette.push(this)
  }

  pose(thigh,calf,angle) {
    const {pitch,sideways}=patellarMotion(angle)
    const f=pitch*rad
    this.frame.setFromAxisAngle(lateral,f).premultiply(thigh.frame)
    this.normal.set(0,0,1).applyQuaternion(this.frame)
    this.q.copy(this.frame).multiply(thigh.inverse)
    // Approximate the changing radius of the trochlea, not a measured
    // anterior translation. Keep the kneecap rigid at every flexion.
    const t=clamp((angle-15)/80,0,1)
    this.shift.set(this.sign*sideways,0,1.8-8*t*t*(3-2*t)-11*(1-Math.cos(f)))
      .multiplyScalar(.001*this.scale).applyQuaternion(this.frame).add(calf.pos)
      .sub(new Vector3().copy(calf.head).applyQuaternion(this.q))
  }

  bind(calf,vertices) {
    const front=[],p=new Vector3()
    let radius=0
    for (let i=0;i<vertices.length;i+=3) {
      p.fromArray(vertices,i).sub(calf.head).applyQuaternion(calf.inverse)
      if (p.z<=0 || p.lengthSq()>(.124*this.scale)**2) continue
      front.push(i)
      if (Math.abs(p.y)<.028*this.scale && Math.abs(p.x)<.024*this.scale) radius=Math.max(radius,p.z)
    }
    this.radius=clamp(.85*radius,.048*this.scale,.057*this.scale)
    this.front=front
    this.center=calf.pos
  }

  // A unilateral anterior contact for the coarse skin. Without it, tension
  // across a deeply bent knee pulls the front surface through the patella.
  contact(vertices) {
    const {normal,center,radius}=this
    const p=new Vector3()
    for (const i of this.front) {
      p.fromArray(vertices,i).sub(center)
      const length=p.length()
      if (length>=radius || length<1e-7) continue
      const t=clamp((p.dot(normal)/length-.08)/.54,0,1)
      p.multiplyScalar(1+t*t*(3-2*t)*(radius/length-1)).add(center).toArray(vertices,i)
    }
  }
}
