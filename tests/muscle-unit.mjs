import {bundles} from '../src/figure/muscle-anatomy.mjs'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import '../assets/figure/body.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {equilibrium,muscleUnits} from '../src/figure/muscle-unit.mjs'
import {muscleSignals} from '../src/figure/mechanics.mjs'
import {restPose} from '../src/figure/joints.mjs'
import {bodyPresets,newShape,surveyPresets} from '../src/figure/shape.mjs'
import {studies} from '../src/figure/poses.mjs'

for (const slack of [.2,.5,1,1.4,2.3,3]) for (let i=-50;i<=50;i++) {
  const dx=i/100,relaxed=equilibrium(dx,0,slack)
  assert.equal(relaxed.response,0)
  for (const drive of [0,.01,.1,.5,.85,1]) {
    const u=equilibrium(dx,drive,slack)
    assert(u.fibre>0 && u.fibre<=relaxed.fibre+1e-7)
    assert(u.extension>=0 && u.response>=0 && u.response<=1)
    assert(Math.abs(u.response*.05*slack-(relaxed.fibre-u.fibre))<1e-7)
    assert(Math.abs(u.fibre+u.extension-(1+dx))<1e-10)
    assert(Math.abs((u.extension/(.05*slack))**2-u.tension)<5e-6)
    if (u.fibre<=1) assert.equal(u.passive,0)
  }
}
assert(equilibrium(.3,0).passive>equilibrium(.1,0).passive)
assert(equilibrium(.05,1).active>equilibrium(-.25,1).active)
assert.throws(()=>equilibrium(0,1.1),RangeError)
assert.throws(()=>equilibrium(NaN,0),RangeError)

