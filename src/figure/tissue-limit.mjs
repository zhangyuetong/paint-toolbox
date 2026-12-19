// Estimate the skin plane from nearby subdivided vertices. Blend ties to
// avoid switching normals abruptly at a crease. Rebuild from the unmodified skin at the current pose.
// A hashed grid keeps memory bounded even for extended limbs.
// Cover both normal penetration and tangential vertex spacing on the
// coarsest thigh quads. A 15 mm search missed the hamstrings in a jump.
const radius=.020
const hash=(x,y,z)=>((x*73856093)^(y*19349663)^(z*83492791))&65535
const bin=x=>Math.floor(x/radius)

// At depth a fixed squared band shrinks to a fraction of a millimetre
// in distance. Widen it under folds so opposite exits blend gradually.
const bandAt=d=>.006**2+.2*Math.max(0,d-.015**2)

export class SkinLimit {
  constructor(size) {
    this.head=new Int32Array(65536)
    this.plane=new Float32Array(size/3*4)
  }

  // Search in the current pose, but penalise skin which was far away
  // at bind time. A passing arm must not become the neck's boundary.
  reference(skin,muscle,height,regions,free) {
    this.free=free
    this.regions=regions
    this.skin=skin
    this.muscle=muscle
    // Allow shoulder and hip tissue to slide across the joint.
    this.patch=(.16*height/174)**2
  }

  bind(parts,muscle,geometry) {
    const {head}=this
    const v=geometry.attributes.position.array
    const next=this.next??=new Int32Array(v.length/3)
    head.fill(-1)
    for (let i=0;i<v.length;i+=3) {
      const id=hash(bin(v[i]),bin(v[i+1]),bin(v[i+2]))
      next[i/3]=head[id]
      head[id]=i
    }
    this.sample(parts,muscle,geometry)
  }

  sample(parts,muscle,geometry) {
    const {head,next,plane,skin,muscle:rest,patch,regions}=this
    const v=geometry.attributes.position.array,n=geometry.attributes.normal.array
    const near=[]
    for (const p of parts) for (let k=p.start;k<p.start+p.count;k++) {
      if (!this.free[k]) continue
      const x=muscle[3*k],y=muscle[3*k+1],z=muscle[3*k+2]
      const a=bin(x),b=bin(y),c=bin(z)
      const reach=p.material.reach
      near.length=0
      const limit=(reach*radius)**2
      let best=limit,cutoff=limit
      for (let u=a-reach;u<=a+reach;u++) for (let w=b-reach;w<=b+reach;w++) for (let r=c-reach;r<=c+reach;r++) {
        for (let i=head[hash(u,w,r)];i!==-1;i=next[i/3]) {
          const dx=x-v[i],dy=y-v[i+1],dz=z-v[i+2]
          const distance=dx*dx+dy*dy+dz*dz
          if (distance>=cutoff || !(regions.muscle[k]&regions.skin[i/3])) continue
          const start=(rest[3*k]-skin[i])**2+(rest[3*k+1]-skin[i+1])**2+(rest[3*k+2]-skin[i+2])**2
          const d=distance+.1*Math.max(0,start-patch)
          if (d<cutoff) {
            near.push(i,d)
            if (d<best) {
              best=d
              cutoff=Math.min(limit,best+bandAt(best))
            }
          }
        }
      }
      const j=4*k
      plane[j+3]=Infinity
      if (best>=limit) continue
      const band=bandAt(best)
      let nx=0,ny=0,nz=0,gap=0,total=0
      for (let t=0;t<near.length;t+=2) {
        const i=near[t],d=near[t+1]-best
        if (d>=band) continue
        const w=(1-d/band)**2
        nx+=n[i]*w; ny+=n[i+1]*w; nz+=n[i+2]*w
        gap+=w*((x-v[i])*n[i]+(y-v[i+1])*n[i+1]+(z-v[i+2])*n[i+2])
        total+=w
      }
      gap/=total
      if (best>.015**2 && gap<0) continue
      nx/=total;ny/=total;nz/=total
      // On broad, sparsely sampled surfaces the nearest vertex can be
      // several mm away tangentially even when the skin is just 1 mm away.
      // Retain its plane; a distance-to-vertex cutoff would leave holes.
      plane[j]=nx; plane[j+1]=ny; plane[j+2]=nz
      plane[j+3]=x*nx+y*ny+z*nz-Math.min(reach>1 ? .018 : .003,gap+.0015)
    }
  }

  project(parts,v,free) {
    const a=this.plane
    for (const p of parts) for (let k=p.start;k<p.start+p.count;k++) {
      const i=k*3,j=k*4
      const excess=v[i]*a[j]+v[i+1]*a[j+1]+v[i+2]*a[j+2]-a[j+3]
      if (excess<=0 || !free[k]) continue
      const d=excess*free[k]
      v[i]-=d*a[j]; v[i+1]-=d*a[j+1]; v[i+2]-=d*a[j+2]
    }
  }
}
