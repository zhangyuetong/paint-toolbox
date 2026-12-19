import {Quaternion,Vector3} from 'three'
import {resolveFrame} from './rig.mjs'
import {muscleStretch} from './muscle-unit.mjs'

const clamp=x=>Math.max(0,Math.min(1,x))
const ramp=x=>clamp(x)**2*(3-2*clamp(x))
const relaxed={stretch:muscleStretch(0),response:0}

// The skeleton supplies the line of action. Fit only the occupied part
// of that line to the mesh: a mesh can end before its tendon reaches bone.
class FibreField {
  constructor(p,bone,points,reference,free) {
    const d=new Vector3(),mid=new Vector3(),axis=reference.axis
    let lo=Infinity,hi=-Infinity
    for (let k=0;k<p.count;k++) {
      d.fromArray(points,3*(p.start+k))
      mid.add(d)
      if (!free[p.start+k]) continue
      const t=d.dot(axis)
      lo=Math.min(lo,t)
      hi=Math.max(hi,t)
    }
    mid.divideScalar(p.count)
    // Include every mobile point. A broad attachment may span much of
    // a short belly, so its centroid alone cannot delimit contraction.
    // Leave half a sampling interval for the falloff at each free end.
    const bins=12,margin=(hi-lo)/(2*bins)
    lo-=margin
    hi+=margin
    const [start,end]=p.ends
    const at=patch=>patch.reduce((sum,k)=>sum+d.fromArray(points,3*k).dot(axis),0)/patch.length
    if (start.length) lo=Math.min(lo,at(start))
    if (end.length) hi=Math.max(hi,at(end))
    const shaft=bone.tip.clone().sub(bone.pos).normalize()
    const radial=mid.clone().sub(bone.pos)
    radial.addScaledVector(shaft,-radial.dot(shaft))
    const a=axis.clone().multiplyScalar(lo)
    const length=this.length=hi-lo
    if (!(length>1e-6)) throw Error('Degenerate fibre field '+p.id)
    // A sheet without a bony footprint contracts around its own centre.
    this.center=p.material.sharedSheath ? clamp((mid.dot(axis)-lo)/length) : .43
    if (axis.clone().cross(radial).lengthSq()<1e-14) {
      radial.set(0,0,1).applyQuaternion(bone.q)
      if (Math.abs(axis.dot(radial))>.95) radial.set(1,0,0).applyQuaternion(bone.q)
    }
    const width=this.width=axis.clone().cross(radial).normalize()
    const depth=this.depth=width.clone().cross(axis)
    // Fit a curved centreline to the neutral skin of the muscle. Keep
    // transverse expansion centred on the bundle, not on the arm axis.
    const centres=Array.from({length:bins+1},()=>new Vector3())
    const weights=new Float64Array(bins+1)
    const coords=this.coords=new Float32Array(p.count*3)
    for (let k=0;k<p.count;k++) {
      d.fromArray(points,3*(p.start+k)).sub(a)
      const x=clamp(d.dot(axis)/length)
      coords[3*k]=x
      for (let i=0;i<=bins;i++) {
        const w=Math.exp(-.5*(i-bins*x)**2)
        centres[i].addScaledVector(d,w)
        weights[i]+=w
      }
    }
    centres.forEach((v,j)=>v.divideScalar(weights[j]))
    for (let k=0;k<p.count;k++) {
      const i=k*3,x=coords[i]*bins,j=Math.min(bins-1,Math.floor(x))
      mid.copy(centres[j]).lerp(centres[j+1],x-j)
      d.fromArray(points,3*(p.start+k)).sub(a).sub(mid)
      coords[i+1]=d.dot(width)
      coords[i+2]=d.dot(depth)
    }
  }

  // Transport transverse axes into the plane normal to the live tangent.
  // Both projections agree under rigid motion. Their sum fades smoothly at
  // an inverted tangent, where the roll has no unique continuation.
  frame(axis,q) {
    const width=this.width.clone().applyQuaternion(q).projectOnPlane(axis)
    const depth=this.depth.clone().applyQuaternion(q)
    width.sub(depth.cross(axis))
    width.divideScalar(Math.max(.1,width.length()))
    return {axis,width,depth:depth.crossVectors(width,axis)}
  }

