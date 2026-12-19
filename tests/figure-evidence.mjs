// Engineering regressions on the shipped assets. The source mesh, not a
// person, is ground truth in the correspondence tests.
import assert from 'node:assert/strict'
import {BoxGeometry,Raycaster,Vector2,Vector3} from 'three'
import {CameraRig} from '../src/figure/camera.mjs'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {instantiate,abdominalWall} from '../src/figure/anatomy.mjs'
import {sourceInfo,sections} from '../src/figure/atlas-guide.mjs'
import {patellarMotion} from '../src/figure/knee.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {bodyPresets,newShape,shapeRanges,surveyPresets} from '../src/figure/shape.mjs'
import {restPose,sides} from '../src/figure/joints.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {newState,validate} from '../src/figure/state.mjs'
import {Measurements,survey,profiles,crossChecks,tape} from '../src/figure/measure.mjs'
import {Enclosure,vertexAreas} from '../tools/enclosure.mjs'
import {contactPatches,hipSocket} from '../tools/contact-patches.mjs'
import {sheath,wallSlip} from '../tools/wall-probe.mjs'
import {chestSpan} from '../tools/torso-landmarks.mjs'
import {massRange,statureRanges,statureShape} from '../src/figure/stature.mjs'

const near=(a,b,e=1e-6)=>assert(Math.abs(a-b)<e,a+' vs '+b)
const point=(p,frame)=>p.clone().applyQuaternion(frame.q).add(frame.shift)
const close=(p,q)=>near(p.distanceTo(q),0)
const data=await unpack(globalThis.paintFigure_body)
const pack=await unpack(globalThis.paintFigure_anatomy)
const model=new FigureModel(data)
const atlas=new Atlas(pack,{captureRaw:true})
const state=newState()
state.look.layer='muscle'
state.settings.ground=false
const update=()=>{
  model.update(state)
  atlas.update(model,state)
  atlas.show(state)
}
update()

