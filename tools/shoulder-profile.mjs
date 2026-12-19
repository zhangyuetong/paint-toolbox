// Approximate the left acromial midpoint ultrasound protocol in
// doi:10.1038/s41598-021-92074-6. Elliptical and folded cross sections
// make an oblique chord unreliable. Use the actual overlying skin normal
// and reject samples without exactly one entrance and one exit.
import assert from 'node:assert/strict'
import {Mesh,MeshBasicMaterial,DoubleSide,Ray,Raycaster,Vector3} from 'three'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {studies} from '../src/figure/poses.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state=newState()
state.look.layer='muscle'
state.settings.coupling=true
const skin=new Mesh(model.geometry,new MeshBasicMaterial({side:DoubleSide}))
const {mesh,tissue}=atlas.muscles
const v=mesh.geometry.attributes.position.array,f=tissue.faces
const ray=new Ray(),caster=new Raycaster()
const hit=new Vector3(),x=new Vector3(),y=new Vector3(),z=new Vector3()

function endpoint(part,filter) {
  const c=new Vector3()
  let count=0
  for (let i=0;i<part.count;i++) if (filter(part.attachment[i])) {
    c.add(x.fromArray(v,(part.start+i)*3))
    count++
  }
  assert(count>0)
  return c.divideScalar(count)
}

function thickness(part,pt,outer) {
  caster.set(pt.clone().addScaledVector(outer,.09),outer.clone().negate())
  const skinHit=caster.intersectObject(skin)[0]
  if (!skinHit) return null
  const n=skinHit.normal.normalize()
  ray.set(skinHit.point.clone().addScaledVector(n,.09),n.negate())
  const hits=[]
  for (let j=3*part.faceStart;j<3*part.faceEnd;j+=3) {
    if (ray.intersectTriangle(x.fromArray(v,f[j]*3),y.fromArray(v,f[j+1]*3),
        z.fromArray(v,f[j+2]*3),false,hit)) hits.push(1000*hit.distanceTo(ray.origin))
  }
  return hits.length===2 ? Math.abs(hits[1]-hits[0]) : null
}

function sample(angle) {
  state.pose=studies[1].make()
  state.pose.angles.upperarm_l=[0,angle,0]
  state.pose.angles.lowerarm_l=[angle===0?90:0,0]
  state.settings.flex=angle===0?0:85
  model.update(state)
  atlas.update(model,state)
  const part=tissue.parts.find(p=>p.side==='l' && p.id==='FJ1467M')
  const low=Math.min(...part.attachment)
  const a=endpoint(part,t=>t<=low+2),b=endpoint(part,t=>t===255)
  const mid=a.clone().lerp(b,.5)
  const axis=b.sub(a).normalize()
  const outer=new Vector3(0,0,1).cross(axis).normalize()
  const side=axis.clone().cross(outer).normalize()
  const values=[]
  for (const u of [-.005,0,.005]) for (const w of [-.005,0,.005]) {
    const mm=thickness(part,mid.clone().addScaledVector(axis,u).addScaledVector(side,w),outer)
    if (mm!==null) values.push(mm)
  }
  values.sort((a,b)=>a-b)
  const n=values.length
  const median=n ? (values[(n-1)>>1]+values[n>>1])/2 : NaN
  return {median,n}
}

for (const name of Object.keys({...bodyPresets,...surveyPresets})) {
  state.shape=newShape(name)
  const rows=[0,90,150].map(sample)
  console.log(name,'left 0/90/150° mm (valid of 9)',rows.map(({median,n})=>median.toFixed(2)+' ('+n+')'))
  assert(rows[0].n>=7 && rows[1].n>=7 && rows[1].median>rows[0].median,name)
  if (name==='均衡') {
    for (const [i,reference] of [14.6,20.6].entries()) {
      assert(Math.abs(rows[i].median-reference)<2)
    }
  }
}
skin.material.dispose()
atlas.dispose()
model.dispose()
