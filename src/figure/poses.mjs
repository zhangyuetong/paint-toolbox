import {restPose, setHand} from './joints.mjs'

// Named studies in the same editable DOFs as the inspector. Arrays run
// proximal to distal: shoulder/elbow/wrist, hip/knee/ankle/toes.
function study(title, group, view, {trunk=[], left=[], right=[], legL=[], legR=[],
                                   hands=['放松','放松'], plant=false}) {
  const make = () => {
    const pose = restPose()
    const fill = (ids, rows) => rows.forEach((values,i) => {
      if (!values) return
      for (const [k,angle] of values.entries()) pose.angles[ids[i]][k] = angle
    })
    fill(['pelvis','spine_01','spine_02','spine_03','neck_01','head'],trunk)
    for (const [side,arm,leg,hand] of [['l',left,legL,hands[0]],['r',right,legR,hands[1]]]) {
      fill(['upperarm','lowerarm','hand','clavicle'].map(v => v+'_'+side),arm)
      fill(['thigh','calf','foot','ball'].map(v => v+'_'+side),leg)
      setHand(pose,side,hand)
    }
    return pose
  }
  return {title,group,view,make,plant}
}

const relaxed = [[-5,14,-12],[13,5],[1,0]]
const straight = [[0,7],[4]]
const t = [[0,90],[0,-75]]
const raised = [[154,19,14],[14,-4],[0,12]]
const loose = [[4,5,6],[9],[-5]]
const seat = [[88,9,5],[90],[-2]]
const squat = [[110,18,8],[133],[-29]]
const fist = ['握拳','握拳']
const open = ['张开','张开']

