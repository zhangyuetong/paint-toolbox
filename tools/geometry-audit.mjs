import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {cases,probes} from './response-cases.mjs'
import {quality} from './mesh-quality.mjs'
import {studies} from '../src/figure/poses.mjs'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {newState} from '../src/figure/state.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {newShape} from '../src/figure/shape.mjs'
import {Enclosure} from './enclosure.mjs'
import {Vector3} from 'three'
const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const {bones,muscles}=atlas,{free,fixed,parts,faces}=muscles.tissue
const v=muscles.mesh.geometry.attributes.position.array
const state=newState()
state.look.layer='muscle';state.shape=newShape('均衡')
Object.assign(state.settings,{ground:false,handles:false,coupling:false,flex:85})
function shell(p,v,layer=muscles){
  const f=layer.mesh.geometry.index.array.subarray(3*p.faceStart,3*p.faceEnd)
  return new Enclosure({attributes:{position:{array:v}},index:{array:f}})
}

const root=new URL('../dist/geometry-review/',import.meta.url)
await mkdir(root,{recursive:true})
const metrics=['体型,动作,肌肉,有效边,偏离35%,极端边,新增锐折,自交面片对,固定点入骨,可动点入骨,过渡区入骨,肌腹入骨,固定点入邻肌,可动点入邻肌,可动点入骨超2mm,可动点入邻肌超2mm,腱膜随动点入骨']
const sweep=['体型,外展角度,转身90度P95mm,转身最大mm,微动P95mm,微动最大mm,微动超5mm顶点']
const regions=['体型,动作,肌肉,微调关节,转身90度P95mm,转身最大mm,微动P95mm,微动最大mm,微动超5mm顶点']
const cap=parts.filter(p=>p.side==='l'&&p.space==='deltoid')
const neck=parts.filter(p=>p.label==='胸锁乳突肌')
const neckMetrics=['体型,前屈,旋转,侧倾,双侧顶点数,穿出体表,其中固定点,最深穿出mm,自交面片对,极端边']
function frame(pose) {
  state.pose=pose
  model.update(state)
  atlas.update(model,state)
  const pelvis=model.rig.byName.pelvis
  return {q:pelvis.q.clone(),o:pelvis.pos.clone(),v:v.slice()}
}
function lift(angle,yaw=0) {
  const pose=restPose()
  pose.angles.pelvis[1]=yaw
  pose.angles.upperarm_l[1]=angle
  return frame(pose)
}

// Check both sides against the uncoupled skin. Count distortion as well
// as exposure so a stronger boundary cannot hide a folded sheet.
function inspectNeck(name) {
  const pose=restPose()
  let neutral
  for (const angles of [[0,0,0],[32,-29,0],[0,52,0],[44,0,0],[-42,0,0],[0,0,34]]) {
    pose.angles.neck_01=angles
    const {v}=frame(pose)
    neutral??=v
    const skin=new Enclosure(model.geometry)
    const {crossed,severe}=quality(neck,faces,neutral,v)
    let total=0,out=0,pinned=0,peak=0
    for (const p of neck) for (let k=p.start;k<p.start+p.count;k++) {
      total++
      const d=skin.outside(v[3*k],v[3*k+1],v[3*k+2])
      if (d>0) {out++;pinned+=fixed[k];peak=Math.max(peak,d*1000)}
    }
    neckMetrics.push([name,...angles,total,out,pinned,peak.toFixed(5),crossed,severe].join(','))
  }
}

function displacement(a,b,group=cap) {
  const q=a.q.clone().multiply(b.q.clone().invert())
  const x=new Vector3(),y=new Vector3(),delta=[]
  for (const p of group) for (let i=3*p.start;i<3*(p.start+p.count);i+=3) {
    x.fromArray(b.v,i).sub(b.o).applyQuaternion(q).add(a.o)
    delta.push(1000*x.distanceTo(y.fromArray(a.v,i)))
  }
  delta.sort((a,b)=>a-b)
  return [delta[Math.ceil(.95*delta.length)-1],delta.at(-1),delta.filter(x=>x>5).length]
}