assert.equal(pack.parts.length,369)
assert.equal(pack.parts.filter(p=>p.id.startsWith('FJ')).length,337)
assert.equal(new Set(pack.parts.map(p=>p.id)).size,369)
assert.equal(atlas.bones.groups.size,61)
assert.equal(atlas.muscles.groups.size,227)
assert.equal(pack.attachment.length,pack.points.length/3)
assert.equal(pack.attachment.length,pack.baseWeight.length)
assert.equal(pack.attachment.length,pack.collar.length)
assert.equal(pack.attachment.length,pack.sheath.length)
assert.equal(pack.parts.filter(p=>p.anchors).length,51)
assert.equal(pack.parts.filter(p=>p.origin.length||p.insertion.length).length,79)
assert.equal(pack.parts.reduce((s,p)=>s+p.origin.length+p.insertion.length,0),223)
assert.throws(()=>instantiate([{id:'a',paired:true,origin:[{target:'unknown'}],insertion:[]}]),/关联缺失/)
assert.deepEqual(new Set(pack.parts.filter(p=>p.space==='wall').map(p=>p.label)),abdominalWall)
for (const s of sides) {
  const side=s==='l'?'左':'右'
  for (const name of ['腓肠肌','比目鱼肌','胫骨前肌']) {
    assert.equal(atlas.find(side+name).joint,'foot_'+s)
  }
  const adductors=atlas.muscles.groups.get(side+'内收肌群')
  assert.equal(adductors.length,6)
  // Picking a passive triangle and choosing the title in the menu must
  // expose the same contractile heads.
  for (const p of adductors) {
    const {active}=sourceInfo(atlas,atlas.muscles.pick(p.faceStart))
    assert.deepEqual(active.map(q=>q.id),['FJ1401M','FJ1402M','FJ1403M'])
    assert(active.every(q=>q.side===s))
  }
  const [abdominal,clavicular,sternal]=atlas.muscles.groups.get(side+'胸大肌')
  const arm=atlas.find(side+'肱骨')
  assert.equal(abdominal.origin[0].target,atlas.find(side+'腹外斜肌'))
  assert.equal(abdominal.origin[0].landmark,'腱膜')
  assert.equal(clavicular.origin[0].target,atlas.find(side+'锁骨'))
  const sternum=sternal.origin.map(s=>s.target).filter(p=>p.label==='胸骨')
  assert.deepEqual(sternum.map(p=>p.id),['FJ3290','FJ3178'])
  assert(sternum.every(p=>atlas.bones.groups.get('胸骨').includes(p)))
  for (const head of [abdominal,clavicular,sternal]) assert.equal(head.insertion[0].target,arm)
  const minor=atlas.find(side+'胸小肌')
  assert.deepEqual(minor.origin.map(s=>s.target.level),[3,4,5])
  assert.equal(minor.insertion[0].target,atlas.find(side+'肩胛骨'))
  assert.equal(minor.insertion[0].landmark,'喙突')
  const rectus=atlas.find(side+'腹直肌')
  assert.equal(rectus.origin[0].target,atlas.find(side+'髋骨'))
  assert.deepEqual(rectus.insertion.map(s=>s.target.id),['FJ3153','FJ3251','FJ3254','FJ3255'])
  const oblique=atlas.find(side+'腹内斜肌')
  assert.equal(oblique.origin[0].target,oblique.insertion[1].target)
  assert.notEqual(oblique.origin[0].landmark,oblique.insertion[1].landmark)
  const ribs=atlas.bones.groups.get(side+'肋骨')
  assert.deepEqual(ribs.map(p=>p.level),Array.from({length:12},(_,i)=>i+1))
  assert.equal(ribs[9].id,'FJ3225')
  assert.match(ribs[9].name,/tenth rib/i)
  assert.equal(rectus.sheath.some(x=>x>0),false)
  for (const label of ['腹外斜肌','腹内斜肌','腹横肌']) {
    const part=atlas.find(side+label)
    assert(part.insertion.some(s=>s.target===atlas.find('腹白线')))
    assert(part.sheath.includes(0)&&part.sheath.includes(255))
  }
}
for (const layer of [atlas.bones,atlas.muscles]) {
  for (const part of layer.parts) {
    assert.match(part.id,/^(FJ\d+M?|FMA\d+|BP24)$/)
    assert(part.name && part.concept)
    for (const {target} of [...part.origin,...part.insertion]) {
      assert(!target.side||target.side===part.side,part.id+' crosses the midline')
    }
    for (const {bone} of part.anchors) {
      assert(!bone.soft && bone.basis.length===4)
      assert([...part.origin,...part.insertion].some(site=>site.target===bone))
    }
    const {version,group}=sourceInfo(atlas,part)
    assert.equal(version,part.id.startsWith('FJ')?'4.0':'3.0')
    assert(group.every(item=>item.id.startsWith('FJ')===part.id.startsWith('FJ')))
  }
}
for (const [title,ids] of Object.entries({
  '胸大肌':['FJ1446M','FJ1447M','FJ1464M'],'胸小肌':['FJ1456M'],'前锯肌':['FJ1459M'],
  '腹直肌':['FMA13378'],'腹外斜肌':['FJ1452M'],'腹内斜肌':['FMA13893'],
  '腹横肌':['FMA22345'],'背阔肌':['FMA13359'],'肋弓软骨':['BP24']
})) {
  const left=atlas.find('左'+title),right=atlas.find('右'+title)
  assert.deepEqual(sourceInfo(atlas,left).group.map(p=>p.id),ids)
  assert.equal(sourceInfo(atlas,right).side,'由左侧镜像')
  assert.equal(left.from,right.from)
}
const muscle=atlas.muscles,geometry=muscle.mesh.geometry
const baseIndices=geometry.index.array.slice()
const baseNormals=geometry.attributes.normal.array.slice()
for (const [key,def] of Object.entries(sections)) {
  state.look.section=key
  update()
  // Hiding one group must leave the normals and pick IDs of the others intact.
  assert(geometry.attributes.normal.array.every((v,i)=>v===baseNormals[i]),key+' changed shading')
  if (!def.target) continue
  const target=atlas.find('左'+def.target)
  assert(!def.hide.includes(target.label))
  assert.equal(validate(state).look.section,key)
  for (const label of def.hide) for (const side of ['左','右']) {
    const hidden=muscle.groups.get(side+label)
    assert(hidden?.length)
    for (const p of hidden) {
      assert(geometry.index.array.subarray(3*p.faceStart,3*p.faceEnd).every(v=>v===p.start))
    }
  }
  assert.equal(muscle.pick(target.faceStart),target)
  state.look.solo=target.title
  atlas.show(state)
  assert(geometry.index.array.every((v,i)=>v===baseIndices[i]),key+' changed solo indices')
  assert.equal(geometry.drawRange.start,3*target.faceStart)
  state.look.solo=''
}
state.look.section='all'
atlas.show(state)
assert(geometry.index.array.every((v,i)=>v===baseIndices[i]))
const old=structuredClone(state)
delete old.look.section
assert.equal(validate(old).look.section,'all')
for (const key of ['__proto__','toString','missing',42]) {
  assert.throws(()=>validate({...state,look:{...state.look,section:key}}),/无效/)
}
console.log('Source IDs, bilateral groups, disclosure layers and v1 scene compatibility OK')

