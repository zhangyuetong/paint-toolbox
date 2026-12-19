// Compare the active and unexcited contractile field in the very same
// pose. Keep the skin, attachment mapping, passive geometry and all other
// motors fixed. Compare actual vertices, not the driver's numerical gain.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {newState,validate} from '../src/figure/state.mjs'
import {newShape} from '../src/figure/shape.mjs'
import {studies} from '../src/figure/poses.mjs'
import {equilibrium,muscleStretch,unitFor} from '../src/figure/muscle-unit.mjs'
import {cases} from './response-cases.mjs'
import {lowerSheet} from './wall-probe.mjs'
import {bundles} from '../src/figure/muscle-anatomy.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:true})
const {mesh,tissue,groups}=atlas.muscles
const v=mesh.geometry.attributes.position.array
const folder=new URL(process.argv.includes('--geometry')
  ? '../dist/geometry-review/measures/' : '../dist/muscle-response/',import.meta.url)
await mkdir(folder,{recursive:true})
const table=['部位,体型,动作,分件数,主动张力峰值,被动张力峰值,位移中位数mm,位移P95mm,最大位移mm']
const names=process.argv.slice(2).filter(name=>name!=='--geometry')
for (const name of names.length?names:['均衡','健美','丰润']) {
  const state=newState()
  state.shape=newShape(name)
  Object.assign(state.settings,{ground:false,handles:false,coupling:false,flex:85})
  for (const [movement,label,angles,azimuth,span,section='all'] of cases) {
    state.pose=studies[1].make()
    Object.assign(state.pose.angles,structuredClone(angles))
    Object.assign(state.look,{layer:'muscle',grid:false,shadow:false,background:'#d4dcdc',highlight:true,section})
    model.update(state)
    atlas.update(model,state)
    if (section==='rectus') {
      const stats=lowerSheet(model,atlas)
      console.log(name,'lower sheath',stats)
      // A disappearing sheet must not pass simply because no ray crosses it.
      if (['均衡','健美','丰润'].includes(name)) {
        assert(stats.count>200 && stats.missing===0,name+' sheath coverage')
        assert(stats.crossed<=2 && stats.max<(name==='丰润'?1.5:1),name+' sheath crossings')
      }
    }
    const title='左'+label,group=groups.get(title)
    const units={...model.units,l:{...model.units.l}}
    const active=atlas.activeParts(group[0])
    const drives=active.map(p=>unitFor(model.units,p))
    for (const p of active) {
      const {excursion,slack,path}=units.l[p.id]
      units.l[p.id]={...equilibrium(excursion,0,slack),path,stretch:muscleStretch(0)}
    }
    const passive=tissue.raw.slice()
    tissue.solve(passive,model.geometry,units)
    const delta=[],center=[0,0,0]
    for (const p of group) for (let k=p.start;k<p.start+p.count;k++) {
      const i=3*k
      const mm=1000*Math.hypot(v[i]-passive[i],v[i+1]-passive[i+1],v[i+2]-passive[i+2])
      assert(Number.isFinite(mm))
      if (tissue.fixed[k]) assert.equal(mm,0,p.id+' pinned')
      else delta.push(mm)
      for (let j=0;j<3;j++) center[j]+=v[i+j]
    }
    delta.sort((a,b)=>a-b)
    const q=p=>delta[Math.ceil(delta.length*p)-1]
    const peak=key=>Math.max(...drives.map(d=>d[key]))
    const result=[title,name,movement,group.length,...[peak('active'),peak('passive'),q(.5),q(.95),q(1)].map(x=>x.toFixed(4))].join(',')
    console.log(result)
    table.push(result)
    assert(peak('active')>0 && q(.95)>.01,result)
    const n=group.reduce((sum,p)=>sum+p.count,0)
    Object.assign(state.camera,{target:center.map(z=>z/n),ortho:true,azimuth,elevation:2,span})
    validate(state)
    if (name==='均衡') await writeFile(new URL(label+'.json',folder),JSON.stringify(state))
  }
}
assert.equal(tissue.paths.length,2*bundles.length)
assert.equal(new Set(tissue.paths.map(p=>p.part)).size,tissue.paths.length)
console.log('volume and boundary / contractile / contact',tissue.parts.length,tissue.paths.length,
  tissue.contact.moving.length)
// Report effective coverage after atlas binding, including passive meshes.
const coverage=['肌肉,图谱ID,侧别,区域,体积约束,募集组,参考系,体表边界,接触推动,固定顶点数,总顶点数,过渡点数,自由肌腹点数,腱膜随动点数,支撑骨']
const csv=value=>'"'+String(value).replaceAll('"','""')+'"'
for (const p of tissue.parts) {
  const route=p.material.unit?.route
  const frames=route?[route.fixed,route.frame].filter(Boolean).join(' → '):''
  const mobility=tissue.free.subarray(p.start,p.start+p.count)
  const fixed=tissue.fixed.subarray(p.start,p.start+p.count).reduce((n,x)=>n+x,0)
  const following=mobility.reduce((n,x)=>n+(x===0),0)-fixed
  const belly=mobility.reduce((n,x)=>n+(x===1),0)
  const supports=[...new Set([...p.supports].map(q=>q.title))].join('、')
  assert([...p.supports].every(q=>!q.soft && (!q.side || q.side===p.side)),p.title)
  coverage.push([p.title,p.id,p.side,p.space??'','是',p.material.unit?.motor??'仅被动',frames,
    '是',tissue.contact.moving.includes(p)?'是':'否',
    fixed,p.count,p.count-fixed-belly-following,belly,following,supports].map(csv).join(','))
}
await writeFile(new URL('coverage.csv',folder),'\uFEFF'+coverage.join('\r\n')+'\r\n')
await writeFile(new URL('responses.csv',folder),'\uFEFF'+table.join('\r\n')+'\r\n')
atlas.dispose()
model.dispose()
