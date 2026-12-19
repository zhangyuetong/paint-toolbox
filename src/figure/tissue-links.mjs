import {Vector3} from 'three'
import {interfaces} from './muscle-anatomy.mjs'
import {resolveFrame} from './rig.mjs'

// Propagate from attachment patches over surface edges, never through a
// folded belly. Distances use the body's own neutral geometry. A fixed
// anchor is exact, the transition can yield, the belly slides freely.
export function attachments(p,points,mesh,free) {
  const {start,count}=p
  const end=start+count,dist=new Float32Array(count).fill(Infinity)
  const queue=[]
  for (let k=start;k<end;k++) {
    if (!free[k]) {dist[k-start]=0;queue.push(k)}
  }
  const radius=.009
  for (let head=0;head<queue.length;head++) {
    const k=queue[head],i=k*3
    for (let n=mesh.start[k];n<mesh.start[k+1];n++) {
      const other=mesh.adjacent[n]
      const j=other*3
      const next=dist[k-start]+Math.hypot(points[i]-points[j],points[i+1]-points[j+1],points[i+2]-points[j+2])
      if (next>=radius || Math.fround(next)>=dist[other-start]) continue
      dist[other-start]=next
      queue.push(other)
    }
  }
  for (let k=start;k<end;k++) {
    const u=dist[k-start]/radius
    if (u<1 && free[k]) free[k]=Math.min(free[k],.16+.84*u*(2-u))
  }
}

// An unlabelled end has no bone pin. Retain the axial transition in the
// same neutral direction as the contractile field. Even at an extremity
// contact can move it, and it cannot become a rigid skin support.
export function taperEnds(p,v,axis,free) {
  const [a,b]=p.ends
  if (a.length && b.length) return
  const along=i=>v[3*i]*axis.x+v[3*i+1]*axis.y+v[3*i+2]*axis.z
  let lo=Infinity,hi=-Infinity
  for (let k=p.start;k<p.start+p.count;k++) {
    const t=along(k)
    lo=Math.min(lo,t)
    hi=Math.max(hi,t)
  }
  for (let k=p.start;k<p.start+p.count;k++) {
    const t=(along(k)-lo)/(hi-lo)
    const u=Math.min(a.length?1:t,b.length?1:1-t)
    free[k]*=Math.min(1,Math.max(.005,(u-.14)/.14))
  }
}

// Limit extreme edge strain even on passive parts. Use simultaneous
// corrections; pinned neighbours leave all correction to the mobile end.
export class StrainLimit {
  constructor(v,{start,adjacent}) {
    const restBend=this.restBend=new Float32Array(start.length-1)
    const lengths=this.lengths=new Float32Array(adjacent.length)
    for (let k=0;k+1<start.length;k++) {
      const i=k*3
      let x=0,y=0,z=0
      for (let j=start[k];j<start[k+1];j++) {
        const b=adjacent[j]*3
        x+=v[b]-v[i];y+=v[b+1]-v[i+1];z+=v[b+2]-v[i+2]
        lengths[j]=Math.sqrt((v[i]-v[b])**2+(v[i+1]-v[b+1])**2+(v[i+2]-v[b+2])**2)
      }
      restBend[k]=Math.sqrt(x*x+y*y+z*z)
    }
  }

  project(parts,v,{free,delta,start,adjacent},strength) {
    for (const p of parts) {
      const gain=strength*p.material.elasticity
      const end=p.start+p.count
      for (let k=p.start;k<end;k++) {
        const a=k*3,w=free[k]
        if (!w) continue
        let x=0,y=0,z=0,weight=0,bx=0,by=0,bz=0
        for (let j=start[k];j<start[k+1];j++) {
          const neighbour=adjacent[j],b=3*neighbour
          const u=v[b]-v[a],h=v[b+1]-v[a+1],r=v[b+2]-v[a+2]
          bx+=u;by+=h;bz+=r
          const len2=u*u+h*h+r*r,rest=this.lengths[j],rr=rest*rest
          if (len2<1e-14 || (len2>=.65**2*rr && len2<=1.35**2*rr)) continue
          const ratio=1-(len2>rr?1.35:.65)*rest/Math.sqrt(len2)
          const t=2*w/(w+free[neighbour])
          x+=t*ratio*u;y+=t*ratio*h;z+=t*ratio*r
          weight+=Math.min(1,Math.abs(ratio)*5)
        }
        const scale=gain*w/(.55*(start[k+1]-start[k])+.45*weight||1)
        // Bending need not stretch any edge. Limit the increase in
        // umbrella curvature without flattening the neutral relief.
        const count=start[k+1]-start[k]
        const bend=Math.sqrt(bx*bx+by*by+bz*bz)
        const limit=this.restBend[k]*1.1+.0001*count
        const relax=bend>limit ? .48*gain*w*(1-limit/bend)/count : 0
        delta[a]=x*scale+bx*relax
        delta[a+1]=y*scale+by*relax
        delta[a+2]=z*scale+bz*relax
      }
      for (let k=p.start;k<end;k++) if (free[k]) {
        const j=k*3
        v[j]+=delta[j];v[j+1]+=delta[j+1];v[j+2]+=delta[j+2]
      }
    }
  }
}

