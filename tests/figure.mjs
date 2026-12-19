import assert from 'node:assert/strict'
import {Vector3} from 'three'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {Atlas} from '../src/figure/atlas.mjs'
import {CameraRig} from '../src/figure/camera.mjs'
import {HandContacts} from '../src/figure/contact.mjs'
import {modelFile, sceneFile} from '../src/figure/export.mjs'
import {chains, joints, mirrorPose, rangeFor, setHand} from '../src/figure/joints.mjs'
import {contract,settle} from '../src/figure/mechanics.mjs'
import {muscleStretch} from '../src/figure/muscle-unit.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {unpack} from '../src/figure/pack.mjs'
import {studies, plantFeet} from '../src/figure/poses.mjs'
import {blendWeights, bodyPresets, morph, newShape, shapeRanges, surveyPresets} from '../src/figure/shape.mjs'
import {palette, skin} from '../src/figure/skinning.mjs'
import {History, newState, validate} from '../src/figure/state.mjs'

const data = await unpack(globalThis.paintFigure_body)
const model = new FigureModel(data)
const contacts = new HandContacts(data)
const atlas = new Atlas(await unpack(globalThis.paintFigure_anatomy))
assert.equal(atlas.muscles.tissue.raw,undefined)
const state = newState()
const near = (x, y, eps=1e-6) => assert(Math.abs(x-y)<eps, x+' vs '+y)
const point = (v,i) => new Vector3().fromArray(v,3*i)
function study(i) {
  state.pose=studies[i].make()
  model.update(state)
  if (studies[i].plant) plantFeet(model,state)
}
function mesh(geom) {
  const {normal,position}=geom.attributes
  assert(position.array.every(Number.isFinite))
  assert(normal.array.every(Number.isFinite))
  assert(geom.index.array.every(i=>i<position.count))
  assert(geom.boundingSphere.radius>0 && geom.boundingSphere.radius<2)
}
function roundtrip() {
  const json=JSON.parse(JSON.stringify(state))
  assert.deepEqual(validate(json),json)
}

assert.equal(data.count,13524)
assert.deepEqual(new Set(data.bones.map(b=>b[0])),new Set(Object.keys(joints)))
assert.equal(data.bones.length,52)
assert.equal(data.quads.length/4,13518)
for (let k=0; k<data.weights.length; k+=4) {
  const w=data.weights
  assert(w[k]>0)
  assert.equal(w[k]+w[k+1]+w[k+2]+w[k+3],255)
}
assert(data.indices.every(i=>i<data.bones.length))
assert.equal(model.surface.geom.index.count,data.quads.length*6)
assert.deepEqual(blendWeights({african:0,asian:0,european:0}),[1/3,1/3,1/3])
assert.deepEqual(blendWeights({african:25,asian:50,european:25}),[.25,.5,.25])
const rest=morph(data,state.shape)
for (const [key,[lo,hi]] of Object.entries(shapeRanges)) {
  const a=morph(data,{...state.shape,[key]:lo})
  const b=morph(data,{...state.shape,[key]:hi})
  assert(a.positions.every(Number.isFinite) && b.positions.every(Number.isFinite),key)
  assert(a.positions.some((x,i)=>Math.abs(x-b.positions[i])>.001),key+' has no effect')
}
const long=morph(data,{...state.shape,forearm:100})
const length=a=>a.anchors['l-hand'].distanceTo(a.anchors['l-elbow'])
assert(length(long)>length(rest)+.015)
const left=morph(data,{...state.shape,bicepsl:100})
let delta=0
for (let i=0;i<data.count;i++) {
  const name=data.bones[data.indices[4*i]][0]
  const diff=point(rest.positions,i).distanceTo(point(left.positions,i))
  if (name==='upperarm_l') delta=Math.max(delta,diff)
  if (name==='upperarm_r') near(diff,0)
}
assert(delta>.01)
console.log('Body topology, weights, bilateral controls and',Object.keys(shapeRanges).length,'shape inputs OK')

