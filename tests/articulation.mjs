// Cross-check the editor against actual bone, skin and atlas motion.
// Keep these tests independent of the axis table's signs and Euler order.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newShape,bodyPresets,surveyPresets} from '../src/figure/shape.mjs'
import {studies} from '../src/figure/poses.mjs'
import {newState} from '../src/figure/state.mjs'
import {joints,isHand,otherSide,sideOf,sides,handPoses,mirrorPose,restPose,setHand} from '../src/figure/joints.mjs'
import {muscleSignals} from '../src/figure/mechanics.mjs'
import {muscleUnits} from '../src/figure/muscle-unit.mjs'
import {Enclosure} from '../tools/enclosure.mjs'
import {quality} from '../tools/mesh-quality.mjs'

const data=await unpack(globalThis.paintFigure_body)
const model=new FigureModel(data),state=newState()
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy),{captureRaw:true})
const shapes=Object.keys({...bodyPresets,...surveyPresets})
Object.assign(state.settings,{ground:false,coupling:false,flex:0})
state.look.layer='bone'
const ray=b=>b.tip.clone().sub(b.pos).normalize()
const frame=b=>b.shoulderBase??b.frame
const near=(x,y,label)=>assert(Math.abs(x-y)<1e-7,label+' '+x+' vs '+y)
let controls=0,mirrored=0,gestures=0,maxGap=0,maxPinch=0,maxOutside=0,maxSwingStep=0,maxTissueStep=0

// Positive tilt raises the lateral edge of the foot. Positive wrist
// deviation moves the palm towards the thumb. Both actions mirror.
function checkDirections() {
  const {rig}=model,pose=restPose()
  for (const s of sides) {
    pose.angles['foot_'+s][1]=15
    pose.angles['hand_'+s][1]=15
    pose.angles['lowerarm_'+s][0]=90
  }
  rig.solve(pose,state.settings)
  for (const s of sides) {
    const sign=s==='l'?1:-1
    const outside=new Vector3(sign,0,0).applyQuaternion(rig.byName['foot_'+s].frame)
    const radial=new Vector3(0,0,1).applyQuaternion(rig.byName['lowerarm_'+s].frame)
    const finger=rig.byName['middle_01_'+s]
    const wrist=rig.byName['hand_'+s]
    const longitudinal=finger.pos.clone().sub(wrist.pos).normalize()
    near(outside.y,Math.sin(Math.PI/12),s+' eversion')
    near(longitudinal.dot(radial),Math.sin(Math.PI/12),s+' radial deviation')
  }
}

// A rotation can have the right magnitude and the wrong sign. Move a
// marker in the solved neutral frame and check its physical displacement.
// For digits use the actual tip, since the thumb rays are oblique.
function checkPositive(b,label,neutral,initial) {
  const up=new Vector3(0,1,0),down=new Vector3(0,-1,0),front=new Vector3(0,0,1)
  const out=new Vector3(sideOf(b.name)==='r'?-1:1,0,0)
  const palm=out.clone().negate(),back=front.clone().negate()
  const thumb=joints[b.name].digit===1
  const motion={
    前后倾:[up,front],左右转:[front,out],侧倾:[up,out],
    耸肩:[out,up],前伸:[out,front],前举:[down,front],外展:[down,out],外旋:[front,out],
    屈肘:[down,front],'旋前 − / 旋后 +':[palm,front],掌屈:[down,palm],桡偏:[down,front],
    前屈:[down,front],屈膝:[down,back],小腿外旋:[front,out],
    绷脚:[front,down],'内翻 − / 外翻 +':[out,up],脚尖外转:[front,out],趾屈:[front,down],
    对掌:[initial,back],弯曲:[initial,thumb?back:palm],侧摆:[initial,thumb?out:front]
  }
  const [from,toward]=motion[label]
  const moved=joints[b.name].digit ? ray(b) :
    from.clone().applyQuaternion(neutral.clone().invert()).applyQuaternion(frame(b))
  assert(moved.sub(from).dot(toward)>0,b.name+' '+label)
}

