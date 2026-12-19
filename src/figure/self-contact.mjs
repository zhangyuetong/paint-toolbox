// An edge piercing a non-incident triangle identifies a local fold even
// on a thin shell with no enclosed vertices. Return the smaller normal
// distance of its two ends. A grazing hit needs very little correction.
function pierce(v,i,j,a,b,c) {
  const ux=v[b]-v[a],uy=v[b+1]-v[a+1],uz=v[b+2]-v[a+2]
  const vx=v[c]-v[a],vy=v[c+1]-v[a+1],vz=v[c+2]-v[a+2]
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
  const x=v[i]-v[a],y=v[i+1]-v[a+1],z=v[i+2]-v[a+2]
  const dx=v[j]-v[i],dy=v[j+1]-v[i+1],dz=v[j+2]-v[i+2]
  const h=x*nx+y*ny+z*nz,d=-(dx*nx+dy*ny+dz*nz)
  if (h*(d-h)<=0) return 0
  const px=y*dz-z*dy,py=z*dx-x*dz,pz=x*dy-y*dx
  const s=(px*vx+py*vy+pz*vz)/d
  if (s<0 || s>1) return 0
  const t=-(px*ux+py*uy+pz*uz)/d
  if (t<0 || s+t>1) return 0
  return Math.min(Math.abs(h),Math.abs(d-h))/Math.sqrt(nx*nx+ny*ny+nz*nz)
}

// Sweep within a single piece. Only compared faces share the scratch
// storage. Topological neighbours can meet along a hinge without contact.
export class SelfContact {
  constructor(parts,faces) {
    this.faces=faces
    const n=Math.max(...parts.map(p=>p.faceEnd-p.faceStart))
    this.order=new Uint32Array(n)
    this.bounds=new Float32Array(n*6)
  }

  mark(part,v,fold) {
    const {faces:f,bounds:b}=this
    const start=part.faceStart*3,n=part.faceEnd-part.faceStart
    const order=this.order.subarray(0,n)
    for (let t=0;t<n;t++) {
      const i=start+3*t,a=3*f[i],c=3*f[i+1],d=3*f[i+2]
      order[t]=6*t
      for (let k=0;k<3;k++) {
        b[6*t+k]=Math.min(v[a+k],v[c+k],v[d+k])
        b[6*t+k+3]=Math.max(v[a+k],v[c+k],v[d+k])
      }
    }
    order.sort((x,y)=>b[x+1]-b[y+1])
    let count=0
    for (let t=0;t<n;t++) {
      const u=order[t],i=start+u/2,a=f[i],c=f[i+1],d=f[i+2]
      for (let j=t+1;j<n;j++) {
        const w=order[j]
        if (b[w+1]>b[u+4]) break
        if (b[w]>b[u+3] || b[u]>b[w+3] || b[w+2]>b[u+5] || b[u+2]>b[w+5]) continue
        const l=start+w/2,x=f[l],y=f[l+1],z=f[l+2]
        if (a===x || a===y || a===z || c===x || c===y || c===z || d===x || d===y || d===z) continue
        const depth=Math.max(
          pierce(v,3*a,3*c,3*x,3*y,3*z),pierce(v,3*c,3*d,3*x,3*y,3*z),pierce(v,3*d,3*a,3*x,3*y,3*z),
          pierce(v,3*x,3*y,3*a,3*c,3*d),pierce(v,3*y,3*z,3*a,3*c,3*d),pierce(v,3*z,3*x,3*a,3*c,3*d))
        if (!depth) continue
        count++
        const gain=Math.min(1,depth/.0006)
        for (const k of [a,c,d,x,y,z]) fold[k]=Math.max(fold[k],gain)
      }
    }
    return count
  }
}
