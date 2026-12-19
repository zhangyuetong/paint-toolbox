// Read the same packed geometry, bind and pose as the browser. Coordinates
// are converted once to RAS millimetres to compare with the CT masks.
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {mkdir,writeFile} from 'node:fs/promises'

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const baseline=process.argv.includes('--before-tissue')
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:baseline})
const labels={
  '颈椎':'vertebrae_C','胸椎':'vertebrae_T','腰椎':'vertebrae_L','胸骨':'sternum',
  '髋骨':'hip','锁骨':'clavicula','肩胛骨':'scapula','骶骨':'sacrum','肱骨':'humerus',
  '股骨':'femur','臀大肌':'gluteus_maximus','臀中肌':'gluteus_medius','臀小肌':'gluteus_minimus',
  '髂腰肌':'iliopsoas','胸大肌':'pectoralis_major','胸小肌':'pectoralis_minor','腹直肌':'rectus_abdominis',
  '背阔肌':'latissimus_dorsi','前锯肌':'serratus_anterior','斜方肌':'trapezius',
  '腹外斜肌':'external_oblique','腹内斜肌':'internal_oblique','腰方肌':'quadratus_lumborum',
  '竖脊肌群':'erector_spinae','多裂肌':'multifidus','肋骨':'rib'
}
function nameOf(p) {
  const base=labels[p.label]
  if (!base) return
  const side=p.side==='l'?'_left':p.side==='r'?'_right':''
  if (base.startsWith('vertebrae')) return base+p.level
  if (base==='rib') return base+side+'_'+p.level
  return base+side
}

const presets=Object.keys({...surveyPresets,...bodyPresets})
const pose=restPose()
const down=process.argv.includes('--arms-down')
if (baseline && down) throw Error('Compare tissue at the same 7° reference pose')
pose.angles.upperarm_l=pose.angles.upperarm_r=[0,down?0:7,0]
const directory=baseline?'.cache/ct-before-tissue':down?'.cache/ct-arms-down':'.cache/ct-geometry'
await mkdir(directory,{recursive:true})
const selected=baseline?Object.keys(surveyPresets):[...presets,'BP3D']
for (const preset of selected) {
  const state={shape:newShape(preset==='BP3D'?'均衡':preset),pose,settings:{shoulders:true,ground:false,limits:true,flex:0},
    look:{layer:'muscle',solo:''}}
  model.update(state)
  atlas.update(model,state)
  const shapes=[]
  for (const layer of [atlas.bones,atlas.muscles]) {
    const g=layer.mesh.geometry,original=preset==='BP3D'
    const v=original ? layer.points : baseline && layer.soft ? layer.tissue.raw : g.attributes.position.array
    const scale=original ? 1 : 1000
    for (const p of layer.parts) {
      const name=nameOf(p)
      if (!name) continue
      const vertices=[]
      for (let i=p.start*3;i<(p.start+p.count)*3;i+=3) {
        vertices.push(-v[i]*scale,v[i+2]*scale,v[i+1]*scale)
      }
      const indices=Array.from(g.index.array.subarray(p.faceStart*3,p.faceEnd*3),i=>i-p.start)
      shapes.push({name,id:p.id,vertices:vertices.map(x=>Math.round(x*1000)/1000),indices})
    }
  }
  await writeFile(directory+'/'+preset+'.json',JSON.stringify(shapes))
}
atlas.dispose()
model.dispose()
console.log('CT comparison meshes (RAS, mm)',selected.length,directory)
