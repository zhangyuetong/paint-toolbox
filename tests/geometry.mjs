import assert from 'node:assert/strict'
import {Quaternion,Vector3} from 'three'
import {palette,skin} from '../src/figure/skinning.mjs'
import {ContactSurface} from '../src/figure/contact-surface.mjs'
import {attachments} from '../src/figure/tissue-links.mjs'
import {RestShape,tissueRegions} from '../src/figure/tissue-regions.mjs'
import {poseAttachments} from '../src/figure/atlas-bind.mjs'
import {MuscleContact} from '../src/figure/muscle-contact.mjs'
import {SelfContact} from '../src/figure/self-contact.mjs'
import {SkinLimit} from '../src/figure/tissue-limit.mjs'
import {TissueElasticity} from '../src/figure/tissue-elastic.mjs'
import {quality} from '../tools/mesh-quality.mjs'

// Two triangles hinge around a pinned seam. The two free tips have no
// common edge. Only bending can carry a displacement to the opposite tip.
{
  const part={tissue:'muscle',space:'upperArm',side:'l',id:'test',
    start:0,count:4,faceStart:0,faceEnd:2}
  const fixed=Uint8Array.of(1,1,0,0),free=Float32Array.of(0,0,1,1)
  const rest=Float32Array.of(-.04,0,0,.04,0,0,0,.06,0,0,-.06,0)
  const elastic=new TissueElasticity({parts:[part]},[0,1,2,1,0,3],fixed)
  const solve=(v,units=null,draft=false)=>{
    const result=v.slice()
    elastic.solve(result,free,units,draft)
    assert.deepEqual(result.slice(0,6),v.slice(0,6))
    return result
  }
  elastic.bind(rest,[])
  const net=elastic.networks[0]
  assert.equal(net.rest.length,5)
  assert.deepEqual(solve(rest),rest)
  const posed=rest.slice()
  posed[7]+=.02
  const result=solve(posed)
  assert(result[7]<posed[7] && result[7]>rest[7])
  assert(result[10]>rest[10])
  assert(solve(posed,null,true)[7]<posed[7])
  const rotate=v=>v.map((x,i)=>i%3===0 ? .3-v[i+1] : i%3===1 ? v[i-1] : x)
  assert.deepEqual(solve(rotate(rest)),rotate(rest))
  const rotated=solve(rotate(posed)),expected=rotate(result)
  assert(rotated.every((x,i)=>Math.abs(x-expected[i])<1e-7))
  assert.deepEqual(solve(posed),result)
  // Refit at a different size. A passive piece must not inherit an
  // active contraction from an unrelated unit on the same side.
  const large=rest.map(x=>1.5*x)
  const unit={tension:.7,stretch:{length:.8,width:1.25,depth:1}}
  const units={l:{test:unit}}
  elastic.bind(large,[])
  assert.deepEqual(solve(large,units),large)
  const field={coords:new Float32Array(12).fill(.5)}
  elastic.bind(large,[{part,field,reference:{axis:new Vector3(0,1,0)}}])
  const active=solve(large,units)
  assert(active[7]<large[7] && active[10]>large[10])
  assert.deepEqual(solve(large),large)
}

// Crossing a relative half-turn must not flip the blended vertex. Either
// quaternion may also be represented by its negative, with the same shift.
function skinned(angle,sign=1,tiny=0) {
  const q=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),angle)
  if (sign<0) q.set(-q.x,-q.y,-q.z,-q.w)
  const mats=palette([
    {index:0,q:new Quaternion(),shift:new Vector3(.07,0,.02)},
    {index:1,q,shift:new Vector3(-.03,.08,.02)},
    {index:2,q:new Quaternion(0,0,1,0),shift:new Vector3()}
  ])
  const out=[]
  skin([.1,0,.02],out,mats,[0,1,2],[.6,.4,tiny],3)
  return new Vector3().fromArray(out)
}
const half=skinned(Math.PI)
assert(half.distanceTo(new Vector3(.05,.032,.024))<1e-7)
for (const a of [1.2,Math.PI-.13,Math.PI,Math.PI+.13]) {
  assert(skinned(a).distanceTo(skinned(a,-1))<1e-7)
  assert(skinned(a).distanceTo(skinned(a,1,1e-7))<1e-7)
}
assert(skinned(Math.PI-1e-6).distanceTo(skinned(Math.PI+1e-6))<1e-6)