const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const state=newState()
state.settings.ground=false
model.update(state)
const {muscleLines:lines,rig}=model
function solve(angles={},strength=.85) {
  const pose=restPose()
  Object.assign(pose.angles,angles)
  rig.solve(pose,state.settings)
  return muscleUnits(lines,rig,muscleSignals(rig),strength)
}
const near=(a,b)=>assert(Math.abs(a-b)<1e-9,a+' vs '+b)
assert.equal(lines.length,112)
assert.equal(bundles.length,56)
const neutral=solve()
const turned=solve({pelvis:[20,-86,5]})
for (const s of ['l','r']) for (const {id} of bundles) {
  near(neutral[s][id].pathRatio,1)
  near(turned[s][id].pathRatio,1)
}
// Rotating the shin about its long axis changes neither its gravitational
// moment nor the lever arm of a fixed pressure point. Likewise for the ulna.
for (const s of ['l','r']) {
  // Check each load axis against the actual world-space rotation produced
  // by a small positive flexion input, with every other control held fixed.
  for (const [name,angles,sign] of [
    ['lowerarm',[78,48],-1],['calf',[62,-23],1],['foot',[21,-13,26],1]
  ]) {
    const key=name+'_'+s
    const pose={pelvis:[12,34,-9],['thigh_'+s]:[38,19,14],['upperarm_'+s]:[21,34,-16],[key]:angles}
    solve(pose)
    const bone=rig.byName[key],before=bone.frame.clone().invert()
    const axis=bone.flexionAxis.clone()
    angles[0]+=.01
    solve(pose)
    const delta=bone.frame.clone().multiply(before)
    near(new Vector3(delta.x,delta.y,delta.z).normalize().dot(axis),sign)
  }
  const loads=roll=>{
    solve({['thigh_'+s]:[0,45,0],['calf_'+s]:[0,roll],['lowerarm_'+s]:[80,roll]})
    return muscleSignals(rig,{[s]:{point:{x:.14,z:-.21},share:.65}})[s]
  }
  const straight=loads(0)
  near(straight.legLoad,0)
  assert(straight.kneeSupport>0)
  for (const roll of [-24,28]) {
    const x=loads(roll)
    for (const key of ['legLoad','armLoad','kneeSupport']) near(straight[key],x[key])
  }
}
// Opposite sides of the knee must not inherit the same distal path.
// Forearm paths must see the same two shaft transforms as the atlas.
for (const s of ['l','r']) {
  const knee=roll=>solve({['calf_'+s]:[90,roll]})[s]
  const inward=knee(-24),middle=knee(0),outward=knee(28)
  for (const id of ['FJ1395M','FJ1435M','FJ1436M']) {
    const sign=id==='FJ1395M'?-1:1
    assert(sign*(middle[id].pathRatio-inward[id].pathRatio)>0)
    assert(sign*(outward[id].pathRatio-middle[id].pathRatio)>0)
  }
  const fore=rig.byName['lowerarm_'+s]
  const forearm=(flex,roll)=>solve({['lowerarm_'+s]:[flex,roll]})[s]
  // At a right-angle elbow the palm faces up in supination. Check
  // the actual hand, independently of slider signs and motor names.
  const palmY=()=>new Vector3(s==='l'?-1:1,0,0).applyQuaternion(rig.byName['hand_'+s].frame).y
  const up=forearm(90,75)
  assert(palmY()>.95)
  const down=forearm(90,-75)
  assert(palmY()<-.95)
  const neutral=forearm(90,0)
  for (const id of ['FJ1474M','FJ1516M','FJ1503M']) {
    assert(down[id].pathRatio<neutral[id].pathRatio && up[id].pathRatio>neutral[id].pathRatio,id)
    assert(down[id].activation>0 && up[id].activation===0,id)
  }
  assert(up.FJ1505M.pathRatio<neutral.FJ1505M.pathRatio && down.FJ1505M.pathRatio>neutral.FJ1505M.pathRatio)
  assert(up.FJ1505M.activation>0 && down.FJ1505M.activation===0)
  assert(Math.abs(forearm(90,0).FJ1505M.pathRatio-1)>.001)
  const points=lines.find(p=>p.side===s && p.id==='FJ1503M').points
  assert.deepEqual(points.map(p=>p.index),[fore.ulna.index,fore.radius.index,fore.radius.index])
}
const bend=solve({spine_01:[32,0,0],spine_02:[20,0,0]}).l
near(bend.FJ1422M.pathRatio,1)
assert(bend.FJ1431M.pathRatio<.95)
const nod=solve({neck_01:[44,0,0]}).l
assert(nod.FJ1532M.pathRatio<1 && nod.FJ1521M.pathRatio<1)
assert(solve({head:[44,0,0]}).l.FJ1521M.pathRatio>1)
const high=solve({thigh_l:[90,0,0]}).l
for (const id of ['FJ1422M','FJ1431M']) assert(high[id].excursion>-.5 && high[id].excursion<0)
// A hip rotation changes the two-joint heads, never the isolated knee paths.
// Compare length separately from load, which can change even at a fixed length.
const knee=solve({calf_l:[90,0]}),hip=solve({calf_l:[90,0],thigh_l:[90,0,0]})
assert.deepEqual(knee.r,hip.r)
for (const id of ['FJ1441M','FJ1444M']) near(knee.l[id].pathRatio,hip.l[id].pathRatio)
assert(hip.l.FJ1433M.pathRatio<knee.l.FJ1433M.pathRatio)
assert(knee.l.FJ1433M.pathRatio>1)
assert(hip.l.FJ1395M.pathRatio>knee.l.FJ1395M.pathRatio)
assert(hip.l.FJ1418M.fibre>knee.l.FJ1418M.fibre)
near(knee.l.FJ1437M.pathRatio,1)
assert(knee.l.FJ1397M.pathRatio<1)
const ankle=solve({foot_l:[45,0,0]}).l
assert(ankle.FJ1397M.pathRatio<1 && ankle.FJ1437M.pathRatio<1 && ankle.FJ1439M.pathRatio>1)
const curl=solve({lowerarm_l:[110,0]}).l
assert(curl.FJ1478M.pathRatio<1 && curl.FJ1477M.pathRatio>1)
const turn=solve({lowerarm_l:[0,-75]}).l
assert(turn.FJ1474M.pathRatio<1 && turn.FJ1505M.pathRatio>1)
const side=solve({upperarm_l:[0,90,0]}).l
const front=solve({upperarm_l:[90,0,0]}).l
assert(front.FJ1467M.stretch.depth<side.FJ1467M.stretch.depth)
assert(front.FJ1513M.stretch.depth<side.FJ1513M.stretch.depth)
assert(front.FJ1468M.fibre<side.FJ1468M.fibre)
near(front.FJ1486M.pathRatio,side.FJ1486M.pathRatio)
assert(front.FJ1478M.pathRatio<side.FJ1478M.pathRatio)
assert(front.FJ1447M.fibre<side.FJ1447M.fibre)
assert(front.FMA13359.pathRatio>1)
assert.deepEqual(solve({upperarm_l:[0,90,0]}).l,side)
assert.equal(solve({calf_l:[140,0],foot_l:[60,0,0]}).l.FJ1397M.excursion,-.5)