// Use identical comparison cohorts in both builds. Do not use the
// solver's collision list to decide which overlaps get counted.
function inspect(name,move,label,group,rest) {
  const {edges,strained,severe,creases,crossed}=quality(group,faces,rest,v)
  const counts=[0,0,0,0,0,0,0,0,0]
  const spaces=new Set(group.map(p=>p.space))
  const support=new Set(group.flatMap(p=>[...p.origin,...p.insertion].filter(a=>!a.target.soft).map(a=>a.target)))
  const adjacent=new Set(spaces)
  for (const p of group) {
    for (const bone of p.material.bones??[]) for (const q of bones.parts) {
      if (q.label===bone && (!q.side || q.side===p.side)) support.add(q)
    }
    for (const space of p.material.against??[]) adjacent.add(space)
  }
  const soft=parts.filter(q=>q.side==='l'&&adjacent.has(q.space))
  for (const q of [...support,...soft]) {
    const obstacle=q.soft?shell(q,v):shell(q,bones.mesh.geometry.attributes.position.array,bones)
    for (const p of group) if (p!==q) {
      for (let k=p.start;k<p.start+p.count;k++) {
        const j=3*k
        if (!obstacle.contains(v[j],v[j+1],v[j+2])) continue
        counts[(q.soft?4:0)+(fixed[k]?0:1)]++
        if (fixed[k]) continue
        if (!q.soft) counts[free[k]===0?8:free[k]<1?2:3]++
        if (obstacle.surfaceDistance(v[j],v[j+1],v[j+2])>.002) counts[q.soft?7:6]++
      }
    }
  }
  const row=[name,move,label,edges,strained,severe,creases,crossed,...counts]
  metrics.push(row.join(','))
  console.log(metrics.at(-1))
}
const names=process.argv.slice(2)
for (const name of names.length?names:['均衡','健美','丰润']) {
  state.shape=newShape(name)
  state.settings.flex=0
  const rest=frame(restPose()).v
  state.settings.flex=85
  inspectNeck(name)
  for (const angle of name==='均衡'?[10,45,90,120,150,175]:[90,150]) {
    const a=lift(angle)
    inspect(name,'外展'+angle,'三角肌',cap,rest)
    const yaw=displacement(a,lift(angle,90))
    const step=displacement(a,lift(angle+.1))
    const row=[name,angle,...[...yaw.slice(0,2),...step.slice(0,2)].map(x=>x.toFixed(5)),step[2]]
    sweep.push(row.join(','))
    console.log('motion',sweep.at(-1))
  }
  for (const [move,label,angles] of cases) {
    const pose=studies[1].make()
    Object.assign(pose.angles,structuredClone(angles))
    const group=muscles.groups.get('左'+label)
    const a=frame(pose)
    inspect(name,move,label,group,rest)
    if (name==='均衡') {
      const [id,k]=probes[move],turn=structuredClone(pose),step=structuredClone(pose)
      turn.angles.pelvis[1]=90
      step.angles[id][k]+=.1
      const rotated=displacement(a,frame(turn),group)
      const moved=displacement(a,frame(step),group)
      const values=[...rotated.slice(0,2),...moved.slice(0,2)].map(x=>x.toFixed(5))
      regions.push([name,move,label,id+'['+k+']',...values,moved[2]].join(','))
    }
  }
}
for (const [key,table] of Object.entries({geometry:metrics,continuity:sweep,'body-motion':regions,neck:neckMetrics})) {
  if (table.length===1) continue
  await writeFile(new URL(key+'.csv',root),'\uFEFF'+table.join('\r\n')+'\r\n')
}
atlas.dispose()
model.dispose()
for (const row of [...sweep.slice(1),...regions.slice(1)]) {
  const r=row.split(',').slice(-5).map(Number)
  assert(r.every(Number.isFinite),row)
  // Engineering regression limits in mm for this pose set, not
  // tolerances for anatomical accuracy relative to a subject.
  assert(r[0]<.1 && r[1]<.5 && r[2]<1 && r[3]<5 && r[4]===0,row)
}
