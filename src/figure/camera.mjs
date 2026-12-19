import {OrthographicCamera, PerspectiveCamera, Vector3} from 'three'
import {clamp} from './joints.mjs'

const rad = Math.PI/180
export const focalRange=[18,180]
const [wide,long]=focalRange

// At fixed framing, foreshortening varies with reciprocal focal length.
// Zero switches projection without forgetting the previous lens.
export function perspective(view) {
  if (view.ortho) return 0
  return Math.round(1+99*(long/view.focal-1)/(long/wide-1))
}

export function setPerspective(view,strength) {
  view.ortho=strength===0
  if (!view.ortho) view.focal=long/(1+(strength-1)/99*(long/wide-1))
}

export function direction(azimuth,elevation) {
  const a = azimuth*rad, e = elevation*rad
  return new Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e))
}

export function newCamera() {
  return {target:[0,.87,0], azimuth:24, elevation:5, roll:0, span:2.1, focal:62, ortho:false}
}

export class CameraRig {
  perspective = new PerspectiveCamera()
  orthographic = new OrthographicCamera()
  aspect = 1

  sync(view) {
    const {target,azimuth,elevation,span,roll,focal,ortho} = view
    const c = this.current = ortho ? this.orthographic : this.perspective
    const d = ortho ? 6 : span*focal/24
    const center = new Vector3().fromArray(target)
    c.position.copy(direction(azimuth,elevation)).multiplyScalar(d).add(center)
    c.lookAt(center)
    c.rotateZ(roll*rad)
    c.near = Math.max(.006,d-4)
    c.far = d+8
    if (ortho) {
      c.top=span/2; c.bottom=-c.top
      c.right=c.top*this.aspect; c.left=-c.right
    } else {
      c.fov = Math.atan(12/focal)*2/rad
      c.aspect = this.aspect
    }
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    return c
  }

  // Fit projected extents instead of the bounding sphere. Consider depth so
  // that foreshortened fingers and toes survive even a wide-angle crop.
  fit(view, positions, margin=1.18) {
    const camera = this.sync(view)
    const local = camera.quaternion.clone().invert()
    const p = new Vector3()
    let left=Infinity, bottom=Infinity, right=-Infinity, top=-Infinity, near=-Infinity, far=Infinity
    for (let i=0; i<positions.length; i+=3) {
      p.fromArray(positions,i).applyQuaternion(local)
      left=Math.min(left,p.x); right=Math.max(right,p.x)
      bottom=Math.min(bottom,p.y); top=Math.max(top,p.y)
      near=Math.max(near,p.z); far=Math.min(far,p.z)
    }
    const center = new Vector3((left+right)/2,(top+bottom)/2,(near+far)/2)
    let span = .1
    for (let i=0; i<positions.length; i+=3) {
      p.fromArray(positions,i).applyQuaternion(local).sub(center)
      const depth = view.ortho ? 0 : p.z*24/view.focal
      span = Math.max(span,2*margin*Math.max(Math.abs(p.y),Math.abs(p.x)/this.aspect)+depth)
    }
    view.target = center.applyQuaternion(camera.quaternion).toArray()
    view.span = clamp(span,.06,35)
    this.sync(view)
  }

  pan(view, dx,dy, pixels) {
    const shift = new Vector3(-dx,dy,0).multiplyScalar(view.span/pixels)
      .applyQuaternion(this.current.quaternion)
    view.target = shift.add(new Vector3().fromArray(view.target)).toArray()
  }

  zoom(view, factor, x, y, pixels) {
    const old = view.span
    view.span = clamp(old*factor,.06,35)
    this.pan(view,x*(1-old/view.span),y*(1-old/view.span),pixels)
  }
}
