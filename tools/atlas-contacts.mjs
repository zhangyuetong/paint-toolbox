// Report contact drift in millimetres. The rig and contact pairs use the
// same atlas, so success measures consistency and cannot certify anatomy.
import {mkdir,writeFile} from 'node:fs/promises'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {contactPatches} from './contact-patches.mjs'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const state=newState()
state.look.layer='muscle'
const patches=contactPatches(atlas)
const rows=['体型,姿势,肌肉,图谱编号,骨骼或软骨,点对数,参考均距mm,摆姿后均距mm']
for (const p of patches) p.sample=[]
for (const body of Object.keys({...bodyPresets,...surveyPresets})) {
  state.shape=newShape(body)
  for (const study of studies) {
    state.pose=study.make()
    model.update(state)
    if (study.plant) plantFeet(model,state)
    atlas.update(model,state)
    for (const p of patches) {
      const d=p.posed()
      p.sample.push(d)
      rows.push([body,study.title,p.structure,p.id,p.label,p.count,p.source.toFixed(4),d.toFixed(4)].join(','))
    }
  }
}
const file=new URL('../dist/atlas-contacts.csv',import.meta.url)
await mkdir(new URL('.',file),{recursive:true})
await writeFile(file,'\uFEFF'+rows.join('\r\n')+'\r\n')
console.log('N =',patches[0].sample.length,'per side. Mean separation (mm). Source, min, max')
for (const p of patches) {
  console.log(p.structure,p.id,p.label,p.count,'pairs',
    ...[p.source,Math.min(...p.sample),Math.max(...p.sample)].map(d=>d.toFixed(2)))
}
atlas.dispose()
model.dispose()