// Independent frame checks. Verify both sides on every ray without using
// any of the fitted coefficients to compute the expected contact points.
state.pose=restPose()
state.settings.flex=0
for (const v of [0,20,45,90,120,150,175,180,0]) {
  for (const s of sides) state.pose.angles['upperarm_'+s]=[0,v,0]
  model.update(state)
  const {byName}=model.rig
  for (const s of sides) {
    const bone=byName['clavicle_'+s], arm=byName['upperarm_'+s]
    const {ac,sc,head,blade,collar,tip}=bone.shoulder
    close(point(sc,byName[bone.parent]),point(sc,collar))
    close(point(ac,collar),point(ac,blade))
    close(point(head,blade),arm.pos)
    close(tip,arm.pos)
    near(arm.pos.distanceTo(arm.tip),arm.length)
    near(blade.q.length(),1)
    near(collar.q.length(),1)
    if (v===0) near(blade.q.angleTo(byName.spine_03.q),0)
    if (v===150) assert(blade.q.angleTo(byName.spine_03.q)>.5)
  }
  const {upperarm_l:l,upperarm_r:r}=byName
  near(l.pos.x,-r.pos.x,2e-5)
  near(l.pos.y,r.pos.y,2e-5)
  near(l.pos.z,r.pos.z,2e-5)
}
for (const [angle,pitch,sideways] of [[0,0,0],[30,13.6,-1.5],[90,58,.7],[135,86.7,-.1]]) {
  const motion=patellarMotion(angle)
  near(motion.pitch,pitch)
  near(motion.sideways,sideways)
}
assert.deepEqual(patellarMotion(-40),patellarMotion(0))
assert.deepEqual(patellarMotion(180),patellarMotion(150))
state.settings.shoulders=false
update()
const minor=atlas.positions('左胸小肌').slice()
const major=atlas.positions('左胸大肌').slice()
state.pose.angles.upperarm_l=[123,15,20]
update()
assert(minor.every((v,i)=>v===atlas.positions('左胸小肌')[i]))
assert(major.some((v,i)=>Math.abs(v-atlas.positions('左胸大肌')[i])>.05))
state.settings.shoulders=true
update()
assert(minor.some((v,i)=>Math.abs(v-atlas.positions('左胸小肌')[i])>.012))
console.log('Shoulder pivots, mirror symmetry, knee samples and independent pectoral attachments OK')

