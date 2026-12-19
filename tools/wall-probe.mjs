// Crossing order above the umbilicus, to either side of linea alba.
// Compare the rectus against BOTH laminae, not a single interval from
// the back wall to the front wall. The two aponeuroses can overlap.
import {Ray, Vector3} from 'three'
import {rectusSheath} from '../src/figure/anatomy.mjs'

function probe(model,atlas) {
  const skin=model.geometry.attributes.position
  const navel=(skin.getY(4120)+skin.getY(4121))*.5
  const layer=atlas.muscles
  const v=layer.mesh.geometry.attributes.position.array
  const index=layer.faces
  const origin=new Vector3(),ray=new Ray(origin,new Vector3(0,0,1))
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),q=new Vector3()
  function hits({faceStart,faceEnd},points=v) {
    const z=[]
    for (let i=3*faceStart;i<3*faceEnd;i+=3) {
      const u=3*index[i],w=3*index[i+1],t=3*index[i+2]
      if ((points[u+1]<origin.y&&points[w+1]<origin.y&&points[t+1]<origin.y) ||
          (points[u+1]>origin.y&&points[w+1]>origin.y&&points[t+1]>origin.y)) continue
      if (ray.intersectTriangle(a.fromArray(points,u),b.fromArray(points,w),c.fromArray(points,t),false,q)) z.push(q.z*1000)
    }
    return z.sort((x,y)=>x-y).filter((x,i)=>!i || x-z[i-1]>1e-4)
  }
  return {navel,origin,hits}
}

export function sheath(model,atlas,side) {
  const {navel,origin,hits}=probe(model,atlas)
  const {above,contains}=rectusSheath
  const parts=[...above.anterior,contains,above.posterior[1]].map(label=>
    atlas.find((side==='l'?'左':'右')+label))
  const stats={samples:0,missing:0,front:0,back:0,emerged:0,over2:0,sheets:0}
  for (let x=15;x<=45;x+=3) for (let y=10;y<=100;y+=3) {
    origin.set((side==='l'?x:-x)/1000,navel+y/1000,0)
    const [outer,inner,rectus,transverse]=parts.map(p=>hits(p))
    if (outer.length!==2 || inner.length!==4 || rectus.length!==2 || transverse.length!==2) {
      stats.missing++
      continue
    }
    const front=rectus[1]-Math.min(inner[2],outer[0])
    const back=Math.max(inner[1],transverse[1])-rectus[0]
    if (Math.max(front,back)>2) stats.over2++
    if (rectus[1]>Math.max(outer[1],inner[3])) stats.emerged++
    stats.front=Math.max(stats.front,front)
    stats.back=Math.max(stats.back,back)
    stats.sheets=Math.max(stats.sheets,inner[3]-outer[0])
    stats.samples++
  }
  return stats
}

// During flexion the deep lamina changes side along the rectus. Only
// compare rays on which the mapped mesh already has an anterior cover.
export function lowerSheet(model,atlas) {
  const {navel,origin,hits}=probe(model,atlas)
  const rectus=atlas.find('左'+rectusSheath.contains)
  const cover=atlas.find('左'+rectusSheath.below.anterior.at(-1))
  const {raw}=atlas.muscles.tissue
  let count=0,crossed=0,missing=0,max=0
  for (let x=10;x<=45;x+=3) for (let y=-120;y<10;y+=3) {
    origin.set(x/1000,navel+y/1000,-.5)
    const a=hits(rectus,raw).at(-1),b=hits(cover,raw).at(-1)
    if (!(b>=a && a>=0)) continue
    count++
    const c=hits(rectus).at(-1),d=hits(cover).at(-1)
    if (c===undefined || d===undefined) {missing++;continue}
    if (c>d) {crossed++;max=Math.max(max,c-d)}
  }
  return {count,crossed,missing,max}
}

// Carry neutral cross sections through the solve, even in a bent pose.
// Each intersected triangle contributes its segment midpoint weighted by
// segment length. This samples the same material before and after posing.
export function wallSlip(model,atlas) {
  const {tissue,mesh,base}=atlas.muscles
  const f=tissue.faces,solved=mesh.geometry.attributes.position.array
  const lateral=new Vector3(1,0,0).applyQuaternion(model.rig.byName.spine_03.q)
  const dot=(v,i)=>lateral.x*v[i]+lateral.y*v[i+1]+lateral.z*v[i+2]
  const a=new Vector3(),b=new Vector3(),u=new Vector3()
  function section(p,y) {
    let length=0,raw=0,final=0
    for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
      let first=true,x=0,z=0
      for (let j=0;j<3;j++) {
        const s=3*f[i+j],t=3*f[i+(j+1)%3]
        if ((base[s+1]<y)===(base[t+1]<y)) continue
        const w=(y-base[s+1])/(base[t+1]-base[s+1])
        const point=first?a:b
        point.fromArray(base,s).lerp(u.fromArray(base,t),w)
        const shift=v=>dot(v,s)*(1-w)+dot(v,t)*w-point.x
        x+=shift(tissue.raw)
        z+=shift(solved)
        if (first) first=false
        else {
          const weight=a.distanceTo(b)
          length+=weight
          raw+=weight*x
          final+=weight*z
        }
      }
    }
    if (!length) throw Error('Empty wall section '+p.title)
    return [raw/(2*length),final/(2*length)]
  }
  const mid=atlas.find(rectusSheath.midline)
  const rectus=['左','右'].map(side=>atlas.find(side+rectusSheath.contains))
  let bottom=Infinity,top=-Infinity
  for (let k=mid.start;k<mid.start+mid.count;k++) {
    bottom=Math.min(bottom,base[3*k+1])
    top=Math.max(top,base[3*k+1])
  }
  // Peak lateral difference across any 60 mm of the midline or the
  // paired rectus centres. Leave 10 mm at the narrow irregular tips.
  const peaks={line:[0,0],rectus:[0,0]},samples=[]
  for (let mm=Math.ceil(bottom*200)*5+10;mm<top*1000-10;mm+=5) {
    const y=mm/1000,[l,r]=rectus.map(p=>section(p,y))
    const sample={line:section(mid,y),rectus:l.map((v,j)=>(v+r[j])/2)}
    if (samples.length>=12) {
      const previous=samples.at(-12)
      for (const key of Object.keys(peaks)) for (let j=0;j<2;j++) {
        peaks[key][j]=Math.max(peaks[key][j],1000*Math.abs(sample[key][j]-previous[key][j]))
      }
    }
    samples.push(sample)
  }
  return peaks
}
