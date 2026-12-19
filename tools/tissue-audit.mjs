// Paired diagnostic on the exact same bindings and poses. No CT data are
// needed at runtime. Use Enclosure's independent ray test, including pinned
// points, instead of counting contacts claimed by the solver.
import assert from 'node:assert/strict'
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
const state=newState()
state.look.layer='muscle'
const layer=atlas.muscles
// Keep the original 98-shell cohort comparable. Shoulder contacts are
// directed (with bones and deep muscles) and evaluated separately.
const {raw}=layer.tissue
const parts=layer.tissue.parts.filter(p=>p.anchors.length)
assert.equal(parts.length,98)
const f=layer.mesh.geometry.index.array, posed=layer.mesh.geometry.attributes.position.array
const groups=[['hip','thighMuscle'],['lowerLeg'],['upperArm','forearm']]
const regions=groups.flatMap(spaces=>['l','r'].map(side=>parts.filter(p=>p.side===side && spaces.includes(p.space))))
assert.equal(regions.flat().length,parts.length)
const volumes=[[],[]],inside=[0,0],outside=[0,0,0],peak=[0,0,0],hip=[0,0,0]
let frames=0,vertices=0,shift=0

function volume(p,v) {
  let sum=0
  for (let i=p.faceStart*3;i<p.faceEnd*3;i+=3) {
    const a=3*f[i],b=3*f[i+1],c=3*f[i+2]
    sum+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])+
      v[a+1]*(v[b+2]*v[c]-v[b]*v[c+2])+v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
  }
  return sum
}

function penetrations(region,v) {
  let total=0
  for (const p of region) {
    const shell=new Enclosure({attributes:{position:{array:v}},index:{array:f.subarray(3*p.faceStart,3*p.faceEnd)}})
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
    for (let i=p.start*3;i<(p.start+p.count)*3;i+=3) {
      x0=Math.min(x0,v[i]); x1=Math.max(x1,v[i])
      y0=Math.min(y0,v[i+1]); y1=Math.max(y1,v[i+1])
      z0=Math.min(z0,v[i+2]); z1=Math.max(z1,v[i+2])
    }
    for (const q of region) if (p!==q) {
      for (let i=q.start*3;i<(q.start+q.count)*3;i+=3) {
        const x=v[i],y=v[i+1],z=v[i+2]
        if (x<x0||x>x1||y<y0||y>y1||z<z0||z>z1) continue
        if (shell.contains(x,y,z)) total++
      }
    }
  }
  return total
}

function exposed(skin,v,index) {
  for (const p of parts) for (let i=p.start*3;i<(p.start+p.count)*3;i+=3) {
    const d=1000*skin.outside(v[i],v[i+1],v[i+2])
    if (d>0) {
      outside[index]++
      peak[index]=Math.max(peak[index],d)
      if (p.label==='臀大肌') hip[index]=Math.max(hip[index],d)
    }
  }
}

const poses=process.argv[2]?.split(',').map(i=>studies[Number(i)])??studies
for (const name of process.argv[3]?.split(',')??Object.keys({...surveyPresets,...bodyPresets})) {
  state.shape=newShape(name)
  state.pose=restPose()
  model.update(state)
  atlas.update(model,state)
  const rest=[raw,posed].map(v=>parts.map(p=>volume(p,v)))
  for (const study of poses) {
    state.pose=study.make()
    model.update(state)
    if (study.plant) plantFeet(model,state)
    atlas.update(model,state)
    const skin=new Enclosure(model.geometry)
    for (const [j,v] of [raw,posed].entries()) {
      parts.forEach((p,k)=>{
        const ratio=volume(p,v)/rest[j][k]
        assert(Number.isFinite(ratio) && ratio>0,name+' '+study.title+' '+p.title)
        volumes[j].push(Math.abs(ratio-1)*100)
      })
      for (const region of regions) inside[j]+=penetrations(region,v)
      exposed(skin,v,j)
    }
    layer.tissue.couple(model,posed,state.settings.flex/100)
    exposed(new Enclosure(model.geometry),posed,2)
    for (const x of layer.tissue.surface.offset) shift=Math.max(shift,Math.abs(x)*1000)
    vertices+=parts.reduce((n,p)=>n+p.count,0)
    frames++
  }
  console.log(name,frames,'frames, interpenetrations',inside,'exposed',outside,'peak',peak,'maximus',hip)
}
for (const v of volumes) {
  v.sort((a,b)=>a-b)
  console.log(v.length,'side/part samples, absolute volume change % (median, P90, P99, max)',
    [.5,.9,.99,1].map(t=>v[Math.ceil(t*v.length)-1].toFixed(3)))
}
console.log(vertices,'vertices, max surface shift (mm)',shift)
if (!process.argv[2] && !process.argv[3]) {
  assert(inside[1]<.65*inside[0])
  assert(volumes[1][Math.floor(.9*volumes[1].length)]<1)
  assert(outside[2]<outside[1] && outside[1]<outside[0])
  assert(shift>0 && shift<=5)
  assert(hip[2]<hip[0])
  assert(peak[2]<peak[0])
}
model.dispose()
atlas.dispose()