// Known analytic surface. Test containment, Euclidean distance (including
// corners), triangle quadrature and the horizontal tape independently.
const box=new BoxGeometry(.1,.2,.3)
const boundary=new Enclosure(box)
assert(boundary.contains(0,0,0))
near(boundary.outside(0,0,.01),0)
near(boundary.outside(0,0,.2),.05)
near(boundary.outside(.09,-.13,.15),.05)
near(boundary.outside(-.07,-.13,-.21),.07)
near(vertexAreas(box).reduce((a,b)=>a+b,0),.22)
const ring=tape(box,.021)
near(ring.width,.1)
near(ring.depth,.3)
near(ring.length,.8)
box.dispose()
const measurements=new Measurements(data)
for (const [i,name] of Object.keys(surveyPresets).entries()) {
  const s=newShape(name), saved=structuredClone(s)
  const dims=measurements.measure(s)
  const fitted={...survey,...profiles}
  for (const [key,item] of Object.entries(fitted)) near(dims[key],item[2+i],.3)
  for (const key of ['waist','hips','waistDepth','hipDepth']) near(dims[key],fitted[key][2+i],.1)
  assert.deepEqual(s,saved)
  assert.equal(Object.keys(crossChecks).length,4)
  for (const key of Object.keys(crossChecks)) {
    assert(!Object.hasOwn(fitted,key))
    assert(dims[key]>0 && Number.isFinite(dims[key]))
  }
}
// A v1 scene saved before section controls existed must open with the
// exact original geometry. New controls must also survive round trips.
const oldScene=newState()
delete oldScene.settings.coupling
assert.equal(validate(oldScene).settings.coupling,false)
for (const key of ['waistBreadth','waistForm','hipForm']) delete oldScene.shape[key]
assert.deepEqual(validate(oldScene).shape,newShape())
const current={...newState(),shape:newShape('男组参照')}
assert.deepEqual(validate(JSON.parse(JSON.stringify(current))).shape,current.shape)
for (const end of [0,1]) {
  const s=Object.fromEntries(Object.entries(shapeRanges).map(([k,v])=>[k,v[end]]))
  const dims=measurements.measure(s)
  assert(Object.values(dims).every(x=>Number.isFinite(x)&&x>0))
}
console.log('Signed enclosure, area, tape geometry, two reference fits and shape extremes OK')

// Measure the posed mesh itself. The predicted chest height must reach both
// landmarks, including between control knots and after saving a scene.
state.pose=restPose()
for (const [i,[lo,hi]] of statureRanges.entries()) {
  assert.equal(statureShape(i,lo-.1),null)
  assert.equal(statureShape(i,hi+.1),null)
  const [min,mid,max]=massRange(i,168.5)
  assert.equal(statureShape(i,168.5,min-.1),null)
  assert.equal(statureShape(i,168.5,max+.1),null)
  assert.deepEqual(statureShape(i,168.5,mid),statureShape(i,168.5))
  const circumferences=[min,(min+mid)/2,mid,(mid+max)/2,max].map(kg=>{
    const shape=statureShape(i,168.5,kg)
    assert.equal(shape.height,168.5)
    assert.deepEqual(validate({...state,shape}).shape,shape)
    return measurements.measure(shape).waist
  })
  for (let k=1;k<circumferences.length;k++) assert(circumferences[k]>circumferences[k-1])
  let previous=0
  for (const h of [lo,168.5,hi]) {
    state.shape=statureShape(i,h)
    assert.equal(state.shape.height,h)
    assert.deepEqual(validate(JSON.parse(JSON.stringify(state))).shape,state.shape)
    update()
    const span=chestSpan(atlas)
    assert(span>previous)
    // Group trends in cm for this range, coarse enough for refitting.
    near(span,i?31.76+.156*(h-175.5):27.36+.142*(h-163),.5)
    previous=span
  }
}
measurements.dispose()
console.log('Height and weight interpolation, saved controls and thoracic landmarks OK')