export const studies = [
  study('自然站立','站立',[24,5],{
    trunk:[[1,-7,4],[-3,1,-3],[0,3,-2],[1,10,-5],[-2,-7,1],[4,-13,1]],
    left:[[-9,16,-22],[22,3],[5,-4]], right:relaxed,
    legL:[[12,7,11],[21],[-9]], legR:[[-3,-1,3],[2],[-5]], plant:true
  }),
  study('标准站姿','站立',[0,1],{
    left:straight, right:straight, legL:[[0,0,5]],legR:[[0,0,5]], plant:true
  }),
  study('平举双臂','站立',[0,0],{
    left:t,right:t, hands:open
  }),
  study('回眸','站立',[-138,8],{
    trunk:[[3,8,4],[-6,4,0],[-3,8,-3],[6,22,1],[7,27,-3],[1,36,-9]],
    left:[[-13,17,-29],[28,-18],[10]], right:[[8,18,-6],[28,-13]],
    legL:[[-3,4,12],[3],[-5]], legR:[[17,-1,15],[33],[5],[-12]]
  }),
  study('舒展','站立',[-18,7],{
    trunk:[[-4,5,8],[0,3,-7],[0,2,-9],[-7,12,-10],[-6,1,0],[-9,-24,3]],
    left:raised, right:[[120,65,-20],[50,-20],[-18]], hands:open,
    legL:loose, legR:[[5,16,19],[3],[6]], plant:true
  }),
  study('侧平衡','站立',[46,8],{
    trunk:[[9,0,-9],[5,0,6],[5,0,7],[6,0,3],[-10,8],[-12,15]],
    left:[[3,91],[7,-91]],right:[[-5,82],[8,-72]], hands:open,
    legL:[[-35,46,34],[57],[44]],legR:[[12,-2,2],[5],[-4,12]]
  }),
  study('向前走','动态',[-45,6],{
    trunk:[[3,9,2],[0,-6,-2],[0,-6],[2,-9,3],[-3,5],[0,8]],
    left:[[-26,10,-9],[16]],right:[[15,10,-16],[23]],
    legL:[[27,2,6],[8],[-16]],legR:[[-18,6,4],[16],[7],[-45]]
  }),
  study('疾跑','动态',[-55,6],{
    trunk:[[15,9,2],[4,-6],[4,-7,4],[3,-15,0],[-12,5],[-10,12]],
    left:[[-44,18,16],[97,-5]],right:[[67,16,-19],[95,-7]],hands:fist,
    legL:[[77,-1,7],[71],[-5]],legR:[[-26,7,1],[61],[30]]
  }),
  study('拳击','动态',[20,4],{
    trunk:[[7,-14,4],[6,13,-5],[4,15],[7,13],[4,-3],[-13,-6]],
    left:[[58,15,-26],[116,5],[2]],right:[[107,6,-2],[15,-78]],hands:fist,
    legL:[[9,25,18],[36],[3]],legR:[[42,9,-8],[39],[-10]],plant:true
  }),
  study('起跳','动态',[38,-12],{
    trunk:[[-10,-14,6],[-5,7,-4],[0,8,0],[-5,12,-4],[-11,10],[-15,-8]],
    left:[[136,19,20],[14,-7],[-6]],right:[[-39,61,6],[24,-44],[4]],hands:open,
    legL:[[-17,13,6],[87],[47]],legR:[[55,12,9],[100],[46]]
  }),
  study('深蹲','动态',[31,9],{
    trunk:[[23,0,0],[7],[4],[1],[-15],[-12]],
    left:[[114,9,-8],[13,-48]],right:[[114,9,-8],[13,-48]],
    legL:squat,legR:squat,plant:true
  }),
  study('弓步','动态',[-48,7],{
    trunk:[[3,10],[5,-5],[1,-4],[5,-12],[-8,5],[-5,9]],
    left:[[73,13,-15],[20,8]],right:[[-30,62,12],[28,-43]],
    legL:[[83,10,1],[85],[-2]],legR:[[-40,11,18],[33],[11],[-53]]
  }),
  study('端坐','坐卧',[26,11],{
    trunk:[[2],[-5],[0],[7],[-4],[5]],
    left:[[8,12,-18],[84, -58],[8]],right:[[8,12,-18],[84,-58],[8]],
    legL:seat,legR:seat,plant:true
  }),
  study('席地而坐','坐卧',[-23,12],{
    trunk:[[-20,9],[6,-4],[3],[5,0,-2],[11,-17],[15,-15]],
    left:[[-37,14,-16],[14,-42],[-69,4]],right:[[-42,23,-16],[14,-38],[-69,4]],
    legL:[[117,12,18],[103],[9]],legR:[[77,17,32],[22],[13]]
  }),
  study('单膝跪地','坐卧',[34,12],{
    trunk:[[7,1,0],[4,8,4],[1,3],[4,15],[-6,-7],[1,-14]],
    left:[[14,17,-22],[61,-55],[8]],right:[[-19,14],[20,-6]],
    legL:[[100.5,17,8],[76],[3.5]],legR:[[.5,10,5],[88],[48]]
  }),
  study('跪坐','坐卧',[28,12],{
    trunk:[[-4],[-4],[5],[5],[2],[9]],
    left:[[5,14,-14],[42,-52],[-10]],right:[[5,14,-14],[42,-52],[-10]],
    legL:[[54,8,8],[149],[54]],legR:[[54,8,8],[149],[54]]
  }),
  study('仰卧','坐卧',[58,30],{
    trunk:[[-90],[0],[-1],[1],[1,4],[-2,24]],
    left:[[-13,35,10],[14,54]], right:[[-16,21,15],[21,55]],
    legL:[[2,7,13],[8.5],[13]],legR:[[3,9,18],[10],[21]]
  }),
  study('侧卧','坐卧',[14,25],{
    trunk:[[-2,0,-90],[1,3],[3],[5,9,3],[8,9,5],[3,-9,4]],
    left:[[15,12,-8],[59,-46],[12]],right:[[162,8,0],[43,7],[2]],
    legL:[[56,-10,1],[83],[17]],legR:[[16,3,6.5],[38],[25]]
  })
]

// Plant a pair of soles without scaling the leg bones. Preserve the authored
// stance in X/Z and bend the longer reach. The ankle's yaw stays editable.
export function plantFeet(model, state) {
  const {rig} = model
  const {pose,settings} = state
  const feet = ['foot_l','foot_r'].map(id => rig.byName[id])
  const plane = Math.max(...feet.map(b => b.pos.y))
  for (const foot of feet) {
    const target = foot.pos.clone().setY(plane)
    rig.reach(pose,foot.name,target,settings)
    const yaw = Math.atan2(foot.tip.x-foot.pos.x,foot.tip.z-foot.pos.z)
    const world = foot.frame.clone().set(0,Math.sin(yaw/2),0,Math.cos(yaw/2))
    rig.orientEnd(pose,foot.name,world,settings.limits)
  }
  model.update(state)
}
