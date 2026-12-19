// Angles are in anatomical directions on BOTH sides, in degrees.
// Limits are soft artistic ranges, not a medical range-of-motion chart.
export const sides = ['l','r']
export const fingers = ['thumb', 'index', 'middle', 'ring', 'pinky']
export const sideOf = name => name.endsWith('_l') ? 'l' : name.endsWith('_r') ? 'r' : ''
export const sideSign = name => sideOf(name) === 'r' ? -1 : 1
export const otherSide = name => name.replace(/_[lr]$/, sideOf(name) === 'l' ? '_r' : '_l')
export const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
export const joints = {}
export const isHand=id=>id.startsWith('hand_') || !!joints[id].digit
// Component, sign and Euler order describe the same motion in the
// inspector, FK, inverse control mapping and load calculations.
const axis=(label,from,to,component,sign=1)=>({label,from,to,component,sign})
function center(id,title,pitch,yaw,lean) {
  joints[id]={title,region:'躯干与头颈',order:'YXZ',axes:[
    axis('前后倾',...pitch,'x'), axis('左右转',-yaw,yaw,'y'), axis('侧倾',-lean,lean,'z',-1)
  ]}
}
center('pelvis', '骨盆', [-180,180], 180, 180)
center('spine_01', '腰椎下段', [-24,36], 23, 23)
center('spine_02', '腰椎上段', [-20,28], 20, 20)
center('spine_03', '胸椎', [-32,38], 36, 30)
center('neck_01', '颈部', [-42,44], 52, 34)
center('head', '头部', [-48,48], 52, 35)

export const chains = {}
for (const s of sides) {
  const prefix = s === 'l' ? '左' : '右'
  const sign=s==='l'?1:-1
  function add(id,title,region,order,...axes) {
    joints[id+'_'+s]={title:prefix+title,region:prefix+region,order,axes}
  }
  add('clavicle','锁骨','上肢','YXZ',axis('耸肩',-16,32,'z',sign),axis('前伸',-22,33,'y',-sign))
  add('upperarm','肩关节','上肢','XZY',axis('前举',-72,180,'x',-1),axis('外展',-42,180,'z',sign),axis('外旋',-115,125,'y',sign))
  add('lowerarm','肘关节','上肢','XZY',axis('屈肘',0,149,'x',-1),axis('旋前 − / 旋后 +',-110,110,'y',sign))
  add('hand','腕关节','上肢','YXZ',axis('掌屈',-74,82,'z',-sign),axis('桡偏',-42,32,'x',-1))
  add('thigh','髋关节','下肢','XZY',axis('前屈',-42,145,'x',-1),axis('外展',-36,95,'z',sign),axis('外旋',-58,82,'y',sign))
  add('calf','膝关节','下肢','XZY',axis('屈膝',0,152,'x'),axis('小腿外旋',-24,28,'y',sign))
  add('foot','踝关节','下肢','YXZ',axis('绷脚',-42,67,'x'),axis('内翻 − / 外翻 +',-25,38,'z',sign),axis('脚尖外转',-35,42,'y',sign))
  add('ball','脚趾','下肢','XYZ',axis('趾屈',-68,38,'x'))
  for (const [index,finger] of fingers.entries()) {
    const name=['拇指','食指','中指','无名指','小指'][index]
    const thumb=finger==='thumb'
    const bend=(label,min,max)=>thumb?axis(label,min,max,'x'):axis(label,min,max,'z',-sign)
    const spread=thumb?axis('侧摆',-30,30,'z',sign):axis('侧摆',-30,30,'x',-1)
    add(finger+'_01',name+(thumb?' · 腕掌':' · 根'),'手指','XYZ',bend(thumb?'对掌':'弯曲',-26,thumb?68:92),spread)
    add(finger+'_02',name+(thumb?' · 掌指':' · 中'),'手指','XYZ',bend('弯曲',-12,thumb?65:108))
    add(finger+'_03',name+(thumb?' · 指间':' · 末'),'手指','XYZ',bend('弯曲',-16,thumb?78:82))
    for (let n=1;n<=3;n++) joints[finger+'_0'+n+'_'+s].digit=index+1
  }
  for (const arm of [true,false]) {
    const [top, mid, end] = (arm ? ['upperarm','lowerarm','hand'] : ['thigh','calf','foot'])
      .map(id => id+'_'+s)
    chains[end] = {top, mid, end, arm, sign}
  }
}

export function rangeFor(id, i, limited) {
  const {from, to} = joints[id].axes[i]
  return limited ? [from,to] : [-180,180]
}

export function restPose() {
  const angles = {}
  for (const [id, joint] of Object.entries(joints)) {
    angles[id] = joint.axes.map(() => 0)
  }
  return {angles, root:[0,.92,0], pins:{}}
}

export function limitPose(pose) {
  for (const [id, values] of Object.entries(pose.angles)) {
    for (let i = 0; i < values.length; i++) values[i] = clamp(values[i], ...rangeFor(id, i, true))
  }
}

export function mirrorPose(pose) {
  const flipped = restPose()
  flipped.root = [-pose.root[0], pose.root[1], pose.root[2]]
  for (const [name, values] of Object.entries(pose.angles)) {
    if (sideOf(name)) flipped.angles[otherSide(name)] = [...values]
    else flipped.angles[name] = [values[0], -values[1], -values[2]]
  }
  for (const [name, {point, frame}] of Object.entries(pose.pins)) {
    flipped.pins[otherSide(name)] = {
      point:[-point[0],point[1],point[2]], frame:[frame[0],-frame[1],-frame[2],frame[3]]
    }
  }
  return flipped
}

// Each finger row holds the three flexion angles followed by the spread.
export const handPoses = {
  '放松':[[1,10,3,10],[14,16,9,2],[18,21,11,0],[21,26,14,-3],[25,30,16,-7]],
  '张开':[[-18,4,0,18],[0,0,0,14],[0,0,0,2],[0,0,0,-7],[-2,0,0,-19]],
  '握拳':[[9,23,36,-8],[62,81,59,-3],[67,72,63,0],[66,78,63,1],[66,78,58,4]],
  '指向':[[12,25,33,-8],[0,0,0,3],[64,72,62,0],[64,78,60,1],[66,75,55,4]],
  '捏合':[[5,14,35,-4],[43,53,36,1],[27,48,24,-2],[32,59,22,-6],[35,62,25,-10]]
}
export function setHand(pose, side, preset) {
  for (const [i, [a,b,c,spread]] of handPoses[preset].entries()) {
    const name = fingers[i]
    pose.angles[name+'_01_'+side] = [a,spread]
    pose.angles[name+'_02_'+side] = [b]
    pose.angles[name+'_03_'+side] = [c]
  }
}