function checkControls() {
  const {rig}=model,pose=restPose()
  rig.solve(pose,state.settings)
  for (const b of rig.order) {
    const {name:id}=b
    const neutral=frame(b).clone(),initial=ray(b)
    for (const [i,axis] of joints[id].axes.entries()) {
      for (const degrees of [axis.from,.01,axis.to]) {
        pose.angles[id][i]=degrees
        rig.solve(pose,state.settings)
        const angle=Math.abs(degrees)*Math.PI/180
        // Compare orientations, not Euler triples, including at gimbal lock.
        near(frame(b).angleTo(neutral),angle,id)
        if (joints[id].digit) near(initial.angleTo(ray(b)),angle,id+' bend')
        if (degrees===.01) checkPositive(b,axis.label,neutral,initial)
        for (const {q,shift} of rig.skinBones) {
          near(q.length(),1,id)
          assert(Number.isFinite(shift.lengthSq()),id)
        }
        controls++
      }
      pose.angles[id][i]=0
      rig.solve(pose,state.settings)
    }
  }
}

function checkMirror() {
  const {rig,muscleLines}=model
  const solve=pose=>{
    rig.solve(pose,state.settings)
    return muscleUnits(muscleLines,rig,muscleSignals(rig),.85)
  }
  for (const study of studies) {
    const pose=study.make(),original=solve(pose)
    const tips=rig.bones.map(b=>b.tip.clone().multiply(new Vector3(-1,1,1)))
    const reflected=solve(mirrorPose(pose))
    for (const [i,{name}] of rig.bones.entries()) {
      const id=sideOf(name)?otherSide(name):name
      near(tips[i].distanceTo(rig.byName[id].tip),0,study.title+' '+name)
    }
    for (const {side,id} of muscleLines) {
      const a=original[side][id],b=reflected[side==='l'?'r':'l'][id]
      near(a.pathRatio,b.pathRatio,id)
      near(a.response,b.response,id)
    }
    mirrored++
  }
}

function maxStep(before,after) {
  let max=0
  for (let i=0;i<before.length;i+=3) {
    max=Math.max(max,1000*Math.hypot(after[i]-before[i],after[i+1]-before[i+1],after[i+2]-before[i+2]))
  }
  return max
}

// Aim the upper arm directly opposite its own bind ray, or as near
// as the editor allows. This singularity depends on body proportions.
function checkInversion(shape) {
  const arm=model.rig.byName.upperarm_l
  const dir=arm.tail.clone().sub(arm.head).normalize()
  const front=Math.min(180,180+Math.atan2(dir.z,-dir.y)*180/Math.PI)
  const side=Math.max(-42,-Math.asin(dir.x)*180/Math.PI)
  const skin=model.surface.output
  for (const shoulders of [false,true]) {
    state.settings.shoulders=shoulders
    state.pose=restPose()
    for (const s of sides) state.pose.angles['upperarm_'+s]=[front,side,0]
    model.update(state)
    const before=skin.slice()
    for (const angles of [[front,side+.01,0],[front-.01,side,0]]) {
      for (const s of sides) state.pose.angles['upperarm_'+s]=[...angles]
      model.update(state)
      maxSwingStep=Math.max(maxSwingStep,maxStep(before,skin))
      assert(maxSwingStep<1,shape+' inverted arm step '+maxSwingStep+' mm')
    }
  }

  // At an exact inversion the arm can pass close to the neck. Check
  // the entire muscle layer, including regions outside the moving arm.
  if (front===180 || side===-42) return
  state.settings.shoulders=false
  state.settings.flex=85
  state.look.layer='muscle'
  state.pose=restPose()
  const {mesh,tissue}=atlas.muscles
  function capture(angles) {
    state.pose.angles.upperarm_l=angles
    model.update(state)
    atlas.update(model,state)
    return [tissue.raw,mesh.geometry.attributes.position.array]
  }
  const [raw,solved]=capture([front,side,0]).map(v=>v.slice())
  for (const angles of [[front,side+.01,0],[front-.01,side,0]]) {
    const [a,b]=capture(angles)
    assert(maxStep(raw,a)<1,shape+' inverted arm skinning')
    maxTissueStep=Math.max(maxTissueStep,maxStep(solved,b))
    assert(maxTissueStep<5,shape+' inverted arm contact '+maxTissueStep+' mm')
  }
  state.look.layer='bone'
  state.settings.shoulders=true
  state.settings.flex=0
}

