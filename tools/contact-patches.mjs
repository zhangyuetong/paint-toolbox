// Check whether a contact present in the packed atlas survives the transfer
// to the character. Track the SAME vertex pairs throughout a pose sweep.
// Nearest vertices within a named area are proxies, not digitised entheses.
import assert from 'node:assert/strict'

const upperArm=(x,y)=>x>148&&y<1300
const patches=[
  ['FJ1447M','锁骨', (x,y)=>x<75&&y>1280],
  ['FJ1464M','胸骨', x=>x<30],
  ['FJ1447M','肱骨', upperArm],
  ['FJ1446M','肱骨', upperArm],
  ['FJ1464M','肱骨', upperArm],
  ['FJ1456M','肩胛骨', (x,y,z)=>y>1300&&z>70],
  ['FJ1456M','肋骨', (x,y)=>y<1250],
  ['FMA13378','髋骨', (x,y)=>y<812],
  ['FMA13378','肋软骨', (x,y)=>y>1080],
  ['FMA13359','肱骨', upperArm],
  ['FJ1459M','肩胛骨', (x,y,z)=>z<47],
  ['FJ1468M','锁骨', (x,y)=>y>1290],
  ['FJ1479M','肩胛骨', (x,y)=>y>1260],
  ['FJ1507M','肱骨', x=>x>150],
  ['FJ1431M','腰椎', (x,y)=>y>1037],
  ['FJ1431M','股骨', (x,y,z)=>y<770&&z<85],
  ['FJ1422M','股骨', (x,y,z)=>y<770&&z<85],
  ['FJ1419M','髋骨', (x,y)=>y>865],
  ['FJ1419M','股骨', x=>x>130],
  ['FJ1435M','髋骨', (x,y)=>y>720],
  ['FJ1436M','髋骨', (x,y)=>y>720],
  ['FJ1403M','髋骨', (x,y)=>y>730],
  ['FJ1395M','髋骨', (x,y)=>y>720],
  ['FJ1443M','股骨', (x,y)=>y>500],
  ['FJ1443M','髌骨', (x,y)=>y<412],
  ['FJ1397M','股骨', (x,y)=>y>380],
  ['FJ1479M','尺骨', (x,y)=>y<1070],
  ['FJ1516M','桡骨', (x,y)=>y<958]
]

function pairs(layer,other,src,targets,within) {
  const m=layer.points,b=other.points
  const mp=layer.mesh.geometry.attributes.position.array
  const bp=other.mesh.geometry.attributes.position.array
  const candidates=[]
  for (let i=src.start*3;i<(src.start+src.count)*3;i+=3) {
    const x=m[i],y=m[i+1],z=m[i+2]
    if (!within(Math.abs(x),y,z)) continue
    let best=Infinity,k
    for (const part of targets) {
      for (let j=part.start*3;j<(part.start+part.count)*3;j+=3) {
        const d=(x-b[j])**2+(y-b[j+1])**2+(z-b[j+2])**2
        if (d<best) { best=d; k=j }
      }
    }
    candidates.push({source:Math.sqrt(best),
      posed:()=>1000*Math.hypot(mp[i]-bp[k],mp[i+1]-bp[k+1],mp[i+2]-bp[k+2])})
  }
  return candidates.sort((a,b)=>a.source-b.source)
}

export function hipSocket({bones},side) {
  const find=label=>bones.parts.find(p=>p.label===label&&p.side===side)
  const points=pairs(bones,bones,find('股骨'),[find('髋骨')],(x,y)=>y>786&&x<100)
  return points.filter(p=>p.source<6)
}

export function contactPatches({muscles,bones}) {
  return ['l','r'].flatMap(side=>patches.map(([id,label,within])=>{
    const src=muscles.parts.find(p=>p.side===side&&p.id===id)
    const target=[...src.origin,...src.insertion].map(site=>site.target).filter(p=>!p.soft&&p.label===label)
    assert(target.length&&target.every(p=>!p.side||p.side===side),id+' / '+label)
    const candidates=pairs(muscles,bones,src,target,within)
    const closest=candidates[0].source
    assert(closest<8,id+' / '+label)
    // Sample at least five distinct landmarks, even on a sparse tendon.
    const set=candidates.filter((p,i)=>i<5 || p.source<closest+2)
    return {
      id,structure:src.title,label,side,count:set.length,
      source:set.reduce((s,p)=>s+p.source,0)/set.length,
      posed:()=>set.reduce((s,p)=>s+p.posed(),0)/set.length
    }
  }))
}