const physiques=Object.keys({...bodyPresets,...surveyPresets})
for (const name of physiques) {
  state.shape=newShape(name)
  const v=morph(data,state.shape).positions.filter((_,i)=>i%3===1)
  near(Math.max(...v)-Math.min(...v),state.shape.height/100)
  for (const i of studies.keys()) {
    study(i)
    near(model.geometry.boundingBox.min.y,0)
    assert(model.balance.center.toArray().every(Number.isFinite))
    const {reactions,center}=model.balance
    if (reactions) {
      let sum=0
      const resultant=new Vector3()
      for (const {share,point} of Object.values(reactions)) {
        assert(share>0 && share<=1)
        sum+=share
        resultant.addScaledVector(point,share)
      }
      near(sum,1)
      near(resultant.distanceTo(center.clone().setY(0)),0)
    }
    for (const b of model.rig.order) near(b.pos.distanceTo(b.tip),b.length)
    for (const side of ['l','r']) {
      assert(contacts.measure(model.posed,side).depth<.003,name+' '+studies[i].title+' '+side)
    }
    roundtrip()
    if (name!=='均衡') continue
    mesh(model.geometry)
    const angles=structuredClone(state.pose.angles)
    for (const end of Object.keys(chains)) state.pose.pins[end]=model.rig.pin(end)
    for (let k=0;k<10;k++) near(model.rig.solve(state.pose,state.settings),0)
    for (const [id,values] of Object.entries(angles)) {
      values.forEach((v,j)=>near(v,state.pose.angles[id][j]))
    }
    assert.deepEqual(mirrorPose(mirrorPose(state.pose)),state.pose)
    roundtrip()
  }
}
console.log(physiques.length*studies.length,'preset combinations, FK lengths and mirroring OK. Four-pin stability checked on balanced body.')

state.shape=newShape()
// Compare the same skinned mesh before and after the stretch constraints.
// Shoulder elevation and a deep squat stress different parts of the body.
function excessStretch(v,links) {
  let worst=0
  for (let i=0;i<links.length;i+=3) {
    const a=links[i],b=links[i+1]
    const length=Math.hypot(v[b]-v[a],v[b+1]-v[a+1],v[b+2]-v[a+2])
    worst=Math.max(worst,length-links[i+2])
  }
  return worst
}
for (const index of [4,10]) {
  study(index)
  const raw=new Float32Array(model.posed.length)
  const {indices,weights,stride}=model.binding
  skin(model.flexed,raw,model.matrices,indices,weights,stride)
  const before=excessStretch(raw,model.tension.links)
  assert(before>.03)
  assert(excessStretch(model.posed,model.tension.links)<before*.5)
}
console.log('Shoulder and knee skin stretch constraints OK')
study(7)
state.pose.angles.upperarm_l=[-41,14,1]
state.pose.angles.lowerarm_l=[92,-5]
model.update(state)
state.pose.pins.hand_l=model.rig.pin('hand_l')
assert(contacts.resolve(model,state).remaining>.04)
delete state.pose.pins.hand_l
assert(contacts.resolve(model,state).remaining<.003)
study(1)
const rig=model.rig
for (const y of [1.65,1.74,1.80]) {
  const p=studies[1].make()
  rig.forward(p,true)
  const error=rig.reach(p,'hand_l',new Vector3(.16,y,0),state.settings)
  assert(error<.0002,'overhead goal error '+error)
}
study(1)
const l=rig.byName
const anchors=['foot_l','foot_r'].map(id=>l[id].pos.clone())
for (const side of ['l','r']) state.pose.pins['foot_'+side]=rig.pin('foot_'+side)
state.pose.root[1]-=.18
model.update(state)
assert(state.pose.angles.calf_l[0]>45)
near(model.pinError,0)
for (const [i,name] of ['foot_l','foot_r'].entries()) near(anchors[i].distanceTo(l[name].pos),0)
state.pose.pins.foot_l.point[0]+=3
model.update(state)
assert(model.pinError>2)
roundtrip()
study(1)
const {feet}=model.balance
near(model.balance.reactions.l.share,.5,.005)
const target=feet.foot_r.clone().lerp(feet.foot_l,.85)
settle(model,state,.85)
assert(model.balance.inside)
near(model.balance.reactions.l.share,.85,.01)
assert(model.units.l.FJ1441M.activation>model.units.r.FJ1441M.activation+.05)
assert(model.units.l.FJ1397M.activation>model.units.r.FJ1397M.activation+.35)
assert(model.balance.center.clone().setY(0).distanceTo(target)<.003)
for (const [i,name] of ['foot_l','foot_r'].entries()) near(anchors[i].distanceTo(l[name].pos),0,.0003)
assert.deepEqual(state.pose.pins,{})
study(1)
settle(model,state,.15)
near(model.balance.reactions.r.share,.85,.01)
assert(model.units.r.FJ1397M.activation>model.units.l.FJ1397M.activation+.35)
study(5)
assert.deepEqual(Object.keys(model.balance.reactions),['r'])
near(model.balance.reactions.r.share,1)
study(7)
assert(!model.balance.inside)
assert.equal(model.balance.reactions,null)
settle(model,state)
assert(model.balance.inside)
study(16)
assert.equal(model.balance.reactions,null)
const lying=structuredClone(state.pose)
settle(model,state)
assert.deepEqual(state.pose,lying)