// The eight subdivided triangles of a quad keep the original corner
// indices. Group them by the same owner used by body picking.
const triangles=model.geometry.index.array
function handFaces(side) {
  const out=[]
  for (let i=0;i<data.quads.length;i++) {
    const id=data.bones[data.indices[4*data.quads[i]]][0]
    if (sideOf(id)===side && isHand(id)) out.push(...triangles.subarray(i*6,i*6+6))
  }
  return Uint32Array.from(out)
}
const surfaces=sides.map(side=>{
  const faces=handFaces(side)
  const corners=[...new Set(faces)].filter(i=>i<data.count)
  const pad=type=>corners.filter(i=>data.bones[data.indices[4*i]][0]===type+'_03_'+side)
  return {side,faces,thumbPad:pad('thumb'),indexPad:pad('index')}
})
function distance(vertices,one,two) {
  let best=Infinity
  for (const i of one) for (const j of two) {
    const x=vertices[i*3]-vertices[j*3],y=vertices[i*3+1]-vertices[j*3+1],z=vertices[i*3+2]-vertices[j*3+2]
    best=Math.min(best,x*x+y*y+z*z)
  }
  return Math.sqrt(best)*1000
}
const indices=p=>Array.from({length:p.count},(_,i)=>p.start+i)
function checkHands() {
  state.pose=restPose()
  model.update(state)
  const skin=model.surface.output,rest=skin.slice()
  for (const name of Object.keys(handPoses)) {
    for (const side of sides) setHand(state.pose,side,name)
    model.update(state)
    atlas.update(model,state)
    const enclosure=new Enclosure(model.geometry)
    const v=atlas.bones.mesh.geometry.attributes.position.array
    for (const {side,faces,thumbPad,indexPad} of surfaces) {
      const key=state.shape.height+' '+side+' '+name
      const {crossed}=quality([{faceStart:0,faceEnd:faces.length/3}],faces,rest,skin)
      assert.equal(crossed,0,key+' skin intersections')
      const pieces=atlas.bones.parts.filter(p=>p.side===side && (p.space==='hand'||p.space.startsWith('digit')))
      const wrist=pieces.filter(p=>p.space==='hand').flatMap(indices)
      const thumb=pieces.find(p=>p.space==='digit01')
      assert.equal(thumb.joint,'thumb_01_'+side)
      const gap=distance(v,indices(thumb),wrist)
      maxGap=Math.max(maxGap,gap)
      assert(gap<2,key+' thumb base '+gap)
      for (const p of pieces) for (let k=p.start;k<p.start+p.count;k++) {
        const d=1000*enclosure.outside(v[3*k],v[3*k+1],v[3*k+2])
        maxOutside=Math.max(maxOutside,d)
        assert(d<1,key+' '+p.id+' bone outside '+d)
      }
      if (name==='捏合') {
        const pinch=distance(skin,thumbPad,indexPad)
        maxPinch=Math.max(maxPinch,pinch)
        assert(pinch<2,key+' fingertip gap '+pinch)
      }
      gestures++
    }
  }
}
for (const shape of shapes) {
  state.shape=newShape(shape)
  model.reshape(state.shape)
  checkDirections()
  checkControls()
  checkMirror()
  checkInversion(shape)
  checkHands()
  if (shape==='均衡') {
    Object.assign(state.settings,{coupling:true,flex:85})
    state.look.layer='muscle'
    checkHands()
    const {surface,regions}=atlas.muscles.tissue
    assert(surface.links.length && surface.anchors.length)
    const verify=(k,j)=>assert(regions.drive[k]&regions.muscle[j/3],'foreign tissue driver '+k)
    for (let i=0;i<surface.links.length;i+=4) verify(surface.links[i],surface.links[i+1])
    for (const {k,patch} of surface.anchors) for (const j of patch) verify(k,j)
    for (const [k,patch] of surface.patches) for (const j of patch) verify(k,j)
    for (let k=0;k<data.count;k++) if (isHand(data.bones[data.indices[4*k]][0])) {
      assert.equal(surface.offset[k],0)
    }
    state.look.layer='bone'
    Object.assign(state.settings,{coupling:false,flex:0})
  }
}
console.log({controls,mirrored,gestures,maxGap,maxPinch,maxOutside,maxSwingStep,maxTissueStep})
atlas.dispose()
model.dispose()
