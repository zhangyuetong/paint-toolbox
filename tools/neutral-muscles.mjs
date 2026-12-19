// Separate the original atlas, body mapping and final geometry. The latter
// is measured from the displayed vertices, never from solver targets.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {newState} from '../src/figure/state.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {volumeRegions} from '../src/figure/muscle-volume.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:true})
const state=newState()
state.settings.flex=0
state.settings.coupling=false
state.settings.ground=false
state.look.layer='muscle'
state.pose=restPose()
const {parts,points,mesh,tissue}=atlas.muscles
const f=tissue.faces
const layers=[points,tissue.raw,mesh.geometry.attributes.position.array]
const groupNames={1467:'deltoid',1478:'biceps brachii',1477:'triceps brachii',1474:'pronator teres'}
// Each face edge needs a reverse edge before signed volume is meaningful.
for (const p of tissue.parts) {
  const edges=new Map()
  for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) for (let j=0;j<3;j++) {
    const a=f[i+j],b=f[i+(j+1)%3]
    const key=Math.min(a,b)*points.length+Math.max(a,b)
    edges.set(key,(edges.get(key)??0)+Math.sign(a-b))
  }
  assert([...edges.values()].every(n=>n===0),p.title+' open mesh')
}
const names=Object.keys({...bodyPresets,...surveyPresets})
const sum=xs=>xs.reduce((s,x)=>s+x,0)
function volume(p,v) {
  let total=0
  for (let i=p.faceStart*3;i<p.faceEnd*3;i+=3) {
    const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3
    total+=(v[a]+v[b]+v[c])*((v[b+1]-v[a+1])*(v[c+2]-v[a+2])-
      (v[b+2]-v[a+2])*(v[c+1]-v[a+1]))
  }
  return Math.abs(total)/6*(v===points ? .001 : 1e6)
}
// Independent published comparison, not used as a solver target.
// Fuchs et al. (2023), Experimental Gerontology 175, 112159, Table 3.
const independent=[
  [[1433,1442,1443,1441],[291,825,565,655]],
  [[1395,1444,1435,1436],[229,109,259,204]],
  [[1421,1403,1402,1401],[105,676,201,132]]
]
const shareError=(xs,ys)=>sum(xs.map((x,i)=>Math.abs(x/sum(xs)-ys[i]/sum(ys))))*50
const errors=new Map()
function record(name,errorsByLayer) {
  if (!errors.has(name)) errors.set(name,[[],[],[]])
  errorsByLayer.forEach((e,i)=>errors.get(name)[i].push(e))
}
const output=['体型,侧别,区域,名称,编号,MRI组均值cm³,图谱cm³,映射cm³,求解cm³']
let peak=0
for (const name of names) {
  state.shape=newShape(name)
  model.update(state)
  atlas.update(model,state)
  for (const side of ['l','r']) {
    const map=new Map(parts.filter(p=>p.side===side).map(p=>[p.id,p]))
    const byId=new Map()
    for (const region of volumeRegions) {
      const values=[[],[],[]],ref=[]
      for (const [ids,mean,base] of region.rows) {
        const group=ids.map(id=>map.get('FJ'+id+'M'))
        const volumes=layers.map((v,k)=>{
          const value=sum(group.map(p=>volume(p,v)))
          assert(value>0 && Number.isFinite(value))
          values[k].push(value)
          return value
        })
        for (const p of group) {
          const i=tissue.parts.indexOf(p)
          peak=Math.max(peak,Math.abs(volume(p,layers[2])/(Math.abs(tissue.targets[i])*1e6/6)-1))
        }
        if (name==='均衡') assert(Math.abs(volumes[1]-base)<.1,group[0].id+' check template')
        byId.set(ids[0],volumes)
        ref.push(mean)
        record('unscaled cm3 relative %',volumes.map(v=>Math.abs(v/mean-1)*100))
        const label=groupNames[ids[0]]??group[0].name.replace(/\bleft /i,'')
        output.push([name,side,region.name,label,ids.join('/'),mean,
          ...volumes.map(n=>n.toFixed(3))].join(','))
      }
      record(region.name,values.map(v=>shareError(v,ref)))
    }
    for (const [ids,means] of independent) {
      const vs=layers.map((_,k)=>ids.map(id=>byId.get(id)[k]))
      record('Fuchs '+ids[0],vs.map(x=>shareError(x,means)))
      if (ids[0]===1433) {
        const shares=vs.map(v=>100*v[0]/sum(v))
        if (side==='r') console.log(name,'RF %',shares.map(x=>x.toFixed(2)))
        assert(Math.abs(shares[2]-13.9)<Math.abs(shares[1]-13.9))
      }
    }
  }
}
console.log('Mean error / source, mapped, solved')
for (const [name,lists] of errors) {
  const values=lists.map(q=>sum(q)/q.length)
  console.log(name,values.map(x=>x.toFixed(3)))
  assert(values[2]<values[1],name)
}
console.log('max volume constraint error %',100*peak)
assert(peak<.01)
const url=new URL('../dist/neutral-muscles.csv',import.meta.url)
await mkdir(new URL('.',url),{recursive:true})
await writeFile(url,'\uFEFF'+output.join('\r\n')+'\r\n')
atlas.dispose()
model.dispose()
