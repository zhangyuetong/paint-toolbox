// A diagnostic for the closed, subdivided cast. The atlas may cross a silhouette
// on neither orthographic view and still emerge through e.g. the front of an arm.
// This does not measure errors relative to a human subject.
import {Triangle, Vector3} from 'three'

const cell=.008
const bin=x=>Math.floor(x/cell)
const key=(x,y)=>4096*y+x

export class Enclosure {
  constructor(geometry) {
    const p=this.points=geometry.attributes.position.array
    const f=this.faces=geometry.index.array
    const grid=this.grid=new Map()
    this.visited=new Uint32Array(f.length/3)
    this.query=0
    this.triangle=new Triangle()
    this.v=new Vector3()
    this.closest=new Vector3()
    // 2D broad phase for the ray and for the subsequent distance queries.
    for (let i=0;i<f.length;i+=3) {
      const a=3*f[i], b=3*f[i+1], c=3*f[i+2]
      const x0=bin(Math.min(p[a],p[b],p[c])), x1=bin(Math.max(p[a],p[b],p[c]))
      const y0=bin(Math.min(p[a+1],p[b+1],p[c+1])), y1=bin(Math.max(p[a+1],p[b+1],p[c+1]))
      for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++) {
        const id=key(x,y)
        if (!grid.has(id)) grid.set(id,[])
        grid.get(id).push(i)
      }
    }
    if (!grid.size) throw Error('An empty mesh has no inside')
  }

  contains(x,y,z) {
    // Directed crossings of a +Z ray. Nonzero winding includes overlapping
    // limbs. A sub-nanometre offset avoids rays exactly on mesh edges.
    x+=1.138e-10
    y+=2.179e-10
    const list=this.grid.get(key(bin(x),bin(y)))
    if (!list) return false
    const p=this.points, f=this.faces
    let winding=0
    for (const i of list) {
      const a=3*f[i],b=3*f[i+1],c=3*f[i+2]
      const ax=p[a],ay=p[a+1],u=p[b]-ax,v=p[b+1]-ay,s=p[c]-ax,t=p[c+1]-ay
      const det=u*t-v*s
      if (!det) continue
      const dx=x-ax,dy=y-ay
      const l=(dx*t-dy*s)/det
      if (l<0 || l>1) continue
      const m=(u*dy-v*dx)/det
      if (m<0 || l+m>1) continue
      if (z<(1-l-m)*p[a+2]+l*p[b+2]+m*p[c+2]) winding+=Math.sign(det)
    }
    return winding!==0
  }

  checkBin(x,y,best) {
    const list=this.grid.get(key(x,y))
    if (!list) return best
    const {visited,query,points:p,faces:f,triangle,v,closest}=this
    for (const i of list) {
      if (visited[i/3]===query) continue
      visited[i/3]=query
      const a=f[i]*3, b=f[i+1]*3, c=f[i+2]*3
      const dz=Math.max(0,Math.min(p[a+2],p[b+2],p[c+2])-v.z,v.z-Math.max(p[a+2],p[b+2],p[c+2]))
      if (dz*dz>=best) continue
      triangle.a.fromArray(p,a)
      triangle.b.fromArray(p,b)
      triangle.c.fromArray(p,c)
      triangle.closestPointToPoint(v,closest)
      best=Math.min(best,closest.distanceToSquared(v))
    }
    return best
  }

  outside(x,y,z) {
    if (this.contains(x,y,z)) return 0
    return this.surfaceDistance(x,y,z)
  }

  surfaceDistance(x,y,z) {
    this.v.set(x,y,z)
    this.query++
    const u=bin(x),v=bin(y)
    let best=this.checkBin(u,v,Infinity)
    // Any triangle not visited within r rings is at least r cells away.
    for (let r=1;best>((r-1)*cell)**2;r++) {
      if (r>512) throw Error('Atlas is more than four metres outside its cast')
      for (let j=-r;j<=r;j++) {
        best=this.checkBin(u+j,v-r,best)
        best=this.checkBin(u+j,v+r,best)
        if (j===-r || j===r) continue
        best=this.checkBin(u-r,v+j,best)
        best=this.checkBin(u+r,v+j,best)
      }
    }
    return Math.sqrt(best)
  }
}

// Each vertex represents one third of the area of each adjacent triangle.
// An estimate of exposed area, not the clipped surface area or a volume.
export function vertexAreas(geometry) {
  const p=geometry.attributes.position.array, f=geometry.index.array
  const a=new Vector3(), b=new Vector3(), c=new Vector3()
  const area=new Float64Array(p.length/3)
  for (let i=0;i<f.length;i+=3) {
    a.fromArray(p,3*f[i])
    b.fromArray(p,3*f[i+1]).sub(a)
    c.fromArray(p,3*f[i+2]).sub(a)
    const d=b.cross(c).length()/6
    area[f[i]]+=d
    area[f[i+1]]+=d
    area[f[i+2]]+=d
  }
  return area
}
