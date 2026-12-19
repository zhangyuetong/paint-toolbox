import {Quaternion, Vector3} from 'three'
import {coefficients} from './shoulder-fit.mjs'
import {clamp, sideSign} from './joints.mjs'

const rad = Math.PI/180

// A neutral control shoulder (SC to humeral head) spans two actual joints.
// The clavicle ends at AC, and the glenoid moves with the scapula. Project
// the fitted AC onto a sphere around SC. This preserves both distances and
// avoids stretching a bone or pulling the socket away from the humeral head.
export class Shoulder {
  constructor(control, palette) {
    this.sign=sideSign(control.name)
    const h=this.head=control.tail
    this.width=Math.abs(h.x)
    // Approximate sternoclavicular and acromioclavicular centres for the
    // neutral rig. These are also the targets for registering the atlas.
    const scale=this.width/.179
    this.sc=new Vector3(h.x*.097,h.y-.001*scale,h.z+.055*scale)
    this.ac=new Vector3(h.x*.873,h.y+.027*scale,h.z-.010*scale)
    this.shaft=this.ac.clone().sub(this.sc)
    this.length=this.shaft.length()
    this.axis=this.shaft.clone().normalize()
    this.socket=h.clone().sub(this.ac)
    this.rest=h.clone().sub(control.head).normalize()
    this.displacement=new Vector3()
    this.tip=new Vector3()
    const frame=()=>{
      const f={index:palette.length, name:control.name, q:new Quaternion(), shift:new Vector3()}
      palette.push(f)
      return f
    }
    this.collar=frame()
    this.blade=frame()
    this.spin=new Quaternion()
    this.axisOfRotation=new Vector3()
    this.pivot=new Vector3()
    this.raised=new Vector3()
    this.controlAxis=new Vector3()
    this.fit=new Float64Array(6)
  }

  // Elevation from the hanging arm and actual plane relative to the chest.
  // Use a rotation vector so the trajectory is continuous through eye level.
  // The source measured right arms. A reflection reverses the handedness
  // of rotations, so mirror axial and displacement vectors differently.
  predict(direction) {
    const {sign,fit}=this
    const angle=Math.acos(clamp(-direction.y,-1,1))/rad
    const t=Math.max(0,angle-10)/140
    const x=sign*direction.x, z=direction.z
    const plane=x<0 && z<0 ? Math.atan2(-x,-z) : clamp(Math.atan2(z,x),0,Math.PI/2)
    const lateral=Math.cos(2*plane)*Math.sin(t*Math.PI*140/170)
    // No measured extension trials. Fade the elevation contribution as
    // the upper arm goes directly backwards.
    const gain=1-Math.max(0,-direction.z)**2
    const [a,b,c,d,e]=coefficients
    for (let i=0;i<6;i++) {
      fit[i]=gain*(t*(a[i]+t*(b[i]+t*c[i]))+lateral*(d[i]+(t-.5)*e[i]))
    }
    const axis=this.axisOfRotation.set(-fit[2],-sign*fit[1],-sign*fit[0])
    const length=axis.length()
    this.blade.q.setFromAxisAngle(axis.normalize(),length*rad)
    this.displacement.set(sign*fit[5],fit[4],fit[3]).multiplyScalar(this.width/170)
    // Axial clavicular roll is an estimate from Ludewig et al. 2009, not
    // a fourth bone measured in the Utah biplane dataset.
    return -sign*31*rad*gain*clamp((angle-10)/110,0,1)
  }

  pose(control,parent,direction) {
    const {blade,collar,head,sc,tip,axis}=this
    control.shoulderBase.copy(control.frame)
    const base=control.shoulderBase
    this.displacement.set(0,0,0)
    blade.q.identity()
    const roll=direction ? this.predict(direction) : 0
    const socket=this.raised.copy(this.socket).applyQuaternion(blade.q)
    const shaft=this.pivot.copy(head).add(this.displacement).sub(socket).sub(sc).normalize()
    collar.q.setFromUnitVectors(axis,shaft).multiply(this.spin.setFromAxisAngle(axis,roll))
    tip.copy(shaft).multiplyScalar(this.length).add(socket).add(sc)
    // The MPFB control moves the skin and is also the parent of the arm.
    // Its swing transports the humeral head, without axial clavicle roll.
    const target=this.controlAxis.copy(tip).sub(control.head).normalize()
    control.frame.setFromUnitVectors(this.rest,target).premultiply(base)
    const origin=this.pivot.copy(sc).applyQuaternion(parent.q).add(parent.shift)
    tip.sub(sc).applyQuaternion(base).add(origin)
    control.pos.copy(target).applyQuaternion(base).multiplyScalar(-control.length).add(tip)
    collar.q.premultiply(base)
    collar.shift.copy(sc).applyQuaternion(collar.q).negate().add(origin)
    blade.q.premultiply(base)
    blade.shift.copy(head).applyQuaternion(blade.q).negate().add(tip)
  }

  // Approximate the shallow S of the clavicle with a medial bulge and a
  // lateral return. Use an outward unilateral constraint on the nearby
  // skin, without copying the roll of the entire bone onto the chest.
  bind(vertices,trunk) {
    this.trunk=trunk
    const scale=this.width/.179
    const p=new Vector3(),axis=new Vector3(),normal=new Vector3()
    this.support=[]
    for (let i=0;i<vertices.length;i+=3) {
      p.fromArray(vertices,i)
      const t=(p.x-this.sc.x)/this.shaft.x
      if (t<0 || t>.94) continue
      axis.copy(this.sc).addScaledVector(this.shaft,t)
      axis.z+=scale*.018*Math.sin(2*Math.PI*t)
      normal.copy(p).sub(axis)
      const depth=normal.length()
      if (depth<.002 || depth>.075*scale) continue
      normal.divideScalar(depth)
      if (normal.y<-.45 || normal.z<-.3) continue
      const weight=clamp((.082*scale-depth)/(.044*scale),0,1)*
        clamp(t/.18,0,1)*clamp((.94-t)/.34,0,1)
      this.support.push({i,axis:axis.clone(),normal:normal.clone(),
        gap:Math.min(depth*.94,.018*scale),weight})
    }
  }

  contact(vertices) {
    const {collar,pivot,controlAxis,raised}=this
    for (const {i,axis,normal,gap,weight} of this.support) {
      const p=pivot.copy(axis).applyQuaternion(collar.q).add(collar.shift)
      const n=controlAxis.copy(normal).applyQuaternion(this.trunk.q)
      const margin=raised.fromArray(vertices,i).sub(p).dot(n)
      if (margin>=gap) continue
      raised.fromArray(vertices,i).addScaledVector(n,.34*weight*(gap-margin)).toArray(vertices,i)
    }
  }
}