// Locate neighbouring patches once on the source. Do not pair new surfaces
// that happen to touch when the user folds a limb. Atlas units here are mm.
function neighbours(outer,inner,points,same) {
  const pairs=[]
  for (const p of outer) for (let i=p.start;i<p.start+p.count;i++) {
    let best=4**2,match=-1
    const a=i*3
    for (const q of inner) {
      if (p===q || (same && q.start<p.start)) continue
      for (let j=q.start;j<q.start+q.count;j++) {
        const b=3*j
        const d=(points[a]-points[b])**2+(points[a+1]-points[b+1])**2+(points[a+2]-points[b+2])**2
        if (d<best) {best=d;match=j}
      }
    }
    if (match>=0) pairs.push(i,match)
  }
  return Uint32Array.from(pairs)
}

export class TissueLinks {
  constructor(parts,points) {
    this.groups=[]
    this.sum=new Float32Array(points.length)
    this.weights=new Float32Array(points.length/3)
    const vertices=new Set()
    for (const side of ['l','r']) for (const rule of interfaces) {
      const select=id=>parts.filter(p=>p.side===side && (p.space===id || p.label===id))
      const outer=select(rule.cover),inner=select(rule.deep)
      if (!outer.length || !inner.length) throw Error('Unknown interface '+rule.cover+' / '+rule.deep)
      const pairs=neighbours(outer,inner,points,rule.cover===rule.deep)
      if (!pairs.length) continue
      for (const k of pairs) vertices.add(k)
      this.groups.push({rule,side,pairs})
    }
    this.vertices=Uint32Array.from(vertices)
  }

  bind(v,rest) {
    const d=new Vector3(),t=new Vector3()
    for (const g of this.groups) {
      const {pairs,side,rule}=g
      if (rule.frame) g.inverse=resolveFrame(rest,rule.frame,side).q.clone().invert()
      g.ref=new Float32Array(pairs.length*2)
      for (let k=0;k<pairs.length;k+=2) {
        d.fromArray(v,pairs[k]*3).sub(t.fromArray(v,pairs[k+1]*3))
        const gap=d.length()
        if (rule.frame) d.normalize().applyQuaternion(g.inverse).toArray(g.ref,2*k)
        g.ref[2*k+3]=gap
      }
    }
  }

  project(v,free,rig) {
    const {weights,sum,vertices}=this
    const d=new Vector3(),b=new Vector3(),n=new Vector3()
    for (const k of vertices) {weights[k]=0;sum[3*k]=sum[3*k+1]=sum[3*k+2]=0}
    for (const {pairs,rule,ref,side} of this.groups) {
      const frame=rule.frame && resolveFrame(rig,rule.frame,side)
      for (let k=0;k<pairs.length;k+=2) {
        const i=pairs[k],j=pairs[k+1],a=3*i,c=3*j
        const support=frame?0:free[j],mobilities=free[i]+support,gap=ref[2*k+3]
        if (!mobilities || gap<.0001) continue
        weights[i]++
        if (support) weights[j]++
        d.fromArray(v,a).sub(b.fromArray(v,c))
        let amount
        if (frame) {
          // One-sided order along the transported separation direction.
          // In-plane motion is unconstrained. Fade across the patch rim.
          n.fromArray(ref,2*k).applyQuaternion(frame.q)
          const h=d.dot(n),slip=Math.sqrt(Math.max(0,d.lengthSq()-h*h))
          amount=Math.min(.002,Math.min(.001,gap*.25)-h)*Math.min(1,Math.max(0,(.028-slip)/.014))
          if (amount<=0) continue
        } else {
          const dist=d.length()
          if (dist<=gap+rule.slack) continue
          n.copy(d).multiplyScalar(-1/dist)
          amount=Math.min(.002,dist-gap-rule.slack)
        }
        n.multiplyScalar(.65*amount/mobilities)
        sum[a]+=free[i]*n.x;sum[a+1]+=free[i]*n.y;sum[a+2]+=free[i]*n.z
        sum[c]-=support*n.x;sum[c+1]-=support*n.y;sum[c+2]-=support*n.z
      }
    }
    for (const k of vertices) if (weights[k]) {
      const j=3*k
      v[j]+=sum[j]/weights[k];v[j+1]+=sum[j+1]/weights[k];v[j+2]+=sum[j+2]/weights[k]
    }
  }
}