  offset(i,stretch,fit,from,to,w,out,other) {
    const s=3*i,x=this.coords[s],weight=(4*x*(1-x))**2
    const l=(stretch.length-1)*this.length*(x-this.center)
    const u=(stretch.width/fit-1)*this.coords[s+1]
    const v=(stretch.depth*fit-1)*this.coords[s+2]
    out.copy(from.axis).multiplyScalar(l).addScaledVector(from.width,u).addScaledVector(from.depth,v)
    if (from!==to) {
      other.copy(to.axis).multiplyScalar(l).addScaledVector(to.width,u).addScaledVector(to.depth,v)
      out.lerp(other,w)
    }
    return out.multiplyScalar(weight)
  }
}

class MusclePath {
  constructor(part,line,rest,points,free) {
    this.part=part
    this.reference=line.reference
    const profile=this.profile=part.material.unit.route
    this.origin=line.points[0].index
    this.mobile=line.points.at(-1).index
    const carrier=resolveFrame(rest,profile.frame,part.side)
    const shaft=carrier.pos ? carrier : rest.skinBones[this.origin]
    if (!shaft.pos || (profile.fixed && !part.material.span)) throw Error('Unbound path '+part.id)
    this.carrier=carrier.index
    this.from=rest.skinBones[profile.fixed ? this.origin : this.carrier].q.clone().invert()
    if (profile.fixed) this.to=rest.skinBones[this.mobile].q.clone().invert()
    this.field=new FibreField(part,shaft,points,line.reference,free)
    if (profile.arc) {
      this.offset=new Float32Array(3*part.count)
      const d=new Vector3()
      for (let i=0;i<part.count;i++) {
        d.fromArray(points,3*(part.start+i)).sub(shaft.pos).toArray(this.offset,i*3)
      }
    }
  }

  apply(rig,v,free,unit) {
    const {field,profile,part:p}=this
    const {stretch,response,path=this.reference}=unit===null ? relaxed : unit
    if (!response && !this.offset && !profile.depthFit) return
    const a=rig.skinBones[profile.fixed ? this.origin : this.carrier].q.clone().multiply(this.from)
    const b=profile.fixed ? rig.skinBones[this.mobile].q.clone().multiply(this.to) : a
    // Blend displacements, never shortest-path rotations, for the belly.
    // The optional arc alone fades out before a relative half-turn.
    const gain=this.offset && ramp(Math.abs(a.dot(b))/.09)
    const shape=response || profile.depthFit
    if (!shape && !gain) return
    // Segment tangents are sampled at their neutral arc-length centres.
    // A straight spanning muscle still blends its two attachment frames.
    const frames=shape && path.segments.map((axis,i)=>field.frame(axis,
      i>0 && i===path.segments.length-1 ? b : a))
    if (shape && profile.fixed && frames.length===1) frames.push(field.frame(path.segments[0],b))
    const limit=gain && profile.arc*field.length
    const q=gain && new Quaternion(),s=gain && new Vector3()
    const d=new Vector3(),t=new Vector3()
    const restFit=profile.depthFit??1
    const fit=restFit+(1-restFit)*.42*response
    for (let i=0;i<p.count;i++) {
      if (!free[p.start+i]) continue
      const w=profile.fixed ? p.attachment[i]/255 : field.coords[3*i]
      if (shape) {
        const knots=this.reference.knots
        let j=0,mix=w
        if (knots.length>1) {
          while (j+2<knots.length && w>knots[j+1]) j++
          mix=clamp((w-knots[j])/(knots[j+1]-knots[j]))
        }
        field.offset(i,stretch,fit,frames[j],frames[j+1]??frames[j],mix,d,t)
      } else d.set(0,0,0)
      if (gain) {
        q.slerpQuaternions(a,b,w)
        t.fromArray(this.offset,3*i)
        s.copy(t).applyQuaternion(a).lerp(t.applyQuaternion(b),w)
        t.fromArray(this.offset,3*i).applyQuaternion(q).sub(s)
        d.addScaledVector(t,gain/Math.sqrt(1+t.lengthSq()/(limit*limit)))
      }
      d.multiplyScalar(free[p.start+i])
      const j=3*(p.start+i)
      v[j]+=d.x; v[j+1]+=d.y; v[j+2]+=d.z
    }
  }
}

export function musclePaths(bindings,rest,points,free) {
  return bindings.map(({part,line})=>new MusclePath(part,line,rest,points,free))
}