// The skin in front of a passing limb can be closer than the skin
// over the muscle itself. Only the latter should drive the boundary.
const boundary=new SkinLimit(3),muscle=new Float32Array(3)
const bindSkin=new Float32Array([0,0,-.004,0,0,.28])
boundary.reference(bindSkin,muscle,174,{skin:[1,1],muscle:[1]},[1])
const layers=[{start:0,count:1,material:{reach:2}}]
const foldedSkin={attributes:{
  position:{array:[0,0,-.004,0,0,.001]},normal:{array:[0,0,1,0,0,-1]}
}}
boundary.bind(layers,muscle,foldedSkin)
boundary.project(layers,muscle,[1])
assert(Math.abs(muscle[2]+.0055)<1e-7)

// The shortest exit from an interior point on a tilted sheet should
// rotate with the sheet even when the world ray would miss it.
const v=new Float64Array([-.02,-.02,0,.02,-.02,0,.02,.02,0,-.02,.02,0])
const faces=new Uint32Array([0,1,2,0,2,3])
const patch=new ContactSurface({faceStart:0,faceEnd:2},faces,v)
const axis=new Vector3(1,-2,3).normalize()
for (const a of [0,.2,1,1.58,2.1,3]) {
  const q=new Quaternion().setFromAxisAngle(axis,a)
  const posed=v.slice()
  for (let i=0;i<v.length;i+=3) new Vector3().fromArray(v,i).applyQuaternion(q).toArray(posed,i)
  patch.refit(posed)
  const p=new Vector3(.009,-.004,-.002).applyQuaternion(q)
  // The attachment follows the whole triangle under rotation. Its weights
  // must reconstruct the projected point, even between vertices.
  const weights=new Vector3(),projected=new Vector3()
  const face=patch.anchor(p.x,p.y,p.z,weights)
  assert.equal(face,0)
  for (let i=0;i<3;i++) {
    projected.addScaledVector(new Vector3().fromArray(posed,3*faces[face+i]),weights.getComponent(i))
  }
  assert(projected.distanceTo(new Vector3(.009,-.004,0).applyQuaternion(q))<1e-9)
  const d=patch.exit(p.x,p.y,p.z,0).applyQuaternion(q.invert())
  assert(d.distanceTo(new Vector3(0,0,.002))<1e-9)
  assert(patch.exit(0,0,0,.0005).length()<1e-9)
}
// Competing exits on two opposite walls must meet continuously. Extra
// patches force the search through both branches of a refitted tree.
const walls=[],indices=[]
for (const z of [-.06,-.03,-.002,.002,.03,.06]) {
  const base=walls.length/3
  for (let i=0;i<v.length;i+=3) walls.push(v[i],v[i+1],z)
  for (const index of faces) indices.push(base+index)
}
const channel=new ContactSurface({faceStart:0,faceEnd:indices.length/3},indices,walls)
for (const a of [0,.9,2.5]) {
  const q=new Quaternion().setFromAxisAngle(axis,a)
  const origin=new Vector3(.3,.1,-.2)
  const posed=walls.slice()
  for (let i=0;i<posed.length;i+=3) new Vector3().fromArray(walls,i).applyQuaternion(q).add(origin).toArray(posed,i)
  channel.refit(posed)
  function offset(z) {
    const point=new Vector3(.009,-.004,z).applyQuaternion(q).add(origin)
    return channel.exit(point.x,point.y,point.z,0).clone().applyQuaternion(q.clone().invert())
  }
  assert(offset(0).length()<1e-9)
  assert(offset(.000001).distanceTo(offset(-.000001))<.00005)
  assert(offset(.0015).distanceTo(new Vector3(0,0,.0005))<1e-9)
}
// A patch on the other side of a fold is close in space but distant
// along the tissue. Only the first two millimetres here are compliant.
const free=new Float32Array([0,1,1,1])
attachments({start:0,count:4,material:{}},[0,0,0,.002,0,0,.015,0,0,0,.001,0],
  {start:[0,1,3,5,6],adjacent:[1,0,2,1,3,2]},free)
