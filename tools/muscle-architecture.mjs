// Right-side calibration check against published group means.
// Reference mean and SD, cm³. Derived from Charles, Suntaxi & Anderst
// (2019), Table 3, https://doi.org/10.1371/journal.pone.0223531.t003
// CC BY 4.0. Names translated and matched to the mirrored atlas IDs.
import assert from 'node:assert/strict'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {contract} from '../src/figure/mechanics.mjs'
import {muscleStretch} from '../src/figure/muscle-unit.mjs'

const observations=[
  [1403,'大收肌',567,186],[1402,'长收肌',159,56],[1401,'短收肌',93,21],
  [1421,'股薄肌',91,32],[1435,'半膜肌',244,57],[1436,'半腱肌',186,55],
  [1395,'股二头肌长头',194,55],[1444,'股二头肌短头',92,22],[1430,'腘肌',15,5],
  [1434,'缝匠肌',143,38],[1433,'股直肌',249,65],[1442,'股外侧肌',606,151],
  [1443,'股内侧肌',415,115],[1441,'股中间肌',521,124],[1439,'胫骨前肌',129,22],
  [1406,'趾长伸肌',76,17],[1408,'拇长伸肌',21,7],
  [1397,'腓肠肌内侧头',230,48],[1394,'腓肠肌外侧头',128,35],[1437,'比目鱼肌',461,108]
]

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state=newState()
state.pose=restPose()
state.settings.flex=0
state.settings.ground=false
state.settings.coupling=false
state.look.layer='muscle'
const {mesh,parts,tissue}=atlas.muscles
const v=mesh.geometry.attributes.position.array,f=tissue.faces
const list=observations.map(([id,label,mean,sd])=>{
  const p=parts.find(p=>p.side==='r' && p.id==='FJ'+id+'M')
  assert(p,label)
  // Check directed edge pairing before integrating a closed surface.
  const balance=new Map()
  for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
    for (let j=0;j<3;j++) {
      const a=f[i+j], b=f[i+(j+1)%3]
      const key=Math.min(a,b)*v.length+Math.max(a,b)
      balance.set(key,(balance.get(key)||0)+Math.sign(a-b))
    }
  }
  assert(Array.from(balance.values()).every(x=>x===0),p.title+' open mesh')
  return {label,p,mean,sd,volumes:[]}
})

function cm3(p) {
  let sum=0
  for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
    const a=3*f[i],b=3*f[i+1],c=3*f[i+2]
    sum+=(v[a]+v[b]+v[c])*((v[b+1]-v[a+1])*(v[c+2]-v[a+2])-
      (v[b+2]-v[a+2])*(v[c+1]-v[a+1]))
  }
  return Math.abs(sum)*1e6/6
}

// Exercise the very same skin path under different directional constraints.
// A controlled input, never inferred from a recorded EMG or stored in scenes.
function checkDirections() {
  const a=model.base.slice(),b=a.slice()
  for (const [group,fields] of Object.entries(Object.groupBy(model.fields,x=>x.muscle))) {
    assert.equal(fields.length,2)
    const drive=(shortening,share)=>Object.fromEntries(fields.map(({side,drivers})=>
      [side,Object.fromEntries(drivers.map(id=>[id,{stretch:muscleStretch(shortening,share)}]))]))
    contract(model.base,a,fields,drive(.15,0))
    contract(model.base,b,fields,drive(.15,1))
    assert(a.every(Number.isFinite) && b.every(Number.isFinite))
    assert(a.some((x,i)=>Math.abs(x-b[i])>1e-5),group)
    contract(model.base,b,fields,drive(0))
    assert.deepEqual(b,model.base)
  }
}

const names=Object.keys({...bodyPresets,...surveyPresets})
for (const name of names) {
  state.shape=newShape(name)
  model.update(state)
  atlas.update(model,state)
  checkDirections()
  for (const row of list) {
    const volume=cm3(row.p)
    assert(Number.isFinite(volume) && volume>0)
    row.volumes.push(volume)
  }
}
const columns=['右侧肌肉','BodyParts3D','MRI均值cm³','MRI标准差cm³',...names.map(s=>s+'cm³')]
const rows=[columns.join(',')]
for (const {label,p,mean,sd,volumes} of list) {
  rows.push([label,p.id,mean,sd,...volumes.map(v=>v.toFixed(2))].join(','))
}
const file=new URL('../dist/muscle-architecture.csv',import.meta.url)
await mkdir(new URL('.',file),{recursive:true})
await writeFile(file,'\uFEFF'+rows.join('\r\n')+'\r\n')
// Embed only the measured aggregates and the same small material law used
// in the viewer. The standalone lab works under file:// without any scans.
const page=await readFile(new URL('./muscle-study.html',import.meta.url),'utf8')
const emg=JSON.parse(await readFile(new URL('../docs/figure-shoulder-emg.json',import.meta.url),'utf8'))
const values=list.map(({label,mean,sd,volumes})=>[label,mean,sd,...volumes.map(v=>+v.toFixed(2))])
await writeFile(new URL('muscle-study.html',file),page
  .replace('/*material*/',muscleStretch.toString())
  .replace('/*data*/',JSON.stringify({values,emg,names})))
console.log(names.length,'shapes ×',model.fields.length/2,'fields, direction and zero activation OK')
console.log(rows.join('\n'))
model.dispose()
atlas.dispose()
