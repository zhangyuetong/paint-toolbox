// Independent checks on the triangles exported by the editor. Internal
// edges count once. Edges shorter than 1 mm at rest are excluded from
// the strain statistic, but still participate in the intersection test.
import {Ray,Vector3,Triangle} from 'three'

const ray=new Ray(),hit=new Vector3()
function segment(a,b,t) {
  ray.origin.copy(a)
  ray.direction.subVectors(b,a)
  const length=ray.direction.length()
  if (!length) return false
  ray.direction.multiplyScalar(1/length)
  if (!ray.intersectTriangle(t.a,t.b,t.c,false,hit)) return false
  const d=hit.distanceTo(a)
  return d>1e-8 && d<length-1e-8
}
function pierces(a,b) {
  return segment(a.a,a.b,b)||segment(a.b,a.c,b)||segment(a.c,a.a,b)
}
function crossings(triangles) {
  let count=0
  triangles.sort((a,b)=>a.low-b.low)
  for (let i=0;i<triangles.length;i++) {
    const a=triangles[i]
    for (let j=i+1;j<triangles.length;j++) {
      const b=triangles[j]
      if (b.low>a.high) break
      if (a.top<b.bottom || b.top<a.bottom || a.back>b.front || b.back>a.front) continue
      if (a.keys.some(k=>b.keys.includes(k))) continue
      if (pierces(a.t,b.t)||pierces(b.t,a.t)) count++
    }
  }
  return count
}

export function quality(parts,faces,rest,v) {
  let edges=0,strained=0,severe=0,creases=0,crossed=0
  const point=(a,i)=>new Vector3().fromArray(a,3*i)
  for (const p of parts) {
    const triangles=[],seen=new Map()
    for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
      const keys=[faces[i],faces[i+1],faces[i+2]]
      const t=new Triangle(...keys.map(k=>point(v,k)))
      const r=new Triangle(...keys.map(k=>point(rest,k)))
      const n=t.getNormal(new Vector3()),m=r.getNormal(new Vector3())
      const {a,b,c}=t
      triangles.push({t,keys,low:Math.min(a.x,b.x,c.x),high:Math.max(a.x,b.x,c.x),
        bottom:Math.min(a.y,b.y,c.y),top:Math.max(a.y,b.y,c.y),
        back:Math.min(a.z,b.z,c.z),front:Math.max(a.z,b.z,c.z)})
      for (let k=0;k<3;k++) {
        const u=keys[k],w=keys[(k+1)%3]
        const id=Math.min(u,w)*v.length+Math.max(u,w)
        const other=seen.get(id)
        if (!other) {seen.set(id,{n,m});continue}
        if (n.dot(other.n)<-.7 && m.dot(other.m)>=0) creases++
        const base=point(rest,u).distanceTo(point(rest,w))
        if (base<.001) continue
        const length=point(v,u).distanceTo(point(v,w))/base
        edges++
        if (length<.65 || length>1.35) strained++
        if (length<.5 || length>2) severe++
      }
    }
    crossed+=crossings(triangles)
  }
  return {edges,strained,severe,creases,crossed}
}
