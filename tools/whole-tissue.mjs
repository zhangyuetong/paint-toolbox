import assert from 'node:assert/strict'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newShape} from '../src/figure/shape.mjs'
import {newState} from '../src/figure/state.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {studies} from '../src/figure/poses.mjs'
import {quality} from './mesh-quality.mjs'
import {Enclosure} from './enclosure.mjs'

// Audit every part against every other part, including undeclared pairs,
// opposite limbs and midline bones. Each vertex / obstacle counts once.
const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:true})
const {bones,muscles}=atlas
const {parts,faces,fixed,raw}=muscles.tissue
const v=muscles.mesh.geometry.attributes.position.array
const state=newState()
Object.assign(state.settings,{ground:false,coupling:false,shoulders:true})
state.look.layer='muscle'
const depth=.002

function bounds(p,points) {
  const box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]
  for (let i=3*p.start;i<3*(p.start+p.count);i+=3) for (let t=0;t<3;t++) {
    box[t]=Math.min(box[t],points[i+t])
    box[t+3]=Math.max(box[t+3],points[i+t])
  }
  return box
}

// Group split heads by the same side and title shown in the inspector.
// This makes it possible to locate a regression behind a whole-body total.
function largest(counts) {
  return [...counts].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([name,n])=>name+' '+n)
}

function penetrate(obstacles,geometry) {
  const points=geometry.attributes.position.array,index=geometry.index.array
  const boxes=parts.map(p=>bounds(p,v))
  const pairs=new Map()
  let mobile=0,pinned=0
  for (const p of obstacles) {
    const a=bounds(p,points)
    let shell
    for (const q of parts) {
      if (p===q) continue
      const b=boxes[q.slot]
      if ([0,1,2].some(t=>b[t]+depth>a[t+3] || b[t+3]-depth<a[t])) continue
      for (let k=q.start;k<q.start+q.count;k++) {
        const x=v[3*k],y=v[3*k+1],z=v[3*k+2]
        if (x<a[0]+depth || y<a[1]+depth || z<a[2]+depth ||
            x>a[3]-depth || y>a[4]-depth || z>a[5]-depth) continue
        shell??=new Enclosure({attributes:geometry.attributes,index:{array:index.subarray(p.faceStart*3,p.faceEnd*3)}})
        if (!shell.contains(x,y,z) || shell.surfaceDistance(x,y,z)<=depth) continue
        if (fixed[k]) {pinned++;continue}
        mobile++
        const key=q.title+' → '+p.title
        pairs.set(key,(pairs.get(key)??0)+1)
      }
    }
  }
  return {mobile,pinned,topMobile:largest(pairs)}
}

const raised=restPose()
raised.angles.upperarm_l[1]=150
for (const [shape,name,pose] of [['均衡','静息',restPose()],['健美','外展150',raised],
  ['均衡','深蹲',studies.find(s=>s.title==='深蹲').make()]]) {
  state.pose=pose
  state.shape=newShape(shape)
  state.settings.flex=name==='静息'?0:85
  model.update(state)
  atlas.update(model,state)
  const folds=new Map()
  let crossed=0
  for (const p of parts) {
    const n=quality([p],faces,raw,v).crossed
    crossed+=n
    folds.set(p.title,(folds.get(p.title)??0)+n)
    for (let k=p.start;k<p.start+p.count;k++) if (fixed[k]) {
      for (let i=k*3;i<k*3+3;i++) assert.equal(v[i],raw[i],p.title+' moved pin')
    }
  }
  console.log(shape,name,{crossed,topSelf:largest(folds),bone:penetrate(bones.parts,bones.mesh.geometry),
    muscle:penetrate(parts,muscles.mesh.geometry)})
}
atlas.dispose()
model.dispose()
