// Compare the raw attachment mapping with the calibrated solver. This is
// a within-build ablation, not a comparison with an earlier release.
// Count even pinned vertices. Use independent winding tests on posed triangles.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {Enclosure} from './enclosure.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:true})
const {bones,muscles}=atlas, {raw,fixed}=muscles.tissue
const wraps=muscles.tissue.parts.filter(p=>p.space==='deltoid')
const posed=muscles.mesh.geometry.attributes.position.array
const state=newState()
state.look.layer='muscle'
state.settings.coupling=false
const elevations=[10,45,90,120,150,175]
const extra=[...elevations.map(a=>[0,a,0]),[105,40,-40],[65,85,55]]
const cases=[...studies,...extra.map(angles=>({
  title:angles.join('/'),plant:true,make() {
    const pose=studies[1].make()
    for (const side of ['l','r']) {
      pose.angles['upperarm_'+side]=[...angles]
      pose.angles['lowerarm_'+side]=[5,0]
    }
    return pose
  }
}))]
const shapes=Object.keys({...surveyPresets,...bodyPresets}).map(name=>[name,newShape(name)])
for (const [a,b] of [[0,1],[3,5]]) {
  const first=shapes[a][1],last=shapes[b][1]
  shapes.push([shapes[a][0]+' × '+shapes[b][0],
    Object.fromEntries(Object.entries(first).map(([k,v])=>[k,(v+last[k])/2]))])
}

function volume(p,v) {
  const f=muscles.mesh.geometry.index.array
  let sum=0
  for (let i=p.faceStart*3;i<p.faceEnd*3;i+=3) {
    const a=3*f[i],b=3*f[i+1],c=3*f[i+2]
    sum+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])+
      v[a+1]*(v[b+2]*v[c]-v[b]*v[c+2])+v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
  }
  return sum*1e6/6
}

function shell(p,v,layer) {
  const f=layer.mesh.geometry.index.array.subarray(3*p.faceStart,3*p.faceEnd)
  return new Enclosure({attributes:{position:{array:v}},index:{array:f}})
}

const totals=[raw,posed].map(()=>({errors:[],bone:0,deep:0,other:0,out:0,max:0}))
// The same pose sweep exercises the whole body, including every passive
// part. Measure visible geometry independently of the solver derivative.
const all=muscles.tissue.parts
const rows=new Map()
const names=new Set(['三角肌','胸大肌','背阔肌','腹直肌','肱二头肌','臀大肌','股直肌','腓肠肌','旋前圆肌','胸锁乳突肌'])
function record(key,source,solved,tag) {
  if (!rows.has(key)) rows.set(key,{raw:[],posed:[],peak:-1})
  const r=rows.get(key)
  r.raw.push(source)
  r.posed.push(solved)
  if (solved>r.peak) {r.peak=solved;r.worst=tag}
}
let frames=0
for (const [name,shape] of shapes) {
  state.shape=shape
  state.pose=restPose()
  state.settings.flex=0
  model.update(state)
  atlas.update(model,state)
  // The calibrated and uncalibrated bodies have different neutral volumes.
  const targets=[raw,posed].map(v=>wraps.map(p=>volume(p,v)))
  const rest=[raw,posed].map(v=>all.map(p=>volume(p,v)))
  state.settings.flex=85
  for (const study of cases) {
    state.pose=study.make()
    model.update(state)
    if (study.plant) plantFeet(model,state)
    atlas.update(model,state)
    for (const p of all) {
      const before=volume(p,raw)/rest[0][p.slot],after=volume(p,posed)/rest[1][p.slot]
      const tag=[name,study.title,p.title,p.id].join(' ')
      assert(Number.isFinite(before) && Number.isFinite(after) && after>0,tag)
      const args=[100*Math.abs(1-before),100*Math.abs(1-after),tag]
      record('全部',...args)
      record(p.material.unit?'主动':'被动',...args)
      if (names.has(p.label)) record(p.label,...args)
    }
    const skin=new Enclosure(model.geometry)
    const hard=bones.parts.filter(p=>['肱骨','肩胛骨','锁骨'].includes(p.label))
      .map(p=>({p,mesh:shell(p,bones.mesh.geometry.attributes.position.array,bones),kind:'bone'}))
    const sums=[]
    for (const [index,v] of [raw,posed].entries()) {
      const stats=totals[index]
      const soft=muscles.parts.filter(p=>p.tissue==='muscle'&&['deltoid','upperArm','cuff','pec'].includes(p.space))
        .map(p=>({p,mesh:shell(p,v,muscles),kind:p.space==='deltoid'?'other':'deep'}))
      let sum=0
      for (const [j,p] of wraps.entries()) {
        const vol=volume(p,v),ratio=vol/targets[index][j]
        assert(Number.isFinite(ratio) && (!index || ratio>0),name+' '+study.title+' '+p.id)
        stats.errors.push(Math.abs(1-ratio)*100)
        if (p.side==='l') sum+=Math.abs(vol)
        const group=[...hard,...soft].filter(s=>s.p.side===p.side && s.p!==p)
        for (let i=p.start*3;i<3*(p.start+p.count);i+=3) {
          const x=v[i],y=v[i+1],z=v[i+2]
          if (fixed[i/3]) assert(x===raw[i]&&y===raw[i+1]&&z===raw[i+2])
          for (const {kind,mesh} of group) if (mesh.contains(x,y,z)) stats[kind]++
          const dist=1000*skin.outside(x,y,z)
          if (dist>0) stats.out++
          if (dist>stats.max) {stats.max=dist; stats.worst=name+' '+study.title+' '+p.id}
        }
      }
      sums.push(sum.toFixed(2))
    }
    if (name==='均衡' && study.title.startsWith('0/')) console.log(study.title,'left cm³',sums)
    frames++
  }
  console.log(name,frames,totals.map(s=>[s.bone,s.deep,s.other,s.out,s.max.toFixed(2)]))
}
for (const {errors,...s} of totals) {
  errors.sort((a,b)=>a-b)
  console.log(errors.length,'volume change % (median, P90, P99, max)',
    [.5,.9,.99,1].map(t=>errors[Math.ceil(t*errors.length)-1].toFixed(4)),s)
}
const [before,after]=totals
const table=['部位,样本数,映射P95%,求解P95%,求解最大%,最大值所在动作']
const p95=a=>a.sort((x,y)=>x-y)[Math.ceil(.95*a.length)-1]
for (const [key,r] of rows) {
  table.push([key,r.posed.length,p95(r.raw).toFixed(4),p95(r.posed).toFixed(4),r.peak.toFixed(4),r.worst].join(','))
}
console.log(table.join('\n'))
const url=new URL('../dist/muscle-poses.csv',import.meta.url)
await mkdir(new URL('.',url),{recursive:true})
await writeFile(url,'\uFEFF'+table.join('\r\n')+'\r\n')
assert(rows.get('全部').posed.length===frames*all.length)
assert(p95(rows.get('全部').posed)<1)
assert(after.errors.at(-1)<1)
assert(after.bone<before.bone)
assert(after.deep<before.deep)
assert(after.out<=before.out)
atlas.dispose()
model.dispose()
