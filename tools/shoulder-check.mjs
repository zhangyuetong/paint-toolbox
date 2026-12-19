// Used by tools/shoulder.py. Input is a list of right-arm unit directions
// in the measured ISB thorax frame. Output is scapular orientation (xyzw)
// and humeral head position in units of each model's half shoulder span.
import {readFileSync} from 'node:fs'
import {Euler, Quaternion, Vector3} from 'three'
import '../assets/figure/body.js'
import {unpack} from '../src/figure/pack.mjs'
import {Rig} from '../src/figure/rig.mjs'
import {morph, newShape} from '../src/figure/shape.mjs'
import {clamp, restPose} from '../src/figure/joints.mjs'

const data=await unpack(globalThis.paintFigure_body)
const rig=new Rig(data,morph(data,newShape()).anchors)
const {clavicle_r:clavicle,upperarm_r:upper,pelvis}=rig.byName
const pose=restPose()
pose.root=pelvis.head.toArray()
const rad=Math.PI/180
const sample=(q,p)=>[q.z,q.y,-q.x,q.w,p.z/(-upper.head.x),p.y/(-upper.head.x),p.x/upper.head.x]

function current([front,up,right]) {
  pose.angles.upperarm_r=[Math.atan2(front,-up)/rad,Math.asin(clamp(right,-1,1))/rad,0]
  rig.forward(pose,true)
  const dir=new Vector3(0,-1,0).applyQuaternion(upper.frame)
  if (dir.distanceTo(new Vector3(-right,up,front))>1e-6) throw Error('Direction mismatch')
  return sample(clavicle.shoulder.blade.q,upper.pos)
}

// fc8bb42 kept the scapula fixed to the MPFB clavicle at every elevation.
function original([front,up]) {
  const angle=Math.acos(clamp(-up,-1,1))/rad
  const lift=clamp((angle-42)*.205,0,26)
  const q=new Quaternion().setFromEuler(new Euler(0,front*10*rad,-lift*rad))
  return sample(q,upper.head.clone().sub(clavicle.head).applyQuaternion(q).add(clavicle.head))
}

const trials=JSON.parse(readFileSync(0,'utf8'))
process.stdout.write(JSON.stringify(trials.map(path=>({
  original:path.map(original),current:path.map(current)
}))))
