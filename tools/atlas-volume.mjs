// Run from the project root. The optional pose and physique lists allow a
// short diagnostic run, e.g. node tools/atlas-volume.mjs 1,4,17 均衡,健美
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {Enclosure, vertexAreas} from './enclosure.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state=newState()
state.look.layer='muscle'
const selected=process.argv[2] && process.argv[2]!=='all' ? process.argv[2].split(',').map(Number) : studies.map((_,i)=>i)
const bodies=process.argv[3]?.split(',')??Object.keys(bodyPresets)
const rows=[]
const stats=new Map()
for (const body of bodies) {
  assert(Object.hasOwn(bodyPresets,body) || Object.hasOwn(surveyPresets,body))
  state.shape=newShape(body)
  for (const index of selected) {
    const study=studies[index]
    state.pose=study.make()
    model.update(state)
    if (study.plant) plantFeet(model,state)
    atlas.update(model,state)
    const enclosure=new Enclosure(model.geometry)
    for (const layer of [atlas.bones,atlas.muscles]) {
      const geometry=layer.mesh.geometry
      const mesh=geometry.attributes.position.array
      const area=vertexAreas(geometry)
      // The MPFB mouth and orbits are hollow. Keep all the results, but do
      // not pool teeth that belong inside the mouth with an exposed femur.
      const groups={}
      for (const part of layer.parts) {
        const name=(part.space==='skull'?'颅面':'其余')+(layer.soft?'软组织':'骨与软骨')
        const g=groups[name]??={sum:0,out:0,five:0,ten:0,peak:0}
        let sum=0,out=0,five=0,ten=0,peak=0,at=0
        for (let i=part.start;i<part.start+part.count;i++) {
          const j=3*i
          const d=1000*enclosure.outside(mesh[j],mesh[j+1],mesh[j+2])
          sum+=area[i]
          if (!d) continue
          out+=area[i]
          if (d>5) five+=area[i]
          if (d>10) ten+=area[i]
          if (d>peak) {peak=d;at=j}
        }
        const point=peak ? [...layer.points.subarray(at,at+3)] : ['','','']
        rows.push([body,index,study.title,name,part.title,part.id,sum*1e6,out*1e6,five*1e6,ten*1e6,peak,...point])
        g.sum+=sum
        g.out+=out
        g.five+=five
        g.ten+=ten
        if (peak>g.peak) {g.peak=peak;g.part=part.title}
      }
      for (const [name,g] of Object.entries(groups)) {
        assert(g.sum>0 && g.sum>=g.out && g.out>=g.five && g.five>=g.ten)
        if (!stats.has(name)) stats.set(name,[])
        stats.get(name).push({...g,body,pose:study.title})
      }
    }
  }
  console.log(body,selected.length,'poses')
}
const columns='body,index,pose,region,title,source,area_mm2,out_mm2,over5_mm2,over10_mm2,peak_mm,source_x,source_y,source_z'
const file=new URL('../dist/atlas-volume'+(process.argv[2]?'-sample':'')+'.csv',import.meta.url)
await mkdir(new URL('.',file),{recursive:true})
const csv=rows.map(row=>row.map(x=>typeof x==='number'?+x.toFixed(5):x).join(','))
await writeFile(file,'\uFEFF'+[columns,...csv].join('\r\n')+'\r\n')
for (const [name,items] of stats) {
  const percentages=['out','five','ten'].map(k=>
    (items.reduce((v,g)=>v+g[k]/g.sum,0)*100/items.length).toFixed(4))
  const worst=items.reduce((a,b)=>a.peak>b.peak?a:b)
  console.log(name,'mean outside %, >5 mm %, >10 mm %, peak mm',
    ...percentages,worst.peak.toFixed(2),worst.body,worst.pose,worst.part)
}
