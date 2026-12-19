// Compare actual model geometry with held-out measurements, averaged in
// equal-width stature bands. Each band has the same weight in the summary.
import {writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Measurements,survey,profiles,crossChecks} from '../src/figure/measure.mjs'
import {statureRanges,statureShape} from '../src/figure/stature.mjs'
import {newShape,surveyPresets} from '../src/figure/shape.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {cohort} from './ansur.mjs'
import {chestSpan} from './torso-landmarks.mjs'

const tape=new Measurements(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state={settings:{flex:0,ground:false,shoulders:true,limits:true},look:{layer:'bone'}}
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
const rows=[]
const individuals=[]
const paired=[]
const headings=['分组','身高下界cm','身高上界cm','人数','平均身高cm','测量项','实测均值cm','等比缩放cm','按身高估算cm']
const surface=Object.keys(survey).filter(k=>k!=='stature')
const sections=Object.keys(profiles)
const checks=[...sections,...Object.keys(crossChecks)]
for (const [i,name] of Object.keys(surveyPresets).entries()) {
  const {train,test}=await cohort(i)
  const [lo,hi]=statureRanges[i]
  const eligible=test.filter(r=>r.stature>=lo && r.stature<=hi)
  const measured=new Map()
  // Cache repeated millimetre heights. Never export a subject identifier or
  // individual measurements. The preset baseline uses published medians.
  for (const {stature:height} of eligible) {
    if (measured.has(height)) continue
    const scaled=tape.measure({...newShape(name),height})
    const fitted=tape.measure(statureShape(i,height))
    measured.set(height,{scaled,fitted})
  }
  const known=[]
  for (const r of eligible) {
    const shape=statureShape(i,r.stature,r.kg)
    if (shape) known.push({actual:r,byHeight:measured.get(r.stature).fitted,byMass:tape.measure(shape)})
  }
  function compare(key,people,methods) {
    const stats=[name,key,people.length]
    for (const predict of methods) {
      const errors=people.map(r=>Math.abs(predict(r)[key]/r.actual[key]-1)*100).sort((a,b)=>a-b)
      stats.push(mean(errors),errors[Math.ceil(errors.length*.9)-1],errors.filter(e=>e>10).length)
    }
    return stats
  }
  const all=eligible.map(actual=>({actual,...measured.get(actual.stature)}))
  for (const key of [...surface,...checks]) {
    individuals.push(compare(key,all,[r=>r.scaled,r=>r.fitted]))
    paired.push(compare(key,known,[r=>r.byHeight,r=>r.byMass]))
  }
  for (let j=0;j<4;j++) {
    const start=lo+(hi-lo)*j/4, end=lo+(hi-lo)*(j+1)/4
    const people=eligible.filter(r=>r.stature>=start && (j===3?r.stature<=end:r.stature<end))
    const actual=k=>mean(people.map(r=>r[k]))
    const height=actual('stature')
    // Compare with resizing the original preset to the same input height.
    const scaled=tape.measure({...newShape(name),height})
    const shape=statureShape(i,height)
    const fitted=tape.measure(shape)
    const neutral={...state,shape,pose:restPose()}
    tape.model.update(neutral)
    atlas.update(tape.model,neutral)
    fitted.thorax=chestSpan(atlas)
    for (const key of ['stature',...surface,...checks,'thorax']) {
      rows.push([name,start,end,people.length,height,key,actual(key),scaled[key]??'',fitted[key]])
    }
  }
  console.log(name,'training',train.length,'held out',test.length,'in range',eligible.length,'height + mass',known.length)
}
for (const keys of [surface,sections,Object.keys(crossChecks),['thorax'],['stature']]) {
  for (const method of [7,8]) {
    const group=rows.filter(row=>keys.includes(row[5]) && row[method]!=='')
    if (!group.length) continue
    const error=group.map(r=>Math.abs(r[method]/r[6]-1)*100)
    const worst=group[error.indexOf(Math.max(...error))]
    console.log(keys[0],headings[method],group.length,'mean abs %',mean(error).toFixed(2),
      'peak %',Math.max(...error).toFixed(2),...worst.slice(0,3),worst[5])
  }
}
async function save(file,table) {
  const csv=table.map(row=>row.map(x=>typeof x==='number'?+x.toFixed(3):x).join(','))
  await writeFile('docs/'+file+'.csv','\uFEFF'+csv.join('\n')+'\n')
}
await save('figure-stature',[headings,...rows])
await save('figure-stature-errors',[['分组','测量项','人数','等比平均绝对相对偏差%','等比P90%',
  '等比超10%人数','估算平均绝对相对偏差%','估算P90%','估算超10%人数'],...individuals])
await save('figure-mass-errors',[['分组','测量项','人数','仅身高平均绝对相对偏差%','仅身高P90%',
  '仅身高超10%人数','加体重平均绝对相对偏差%','加体重P90%','加体重超10%人数'],...paired])
atlas.dispose()
tape.dispose()