study(1)
const relaxed=model.units.l.FJ1478M.activation
state.pose.angles.lowerarm_l=[95,0]
setHand(state.pose,'l','握拳')
model.update(state)
assert(model.units.l.FJ1478M.activation>relaxed+.4)
const flexed=model.posed.slice(),elbow=l.lowerarm_l.pos.clone()
state.settings.flex=0
model.update(state)
assert(model.posed.some((x,i)=>Math.abs(x-flexed[i])>.001))
const unturned=model.posed.slice()
state.pose.angles.lowerarm_l[1]=100
model.update(state)
near(l.lowerarm_l.pos.distanceTo(elbow),0)
let wristMotion=0
for (let i=0;i<data.count;i++) {
  const p=point(unturned,i), diff=p.distanceTo(point(model.posed,i))
  if (p.distanceTo(elbow)<.054) assert(diff<.005)
  if (data.indices[4*i]===l.hand_l.index) wristMotion=Math.max(wristMotion,diff)
}
assert(wristMotion>.03)
// With a single influence the dual quaternion must equal a rigid transform.
const src=Float32Array.from([.4,.72,.13]), dst=new Float32Array(3)
skin(src,dst,palette(rig.bones),[l.lowerarm_l.index],[255],1)
near(point(src,0).applyQuaternion(l.lowerarm_l.q).add(l.lowerarm_l.shift).distanceTo(point(dst,0)),0)
state.settings.flex=85
for (const shortening of [0,.1,.25,.45]) {
  for (const share of [0,.15,.5,.85,1]) {
    const {length,width,depth}=muscleStretch(shortening,share)
    assert(Math.abs(length*width*depth-1)<1e-12)
    assert.equal(width===depth,shortening===0 || share===.5)
    if (share===0) assert.equal(depth,1)
    if (share===1) assert(Math.abs(width-1)<1e-12)
    if (share===.5) assert.equal(depth,1/Math.sqrt(1-shortening))
  }
}
assert.throws(()=>muscleStretch(1),RangeError)
assert.throws(()=>muscleStretch(.1,1.01),RangeError)
// Each envelope uses the mean transverse stretch of the bundles it covers.
const cap=model.fields.find(f=>f.muscle==='deltoid' && f.side==='l')
const unit=(width,depth)=>({stretch:{width,depth}})
const shoulder={l:{FJ1467M:unit(1,1.25),FJ1468M:unit(1.125,1.125),FJ1513M:unit(1.25,1)}}
const average=model.base.slice(),actual=model.base.slice()
contract(model.base,actual,[cap],shoulder)
contract(model.base,average,[{...cap,drivers:['mean']}],{l:{mean:unit(1.125,1.125)}})
assert.deepEqual(actual,average)
assert.notDeepEqual(actual,model.base)
console.log('IK limits, foot contacts, static weight shifts, contraction and distributed twist OK')

