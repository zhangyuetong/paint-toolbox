// Run on the shipped model without any individual survey records. The
// distance limit is a rendering regression check, not a clinical tolerance.
import assert from 'node:assert/strict'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {newState} from '../src/figure/state.mjs'
import {massRange,statureShape} from '../src/figure/stature.mjs'
import {fits} from '../src/figure/stature-fit.mjs'
import {Enclosure} from './enclosure.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state=newState()
Object.assign(state.settings,{ground:true,flex:85})
state.look.layer='muscle'
const parts=['胸骨','左肋骨','左肋弓软骨','右肋骨','右肋弓软骨']
const limit=8
const midpoints=xs=>xs.slice(1).map((x,i)=>(x+xs[i])/2)

// The two maximus meshes are closed. Measure each side separately so
// stretching one muscle cannot cancel compression of the other.
const glutes=atlas.muscles.parts.filter(p=>p.label==='臀大肌')
assert.equal(glutes.length,2)
const geometry=atlas.muscles.mesh.geometry
const v=geometry.attributes.position.array,f=geometry.index.array
function volume(part) {
  let sum=0
  for (let i=3*part.faceStart;i<3*part.faceEnd;i+=3) {
    const a=3*f[i],b=3*f[i+1],c=3*f[i+2]
    sum+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])+
      v[a+1]*(v[b+2]*v[c]-v[b]*v[c+2])+v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
  }
  assert(Number.isFinite(sum) && sum!==0)
  return Math.abs(sum)/6
}
const changes=[]
let exposed=0,maximum=0,where=''

// Check both the fitted controls and the centre of each interpolation cell.
function check(label,samples) {
  let peak=0,worst='',total=0,over=0
  for (const [group,rows] of fits.entries()) {
    for (const height of samples(rows.map(r=>r.height))) {
      for (const kg of samples(massRange(group,height))) {
        state.shape=statureShape(group,height,kg)
        state.pose=restPose()
        model.update(state)
        atlas.update(model,state)
        const initial=glutes.map(volume)
        for (const study of studies) {
          state.pose=study.make()
          model.update(state)
          if (study.plant) plantFeet(model,state)
          atlas.update(model,state)
          const skin=new Enclosure(model.geometry)
          for (const [side,part] of glutes.entries()) {
            const change=100*Math.abs(volume(part)/initial[side]-1)
            changes.push(change)
            if (change>maximum) {
              maximum=change
              where=[group?'男组':'女组',height+' cm',kg.toFixed(1)+' kg',study.title,part.title].join(' ')
            }
            for (let k=3*part.start;k<3*(part.start+part.count);k+=3) {
              exposed=Math.max(exposed,1000*skin.outside(v[k],v[k+1],v[k+2]))
            }
          }
          let outside=0
          for (const part of parts) {
            const v=atlas.positions(part)
            assert(v.length>0,part)
            for (let k=0;k<v.length;k+=3) {
              const d=1000*skin.outside(v[k],v[k+1],v[k+2])
              outside=Math.max(outside,d)
              if (d>peak) {
                peak=d
                worst=[group?'男组':'女组',height+' cm',kg.toFixed(1)+' kg',study.title,part].join(' ')
              }
            }
          }
          assert(Number.isFinite(outside))
          total++
          if (outside>limit) over++
        }
      }
    }
  }
  console.log(label,total,'combinations,',over,'over',limit,'mm. Peak',peak.toFixed(2),'mm',worst)
  return over
}
const knots=check('Fit',xs=>xs)
const between=check('Interpolated',midpoints)
changes.sort((a,b)=>a-b)
const quantile=p=>changes[Math.ceil(p*changes.length)-1].toFixed(2)
console.log(changes.length,'gluteus maximus samples. Absolute volume change vs rest (%):',
  'median',quantile(.5),'P90',quantile(.9),'max',quantile(1),where,'peak outside (mm)',exposed.toFixed(2))
atlas.dispose()
model.dispose()
assert.equal(knots+between,0)
assert(maximum<1,'gluteus maximus volume changed by more than 1%')
assert(exposed<2,'gluteus maximus outside skin by 2 mm or more')
