const radius=.028
const bin=x=>Math.floor(x/radius)
const key=(x,y,z)=>(x*1024+y)*1024+z

// A rolling joint can bring a different part of the same belly under
// this skin sample. Estimate the supporting surface over a rest patch.
// The quadratic penalty suppresses distant, grazing contacts.
function support(patch,v,n,i,muscle) {
  let best=-Infinity
  for (const j of patch) {
    const x=muscle[j]-v[i],y=muscle[j+1]-v[i+1],z=muscle[j+2]-v[i+2]
    const gap=x*n[i]+y*n[i+1]+z*n[i+2]
    const slip=Math.max(0,x*x+y*y+z*z-gap*gap)
    best=Math.max(best,gap-slip/.04)
  }
  return best
}

// Bind correspondences in the neutral body only. A hand coming near the
// thigh must not start driving the thigh's skin. Use normal gap changes
// so tangential sliding and rigid translation do not drag the surface.
export class TissueSurface {
  constructor(model,surface,parts,muscle,fixed,regions) {
    this.drive=regions.drive
    const {count}=model.data
    const v=surface.output,n=surface.geom.attributes.normal.array
    const grid=new Map()
    this.anchors=[]
    for (const p of parts) for (let j=3*p.start;j<3*(p.start+p.count);j+=3) {
      const id=key(bin(muscle[j]),bin(muscle[j+1]),bin(muscle[j+2]))
      if (!grid.has(id)) grid.set(id,[])
      grid.get(id).push(j)
    }
    const links=[],patches=this.patches=new Map()
    const rolling=parts.filter(p=>p.material.rolling)
    for (let k=0;k<count;k++) {
      const mask=regions.drive[k]
      if (!mask) continue
      const i=3*k,x=bin(v[i]),y=bin(v[i+1]),z=bin(v[i+2])
      const anchors=[]
      let best=radius*radius,match=-1,gap=0
      for (let a=x-1;a<=x+1;a++) for (let b=y-1;b<=y+1;b++) for (let c=z-1;c<=z+1;c++) {
        const list=grid.get(key(a,b,c))
        if (!list) continue
        for (const j of list) {
          if (!(mask&regions.muscle[j/3])) continue
          const dx=muscle[j]-v[i],dy=muscle[j+1]-v[i+1],dz=muscle[j+2]-v[i+2]
          const dist=dx*dx+dy*dy+dz*dz
          if (fixed[j/3] && dist<radius*radius) anchors.push(j)
          if (dist>=best) continue
          const depth=dx*n[i]+dy*n[i+1]+dz*n[i+2]
          if (depth>.003 || depth*depth<.25*dist) continue
          best=dist; match=j; gap=depth
        }
      }
      if (anchors.length) this.anchors.push({k,patch:Uint32Array.from(anchors),
        rest:support(anchors,v,n,i,muscle)})
      if (match<0) continue
      const driver=rolling.find(p=>match>=p.start*3 && match<(p.start+p.count)*3)
      if (driver) {
        const patch=[]
        for (const p of rolling) if (p.side===driver.side && p.material.rolling===driver.material.rolling) {
          for (let j=3*p.start;j<3*(p.start+p.count);j+=3) {
            if (!(mask&regions.muscle[j/3])) continue
            const dx=muscle[match]-muscle[j],dy=muscle[match+1]-muscle[j+1],dz=muscle[match+2]-muscle[j+2]
            if (dx*dx+dy*dy+dz*dz<.04**2) patch.push(j)
          }
        }
        patches.set(k,Uint32Array.from(patch))
        gap=support(patch,v,n,i,muscle)
      }
      links.push(k,match,gap,1-best/(radius*radius))
    }
    this.links=Float32Array.from(links)
    this.offset=new Float32Array(count)
    this.buffer=new Float32Array(count)
  }

  apply(model,muscle,strength) {
    const {edges,valence,output:v}=model.surface
    const n=model.geometry.attributes.normal.array
    const {links,offset:d,buffer}=this
    d.fill(0)
    for (let t=0;t<links.length;t+=4) {
      const k=links[t],i=3*k,j=links[t+1]
      const x=muscle[j]-v[i],y=muscle[j+1]-v[i+1],z=muscle[j+2]-v[i+2]
      const patch=this.patches.get(k)
      const gap=patch ? support(patch,v,n,i,muscle) : x*n[i]+y*n[i+1]+z*n[i+2]
      const slip=patch ? 0 : Math.max(0,x*x+y*y+z*z-gap*gap)
      const weight=links[t+3]*Math.max(0,1-slip/.0016)
      // Less inward travel than outward pressure. Retain the measured
      // neutral silhouette; cap motion even at a folded joint.
      d[k]=Math.max(-.002,Math.min(.005,.7*(gap-links[t+2])))*weight*strength
    }
    // A rigid attachment cannot retreat with a neighbouring belly. Keep
    // its support unilateral and compare against the neutral envelope to
    // avoid adding bulk at rest. Only original neighbours can push here.
    for (const {k,patch,rest} of this.anchors) {
      const h=support(patch,v,n,3*k,muscle)
      const rise=h-Math.max(0,rest)
      if (d[k]<0) d[k]*=Math.min(1,Math.max(0,-h/.006))
      if (rise>0) d[k]=Math.max(d[k],Math.min(.005,rise)*strength)
    }
    for (let pass=0;pass<3;pass++) {
      buffer.fill(0)
      for (let j=0;j<edges.length;j+=4) {
        const a=edges[j],b=edges[j+1]
        buffer[a]+=d[b]
        buffer[b]+=d[a]
      }
      for (let i=0;i<d.length;i++) if (this.drive[i]) d[i]=.55*d[i]+.45*buffer[i]/valence[i]
    }
    for (let i=0;i<d.length;i++) {
      model.posed[3*i]+=n[3*i]*d[i]
      model.posed[3*i+1]+=n[3*i+1]*d[i]
      model.posed[3*i+2]+=n[3*i+2]*d[i]
    }
  }
}