for (const [index,body] of [[1,'均衡'],[8,'健美'],[10,'丰润'],[16,'修长']]) {
  state.shape=newShape(body)
  study(index)
  state.look.layer='muscle'
  atlas.update(model,state)
  atlas.show(state)
  for (const layer of [atlas.bones,atlas.muscles]) {
    mesh(layer.mesh.geometry)
    assert(layer.mesh.geometry.attributes.color.array.every(Number.isFinite))
    for (const part of layer.parts) {
      assert(joints[part.joint])
      assert.equal(layer.pick(part.faceStart),part)
      if (!part.soft && !['椎间盘','肋软骨'].includes(part.label)) {
        const {start,count}=part
        const chord=vertices=>point(vertices,start).distanceTo(point(vertices,start+count-1))
        near(chord(layer.base),chord(layer.mesh.geometry.attributes.position.array))
      }
    }
    assert.equal(layer.parts.at(-1).faceEnd,layer.mesh.geometry.index.count/3)
  }
}
assert.match(atlas.credit,/BodyParts3D, © The Database Center for Life Science/)
assert.match(atlas.credit,/creativecommons\.org\/licenses\/by\/4\.0/)
// Layer changes reuse the solved positions. Selection tints only the live
// preview, never the colours read by the model exporter.
const muscle=atlas.muscles
const {position,color}=muscle.mesh.geometry.attributes
const version=position.version
atlas.selection=atlas.find('左肱二头肌')
state.look.layer='overlay'
atlas.update(model,state)
atlas.show(state)
assert(atlas.depth.visible && atlas.muscles.mesh.material.transparent)
assert.equal(position.version,version)
assert.notDeepEqual(color.array,muscle.colors)
atlas.selection=null
atlas.show(state)
assert.deepEqual(color.array,muscle.colors)
state.look.layer='bone'
atlas.show(state)
assert(!atlas.muscles.mesh.visible && !atlas.depth.visible)
state.look.solo='左桡骨'
atlas.update(model,state)
atlas.show(state)
assert.equal(atlas.selection.title,'左桡骨')
assert.equal(atlas.positions('左桡骨').length,atlas.selection.count*3)
assert.equal(atlas.bones.mesh.geometry.drawRange.count,atlas.selection.n)
state.look.solo=''
const cam=new CameraRig()
for (const ortho of [true,false]) for (const aspect of [.44,1,2.5]) {
  Object.assign(state.camera,{ortho,roll:-42,elevation:62,focal:18})
  cam.aspect=aspect
  cam.fit(state.camera,model.posed)
  for (let i=0;i<data.count;i++) {
    const p=point(model.posed,i).project(cam.current)
    assert(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))<=1)
  }
}
console.log('BodyParts3D binding, picking, overlay and fitted perspective/orthographic views OK')

const file=await sceneFile(state).text()
assert.deepEqual(validate(JSON.parse(file)),JSON.parse(file))
const obj=await modelFile({model},newState(),'obj').text()
assert(!/NaN|Infinity|undefined|BodyParts3D/.test(obj))
assert.equal(obj.match(/^v /gm).length,model.geometry.attributes.position.count)
assert.equal(obj.match(/^vn /gm).length,model.geometry.attributes.normal.count)
assert.equal(obj.match(/^f /gm).length,model.geometry.index.count/3)
for (const bad of [
  {version:2}, {look:{...state.look,layer:'constructor'}},
  {look:{...state.look,background:'url(foo)'}}, {pose:{...state.pose,pins:{evil:{}}}},
  {settings:{...state.settings,flex:Infinity}}, {camera:{...state.camera,span:0}},
  {shape:{...state.shape,height:0}}, {pose:{...state.pose,angles:{}}},
  {pose:{...state.pose,root:[null,1,0]}}
]) assert.throws(()=>validate({...state,...bad}),/无效/)
const history=new History()
const a=newState()
history.begin(a)
assert(!history.commit(a))
history.begin(a)
a.shape.height=189
history.begin(a)
a.shape.height=195
assert(history.commit(a))
const undo=history.undo(a)
assert.equal(undo.shape.height,newShape().height)
assert.equal(history.undo(undo,true).shape.height,195)
history.undo(a)
history.begin(undo)
undo.settings.limits=false
assert(history.commit(undo))
assert.equal(history.future.length,0)
assert.deepEqual(rangeFor('calf_r',0,false),[-180,180])
atlas.dispose()
model.dispose()
console.log('Scene validation, history, JSON and OBJ export OK')