assert.equal(free[0],0)
assert(free[1]>0 && free[1]<1)
assert.equal(free[2],1)
assert.equal(free[3],1)

// Even a coincident but unrelated surface must be ignored.
boundary.reference(new Float32Array(6),new Float32Array(3),174,{skin:[1,2],muscle:[1]},[1])
muscle.fill(0)
boundary.bind(layers,muscle,foldedSkin)
boundary.project(layers,muscle,[1])
assert(Math.abs(muscle[2]+.0055)<1e-7)

const part={faceStart:0,faceEnd:2}
assert.equal(quality([part],faces,v,v).crossed,0)
const isolated=new Uint32Array([0,1,2,3,4,5])
const folded=[0,0,0,1,0,0,0,1,0,.2,.2,-1,.2,.2,1,.3,.4,1]
assert.equal(quality([part],isolated,folded,folded).crossed,1)
const self=new SelfContact([part],isolated)
const marks=new Float32Array(6)
assert.equal(self.mark(part,folded,marks),1)
assert(marks.every(w=>w>0))
assert.equal(new SelfContact([part],faces).mark(part,v,marks),0)

// The same neutral correction must move like both endpoints of a bridge.
// Compare with the actual atlas mapping, including a collar at either end.
{
  const names=['spine_03','upperarm_l','clavicle_l','upperarm_r','thumb_01_l','foot_r']
  const bones=names.map((name,index)=>({name,index,q:new Quaternion(),shift:new Vector3()}))
  const count=bones.length,rig={bones,skinBones:bones}
  const data={bones:names.map(n=>[n]),indices:bones.flatMap(b=>[b.index,0,0,0]),
    weights:bones.flatMap(()=>[1,0,0,0])}
  const surface={count,output:new Float32Array(3*count),edges:[],quads:[]}
  const offset=new Float32Array([.01,0,0,.01,0,0])
  const layer={base:new Float32Array(6),folds:[],binding:{indices:[0,0],weights:[1,1],stride:1},
    links:[0,.4,1,.01,0,0,.5,2,.01,0,0, 3,.4,1,.01,0,0,-.5,2,.01,0,0]}
  const regions=tissueRegions({rig,data,surface},layer)
  const {skin:mask,muscle,drive}=regions
  for (const m of muscle) assert.equal(m,mask[0]|mask[1]|mask[2])
  assert(!(muscle[0]&mask[3]) && mask[4] && mask[5] && mask[4]!==mask[5])
  assert.equal(drive[4]|drive[5],0)
  const fit=new RestShape(rig,regions,layer.base,offset)
  bones[1].q.setFromAxisAngle(new Vector3(0,0,1),1.3)
  bones[2].q.setFromAxisAngle(new Vector3(0,1,0),-.85)
  const expected=offset.slice(),actual=layer.base.slice()
  poseAttachments(layer,rig,expected)
  fit.apply(rig,actual)
  for (let i=0;i<actual.length;i++) assert(Math.abs(expected[i]-actual[i])<1e-8)
}

// Unrelated limbs can collide even if there is no attachment or shared
// region. Discovery moves a deep free sample while ignoring a locked one.
{
  const points=new Float32Array([0,0,0,.05,0,0,0,.05,0,0,0,.05,
    .01,.01,.003,.01,.01,.004,.01,.01,.0005])
  const faces=new Uint32Array([0,2,1,0,1,3,0,3,2,1,2,3,4,5,6])
  const parts=['l','r'].map((side,slot)=>({side,slot,soft:true,start:slot*4,count:slot?3:4,
    faceStart:slot*4,faceEnd:slot?5:4,anchors:[],origin:[],insertion:[],material:{}}))
  const contact=new MuscleContact(parts,faces,{parts:[],mesh:{geometry:{index:{array:[]}}}},
    {parts,base:points,points})
  const delta=new Float32Array(points.length),free=[0,0,0,0,1,0,1]
  contact.project(points,free,delta,[],parts,false)
  assert(delta.every(x=>x===0))
  contact.project(points,free,delta,[],parts,true)
  assert(delta[14]<-.0029)
  assert(delta.subarray(15).every(x=>x===0))
}
console.log('Surface rotation, attachment frames, tissue ownership, contact and self-intersections OK')