const patches=contactPatches(atlas)
assert.equal(patches.length,56)
const sockets=sides.map(s=>hipSocket(atlas,s))
state.pose=restPose()
for (const s of sides) state.pose.angles['upperarm_'+s]=[0,7,0]
let probes=0,maxOverlap=0
for (const name of Object.keys({...bodyPresets,...surveyPresets})) {
  for (const abs of [undefined,...shapeRanges.abs]) {
    state.shape=newShape(name)
    if (abs!==undefined) state.shape.abs=abs
    update()
    for (const points of sockets) {
      assert(points.length>100)
      const distances=points.map(p=>p.posed()).sort((a,b)=>a-b)
      assert(distances[Math.floor(distances.length/2)]<9,name+' hip socket')
    }
    for (const side of sides) {
      const stats=sheath(model,atlas,side)
      assert.equal(stats.samples,341,name+' '+side+' sheath intersections')
      assert.equal(stats.over2,0)
      assert.equal(stats.emerged,0)
      probes+=stats.samples
      maxOverlap=Math.max(maxOverlap,stats.front,stats.back,stats.sheets)
    }
  }
}
assert(maxOverlap<2)
console.log('Hip sockets and',probes,'abdominal probes OK. Maximum local overlap',maxOverlap.toFixed(2),'mm')
Object.assign(state.settings,{ground:true,flex:85})
state.shape=newShape('健美')
for (const i of [1,3,4,7,9,11,13,17]) {
  const study=studies[i]
  state.pose=study.make()
  model.update(state)
  if (study.plant) plantFeet(model,state)
  atlas.update(model,state)
  if (study.title==='回眸') {
    const peaks=wallSlip(model,atlas)
    // Same skeleton and camera-independent material samples. Keep the
    // turn, relieve the concentrated shear and preserve every fixed pin.
    for (const [raw,solved] of Object.values(peaks)) {
      assert(raw>40 && solved>10 && solved<.75*raw,JSON.stringify(peaks))
    }
    const {tissue,mesh,parts}=atlas.muscles
    const v=mesh.geometry.attributes.position.array
    for (const p of parts) if (p.space==='wall') {
      for (let k=p.start;k<p.start+p.count;k++) if (tissue.fixed[k]) {
        for (let j=3*k;j<3*k+3;j++) assert.equal(v[j],tissue.raw[j])
      }
    }
    console.log('Wall peak lateral slip over 60 mm, mapped and solved (mm)',peaks)
  }
  const skin=new Enclosure(model.geometry)
  for (const p of patches) {
    assert(p.count>=5)
    near(p.posed(),p.source,.8)
  }
  for (const [title,mm] of Object.entries({
    '左锁骨':8,'左肱三头肌':8,'左胸大肌':9,'左腹直肌':4,'右背阔肌':10,'左大圆肌':9,'左趾骨':10,
    '左肋骨':8,'左肋弓软骨':8
  })) {
    const v=atlas.positions(title)
    let peak=0
    for (let j=0;j<v.length;j+=3) peak=Math.max(peak,1000*skin.outside(v[j],v[j+1],v[j+2]))
    assert(peak<mm,study.title+' '+title+' '+peak.toFixed(2)+' mm')
  }
}
// Start in a loaded pose. The neutral target must be independent of load
// order, hidden faces and repeat updates with no intervening model change.
state.shape=newShape('男组参照')
state.pose=studies.find(s=>s.title==='弓步').make()
state.settings.ground=false
state.settings.coupling=true
state.settings.flex=85
state.look.layer='body'
update()
const tissue=atlas.muscles.tissue
const vertices=atlas.muscles.mesh.geometry.attributes.position.array
assert.deepEqual(tissue.parts,atlas.muscles.parts.filter(p=>p.tissue==='muscle'))
assert.equal(tissue.parts.length,400)
assert.equal(tissue.paths.length,112)
const networks=tissue.elasticity.networks
assert.equal(networks.length,396)
assert.deepEqual(networks.map(n=>n.part),atlas.muscles.parts.filter(p=>p.space!=='wall'))
assert.equal(networks.filter(n=>n.bellyWeight).length,106)
for (const {part,rest,longitudinal,bellyWeight} of networks) {
  assert(rest.length && rest.every(Number.isFinite),part.title)
  assert.equal(Boolean(bellyWeight),!!part.material?.unit,part.title)
  if (part.tissue!=='muscle') {
    assert(longitudinal.some(t=>t>.8),part.title)
    for (const {start,count} of part.anchors) for (let j=start;j<start+count;j++) {
      const k=part.start+pack.muscleVertex[j]
      assert(tissue.fixed[k] && !tissue.free[k])
      for (let i=k*3;i<k*3+3;i++) assert.equal(vertices[i],tissue.raw[i])
    }
  }
}
assert(tissue.paths.every(({part})=>tissue.parts.includes(part)))
assert(tissue.paths.every(({part})=>tissue.contact.moving.includes(part)))
for (const {part,field} of tissue.paths) for (let i=0;i<part.count;i++) {
  if (!tissue.free[part.start+i]) continue
  const x=field.coords[3*i]
  assert(x>0 && x<1,'free vertex outside fibre field '+part.id)
}
for (const [label,frame] of [['尺骨','ulna'],['桡骨','radius']]) for (const side of ['左','右']) {
  const p=atlas.find(side+label),bone=model.rig.byName['lowerarm_'+p.side][frame]
  for (let i=p.start;i<p.start+p.count;i++) {
    assert.equal(atlas.bones.indices[2*i],bone.index)
    assert.equal(atlas.bones.weights[2*i],1)
  }
}
const wraps=tissue.parts.filter(p=>p.space==='deltoid')
assert.equal(wraps.length,6)
let followers=0
for (const p of tissue.parts) for (let k=p.start;k<p.start+p.count;k++) {
  if (!tissue.fixed[k]) {
    if (!tissue.free[k]) {
      assert(p.material.sharedSheath && p.sheath[k-p.start])
      followers++
    }
    continue
  }
  assert.equal(tissue.free[k],0)
  for (let i=k*3;i<k*3+3;i++) assert.equal(vertices[i],tissue.raw[i])
}
assert(followers>0)
for (const {patch} of tissue.surface.anchors) {
  assert(patch.every(j=>tissue.fixed[j/3]))
}
const posedSkin=model.posed.slice()
const posedHip=atlas.positions('左臀大肌').slice()
const change=posedSkin.reduce((d,x,i)=>Math.max(d,Math.abs(x-model.uncoupled[i])),0)
assert(change>.0001 && change<=.005)
for (const p of tissue.parts) for (const {start,count} of p.anchors) {
  for (let k=start;k<start+count;k++) {
    const i=3*(p.start+pack.muscleVertex[k])
    assert(tissue.fixed[i/3])
    for (let j=i;j<i+3;j++) assert.equal(vertices[j],tissue.raw[j])
  }
}
atlas.muscles.section('rectus')
atlas.update(model,state)
assert.deepEqual(model.posed,posedSkin)
assert.deepEqual(atlas.positions('左臀大肌'),posedHip)
atlas.muscles.section()
state.settings.coupling=false
atlas.update(model,state)
assert.deepEqual(model.posed,model.uncoupled)
state.settings.coupling=true
state.settings.flex=0
// No atlas work when a hidden layer cannot affect the body. Moving a
// limb makes a stale render distinguishable from an unwanted new solve.
const rawBefore=tissue.raw.slice(),beforeSkip=state.pose
state.pose=restPose()
update()
assert(!model.coupled)
assert.deepEqual(tissue.raw,rawBefore)
state.settings.flex=85
model.update(state)
atlas.update(model,state,true)
assert(!model.coupled)
assert.deepEqual(tissue.raw,rawBefore)
// A transparent overlay or isolated bone can defer the solve. Showing
// the muscle again without changing pose must flush the pending update.
for (const solo of ['','左桡骨']) {
  const look=state.look
  look.layer='overlay'
  look.solo=solo
  look.muscleOpacity=solo?50:0
  state.pose.angles.lowerarm_l=[solo?90:20,55]
  const previous=tissue.raw.slice()
  model.update(state)
  atlas.update(model,state,true)
  atlas.show(state)
  assert(!atlas.muscles.mesh.visible)
  assert.deepEqual(tissue.raw,previous)
  look.muscleOpacity=50
  look.solo=''
  atlas.show(state)
  assert(atlas.muscles.mesh.visible)
  assert(tissue.raw.some((x,i)=>x!==previous[i]))
}
state.pose=beforeSkip
state.look.layer='muscle'
state.settings.flex=0
update()
state.settings.flex=85
const volume=(p=atlas.find('左臀大肌'))=>{
  const f=tissue.faces
  let sum=0
  for (let j=3*p.faceStart;j<3*p.faceEnd;j+=3) {
    const a=3*f[j],b=3*f[j+1],c=3*f[j+2]
    sum+=(vertices[a]+vertices[b]+vertices[c])*
      ((vertices[b+1]-vertices[a+1])*(vertices[c+2]-vertices[a+2])-
       (vertices[b+2]-vertices[a+2])*(vertices[c+1]-vertices[a+1]))
  }
  return sum/6
}
const bent=volume()
const lunge=state.pose
state.pose=restPose()
update()
assert(Math.abs(bent/volume()-1)<.01)
state.pose=lunge
update()
assert.deepEqual(model.posed,posedSkin)
assert.deepEqual(atlas.positions('左臀大肌'),posedHip)
console.log('Muscle anchors, neutral volume, surface response and pose replay OK')
// Reuse the orthographic cameras that exposed a through-hole between the
// clavicle and shoulder and two deep muscle islands on the upper back.
const camera=new CameraRig(),ray=new Raycaster()
camera.aspect=880/859
function sample(x,y,azimuth,elevation,span,target) {
  const view=camera.sync({azimuth,elevation,span,target,ortho:true,focal:62,roll:0})
  view.updateMatrixWorld()
  ray.setFromCamera(new Vector2((x+.5)/440-1,1-(y+.5)*2/859),view)
  return atlas.pick(ray)?.title
}
function standing() {
  state.pose=studies[1].make()
  return state.pose.angles
}
function review() {
  model.update(state)
  plantFeet(model,state)
  atlas.update(model,state)
  atlas.show(state)
}
state.look.layer='muscle'
state.shape=newShape('均衡')
standing()
review()
for (const [x,y,title] of [[364,355,'左斜方肌'],[519,367,'右斜方肌']]) {
  assert.equal(sample(x,y,180,0,.48,[0,1.287,0]),title)
}
const heads=wraps.filter(p=>p.side==='l')
const neutral=heads.map(p=>volume(p))
for (const angle of [10,90,150,175]) {
  const a=standing()
  a.upperarm_l=[0,angle,0]
  a.lowerarm_l=[5,0]
  review()
  heads.forEach((p,i)=>near(volume(p)/neutral[i],1,.01))
  if (angle===150) {
    assert.equal(sample(344,236,12,1,.485,[.185,1.365,0]),'左三角肌')
    const {patches,offset}=tissue.surface
    assert(Math.max(...Array.from(patches.keys(),k=>offset[k]))>.0005)
  }
}
state.shape=newShape('健美')
function armDepth(angle) {
  const a=standing()
  a.upperarm_l=[0,18,0]
  a.lowerarm_l=[angle,0]
  review()
  const bone=model.rig.byName.upperarm_l
  const axis=bone.tip.clone().sub(bone.pos).normalize()
  const front=new Vector3(0,0,1).applyQuaternion(bone.q)
  front.addScaledVector(axis,-axis.dot(front)).normalize()
  const d=new Vector3()
  let lo=Infinity,hi=-Infinity
  for (const p of atlas.muscles.groups.get('左肱二头肌')) for (let k=p.start;k<p.start+p.count;k++) {
    d.fromArray(vertices,k*3).sub(bone.pos)
    const u=axis.dot(d)/bone.length
    if (u<.5 || u>=.6) continue
    lo=Math.min(lo,d.dot(front)); hi=Math.max(hi,d.dot(front))
  }
  assert(Number.isFinite(hi-lo))
  return hi-lo
}
assert(armDepth(125)>armDepth(10)+.003)
state.settings.coupling=false
state.settings.ground=false
// Equivalent shoulder and hip controls must not move the final surface
// or the relaxed/contracted tissue, even in the singular abduction pose.
state.pose=restPose()
for (const joint of ['thigh_l','upperarm_l']) state.pose.angles[joint]=[0,90,0]
update()
const abduction=vertices.slice(),outer=model.posed.slice()
for (const joint of ['thigh_l','upperarm_l']) state.pose.angles[joint]=[45,90,-45]
update()
assert(model.posed.every((x,i)=>Math.abs(x-outer[i])<1e-6))
assert(vertices.every((x,i)=>Math.abs(x-abduction[i])<1e-6))
// Two crossings of the relative half-turn, with and without active
// contraction. Check the displacement before and after tissue projection.
const cap=tissue.paths.find(path=>path.part.id==='FJ1467M' && path.part.side==='l')
function turnShoulder(angles) {
  state.pose=restPose()
  state.pose.angles.upperarm_l=angles
  update()
  const {start,count,id}=cap.part
  const crop=v=>v.slice(3*start,3*(start+count))
  const field=tissue.raw.slice()
  cap.apply(model.rig,field,tissue.free,model.units.l[id])
  return [crop(field),crop(vertices)]
}
for (const [flex,a,b,c] of [[0,0,165,-101.21],[85,90,90,107.42]]) {
  state.settings.flex=flex
  const prev=turnShoulder([a,b,c]),next=turnShoulder([a,b,c+.01])
  for (const [j,limit] of [.00005,.005].entries()) {
    const x=prev[j],y=next[j]
    for (let i=0;i<x.length;i+=3) {
      const distance=Math.hypot(x[i]-y[i],x[i+1]-y[i+1],x[i+2]-y[i+2])
      assert(distance<limit,'shoulder half turn '+flex+'% stage '+j+' '+distance)
    }
  }
}
// The neck's attachment map increases from the head to the collar.
// Even at maximum flexion keep bone pins exact.
state.pose=restPose()
state.pose.angles.neck_01[0]=44
update()
const neckSkin=new Enclosure(model.geometry)
for (const side of ['左','右']) {
  const p=atlas.find(side+'胸锁乳突肌')
  const path=tissue.paths.find(path=>path.part===p)
  assert.equal(path.origin,model.rig.byName.head.index)
  assert.equal(path.mobile,model.rig.byName['clavicle_'+p.side].shoulder.collar.index)
  assert(model.units[p.side][p.id].pathRatio<1)
  for (let k=p.start;k<p.start+p.count;k++) {
    const j=3*k
    const outside=neckSkin.outside(vertices[j],vertices[j+1],vertices[j+2])
    if (tissue.fixed[k]) {
      assert(outside<.0015)
      for (let i=j;i<j+3;i++) assert.equal(vertices[i],tissue.raw[i])
    } else assert.equal(outside,0,p.title)
  }
}
// A fresh skin binding must agree with the ordinary passive solve.
state.shape=newShape('均衡')
state.pose=restPose()
state.settings.flex=0
update()
const neutralMuscle=tissue.rest.muscle,neutralSkin=model.posed.slice()
tissue.couple(model,vertices,1)
assert.deepEqual(neutralMuscle,vertices)
assert(model.posed.every((x,i)=>Math.abs(x-neutralSkin[i])<1e-7))
console.log('Shoulder coverage, deltoid volumes, sliding surface, equivalent rotations and neutral binding OK')
// Cross the sign change in the actual body and atlas skinning palettes.
// Bound displacement on every vertex, including the final contact solve.
for (const [joint,a,b,c,flex] of [
  ['upperarm_l',174.67,0,0,0],['upperarm_l',106.37,45,90,85],['thigh_l',102.09,90,82,85]
]) {
  state.settings.flex=flex
  state.pose=restPose()
  state.pose.angles[joint]=[a,b,c]
  update()
  const stages=[model.surface.output,tissue.raw,vertices]
  const previous=stages.map(v=>v.slice())
  state.pose.angles[joint][0]+=.01
  update()
  for (const [j,limit] of [.001,.001,.005].entries()) {
    const x=previous[j],y=stages[j]
    let max=0
    for (let i=0;i<x.length;i+=3) {
      max=Math.max(max,Math.hypot(x[i]-y[i],x[i+1]-y[i+1],x[i+2]-y[i+2]))
    }
    assert(max<limit,joint+' '+a+' stage '+j+' '+max)
  }
}
console.log('Skinning and contact continuity across relative half-turns OK')
atlas.dispose()
model.dispose()
console.log('Bilateral contact pairs and selected high-risk poses inside geometric tolerances OK')