// At 90° abduction the two editor triples produce the very same orientation.
for (const joint of ['thigh','upperarm']) for (const s of ['l','r']) {
  const name=joint+'_'+s
  const a=solve({[name]:[0,90,0]})[s]
  const b=solve({[name]:[45,90,-45]})[s]
  for (const {id} of bundles) {
    for (const key of ['activation','pathRatio','fibre','response']) near(a[id][key],b[id][key])
    near(a[id].stretch.depth,b[id].stretch.depth)
  }
}
// Sweep the real hierarchy, including joints outside the editor limits.
for (let i=-180;i<=180;i+=5) {
  const {angles}=restPose()
  for (const a of Object.values(angles)) a.fill(i)
  const active=solve(angles,1),relaxed=solve(angles,0)
  for (const {id,parameters} of bundles) for (const s of ['l','r']) {
    const u=active[s][id]
    assert(u.pathRatio>0 && u.fibre>0 && Number.isFinite(u.tension),id)
    for (const tangent of u.path.segments) near(tangent.length(),1)
    assert.equal(u.stretch.length,1-u.response*parameters.shorten,id)
    assert.deepEqual(relaxed[s][id].stretch,{length:1,width:1,depth:1},id)
    assert.equal(relaxed[s][id].pathRatio,u.pathRatio,id)
  }
}
// Opposing oblique sheets recruit on the shortening side of a twist.
const twist=solve({spine_01:[0,20,0]})
for (const s of ['l','r']) for (const id of ['FJ1452M','FMA13893']) {
  const u=twist[s][id]
  assert.equal(u.activation>0,u.pathRatio<1)
}
assert(twist.l.FMA13893.activation>0)
near(twist.r.FJ1452M.activation,twist.l.FMA13893.activation)
// Report where the material model clips. The geometric ratio itself
// must remain measurable across every preset, even after clipping.
let samples=0,clipped=0,shortest=Infinity,longest=0
for (const shape of Object.keys({...bodyPresets,...surveyPresets})) {
  model.reshape(newShape(shape))
  for (const study of studies) {
    const {rig,muscleLines}=model
    rig.solve(study.make(),state.settings)
    const units=muscleUnits(muscleLines,rig,muscleSignals(rig),.85)
    for (const {side,id,reference} of muscleLines) {
      const u=units[side][id]
      assert(u.pathRatio>0 && Number.isFinite(u.stretch.depth),id)
      near(u.pathRatio,u.path.length/reference.length)
      shortest=Math.min(shortest,u.pathRatio)
      longest=Math.max(longest,u.pathRatio)
      if (Math.abs(u.excursion)===.5) clipped++
      samples++
    }
  }
}
console.log(samples,'paths, range',shortest.toFixed(3),longest.toFixed(3),'at material limits',clipped)
model.dispose()
console.log('Solved frames, geometric muscle paths, series equilibrium and active shortening OK')
