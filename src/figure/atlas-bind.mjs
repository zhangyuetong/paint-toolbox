import {Matrix4, Quaternion, Vector3} from 'three'
import {clamp, fingers} from './joints.mjs'
import {muscles} from './mechanics.mjs'

// BodyParts3D measures in mm with straight arms and palms forward. MPFB
// uses a bent A-pose. Map landmarks to *this* body's bind coordinates,
// then use the same motion palette as the surface. Only lateral parts mirror.
const smooth = (v,a,b) => {
  const t = clamp((v-a)/(b-a),0,1)
  return t*t*(3-2*t)
}
const lerp = (a,b,t) => a+(b-a)*t
const Y = new Vector3(0,1,0)

function axes(start,end) {
  const y = start.clone().sub(end).normalize()
  const x = new Vector3(y.y,-y.x,0).normalize()
  const z = new Vector3().crossVectors(x,y)
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x,y,z)).invert()
}

const source = {
  arm:[[166,1313,76],[214,1037,73]],
  fore:[[214,1037,73],[253,808,114]],
  thigh:[[91,812,80],[75,372,80]],
  shin:[[75,372,80],[72,-6,73]]
}
const boneNames = {arm:'upperarm',fore:'lowerarm',thigh:'thigh',shin:'calf'}
const activity = {
  '肱二头肌':'biceps', '肱肌':'biceps', '肱三头肌':'triceps', '三角肌':'deltoid',
  '股直肌':'quadriceps', '股内侧肌':'quadriceps', '股外侧肌':'quadriceps', '股中间肌':'quadriceps',
  '股二头肌':'hamstrings', '半腱肌':'hamstrings', '半膜肌':'hamstrings', '腓肠肌':'calves'
}

// Region-specific bulk on the atlas follows the same controls as the cast.
// Offsets fade toward attachments, leaving the rigid bones untouched.
function sizeControl(part) {
  if (part.activity) return muscles[part.activity].size+part.side
  if (part.space==='forearm') return 'forearmMuscle'+part.side
  if (part.space==='pec') return 'pecs'
  if (part.space==='lat') return 'back'
  if (part.label==='腹直肌') return 'abs'
  if (part.label.startsWith('臀')) return 'glutes'
}

function trunkRelief(key,shape,p,out) {
  const x=Math.abs(p.x), y=p.y, sign=Math.sign(p.x)
  const amount=shape.height/174*(shape[key]*.00013+(shape.muscle-55)*.000107)
  if (key==='pecs') {
    out.z+=amount*smooth(x,5,50)*(1-smooth(x,110,167))*smooth(y,1135,1208)*(1-smooth(y,1280,1340))
  } else if (key==='back') {
    out.z-=amount*smooth(y,885,1050)*(1-smooth(y,1160,1260))*smooth(x,8,82)
  } else if (key==='abs') {
    out.z+=amount*.58*smooth(y,810,945)*(1-smooth(y,1130,1188))
  } else if (key==='glutes') {
    const t=amount*smooth(y,617,730)*(1-smooth(y,818,945))
    out.z-=t*(1-smooth(p.z,-15,46))
    out.x+=sign*t*smooth(x,77,144)
  }
}

function limbMap(rig,shape,side,soft) {
  const sign = side==='r' ? -1 : 1
  const maps = {}
  for (const [id,[p0,p1]] of Object.entries(source)) {
    const mirror = p => new Vector3(sign*p[0],p[1],p[2])
    const a = mirror(p0), b = mirror(p1)
    const bone = rig.byName[boneNames[id]+'_'+side]
    const inv = axes(a,b), length = a.distanceTo(b)
    const regional = shape[({arm:'biceps',fore:'forearmMuscle',thigh:'quadriceps',shin:'calves'})[id]+side]
    const radius = (soft ? .94+.0028*(shape.muscle-55)+.0017*regional : .93)*shape.height/174000
    const q = new Quaternion()
    maps[id] = (point,out) => {
      out.copy(point).sub(a).applyQuaternion(inv)
      const t = -out.y/length
      if (id==='fore' && soft) out.applyQuaternion(q.setFromAxisAngle(Y,-1.47*sign*smooth(t,.05,1)))
      out.x*=radius
      out.z*=radius
      out.y = -t*bone.length
      out.applyQuaternion(bone.bind).add(bone.head)
      return bone.index
    }
  }
  const foot = rig.byName['foot_'+side], toe = rig.byName['ball_'+side]
  const angle = new Quaternion().setFromAxisAngle(Y,-sign*.31)
  const footScale = foot.length/.133
  const sole = (p,out) => {
    out.set(p.x-72*sign,p.y+6,p.z-73).applyQuaternion(angle)
    out.x*=.00087*footScale
    out.y*=.00091*footScale
    out.z*=.00098*footScale
    out.add(foot.head)
    return foot.index
  }
  maps.foot = sole
  maps.toe = (p,out) => {
    sole(p,out)
    return toe.index
  }
  const hand = rig.byName['hand_'+side]
  const palmScale = rig.byName['middle_01_'+side].head.distanceTo(hand.head)/91
  maps.hand = (p,out) => {
    const dist = 808-p.y
    out.set(-sign*(p.z-114-.21*dist)*.78,-dist,(sign*p.x-253-.11*dist)*.83)
      .multiplyScalar(palmScale).applyQuaternion(hand.bind).add(hand.head)
    return hand.index
  }
  return maps
}

function torsoMap(rig,shape) {
  const a = rig.anchors
  const s = shape.height/174
  const hip = a['l-upper-leg'], shoulder = a['l-shoulder']
  const pelvis = (hip.x-a['r-upper-leg'].x)/.212
  const chest = (shoulder.x-a['r-shoulder'].x)/.358
  const skull = (a['head-2'].y-a.head.y)/.156
  const headWidth = (a['l-eye'].x-a['r-eye'].x)/.060
  const depth = s*(1+shape.chestDepth*.0016)
  // source height and sagittal center; target height, depth, transverse and AP scales
  const levels = [
    [670,81,hip.y-.142*s, hip.z,1.05*pelvis,.94*s],
    [812,80,hip.y,hip.z,1.03*pelvis,.91*s],
    [909,97,a['spine-4'].y, a['spine-4'].z+.049*s, .98*pelvis,.94*s],
    [990,105,a['spine-3'].y, a['spine-3'].z+.049*s, .47*(pelvis+chest),.87*depth],
    [1075,110,a['spine-2'].y, a['spine-2'].z+.047*s, .91*chest,.88*depth],
    [1220,102,a['spine-1'].y, a['spine-1'].z+.044*s, .97*chest,.88*depth],
    [1313,76,shoulder.y,shoulder.z, 1.05*chest,.91*depth],
    [1380,80,a.neck.y-.016*s,a.neck.z+.007*s, .99*s, .85*s],
    [1492,77,a.head.y,a.head.z, .95*headWidth, .95*skull],
    [1660,77,a.head.y+.168*skull,a.head.z, .95*headWidth, .95*skull]
  ]
  return (p,out) => {
    let i = 1
    while (i<levels.length-1 && p.y>levels[i][0]) i++
    const low=levels[i-1], high=levels[i]
    const u=(p.y-low[0])/(high[0]-low[0])
    const at = j => lerp(low[j],high[j],u)
    out.set(p.x*at(4)*.001,at(2),at(3)+(p.z-at(1))*at(5)*.001)
  }
}

function digitMap(points, part, rig, hand) {
  const {start,count,space,side} = part
  const digit = fingers[Number(space[5])], n=Number(space[6])
  const a=new Vector3(), b=new Vector3(), tmp=new Vector3()
  let lo=Infinity, hi=-Infinity, na=0, nb=0
  for (let i=start; i<start+count; i++) {
    const h = points[i*3+1]
    lo = Math.min(lo,h); hi = Math.max(hi,h)
  }
  for (let i=start; i<start+count; i++) {
    tmp.fromArray(points,i*3)
    if (tmp.y>=hi-.14*(hi-lo)) {a.add(tmp); na++}
    if (tmp.y<=lo+.14*(hi-lo)) {b.add(tmp); nb++}
  }
  a.divideScalar(na)
  b.divideScalar(nb)
  const bone = rig.byName[digit+'_0'+(n||1)+'_'+side]
  const first = bone.head.clone(), last = bone.tail.clone()
  if (!n) {
    hand(a,first)
    last.copy(bone.head)
  }
  const q = new Quaternion().setFromUnitVectors(b.clone().sub(a).normalize(),last.clone().sub(first).normalize())
  const scale = .87*last.distanceTo(first)/a.distanceTo(b)
  const offset=first.lerp(last,.5)
  const mid=a.lerp(b,.5)
  const index=n?bone.index:rig.byName['hand_'+side].index
  return (p,out) => {
    out.copy(p).sub(mid).applyQuaternion(q).multiplyScalar(scale).add(offset)
    return index
  }
}

// Give each rigid piece one blend of the frames influencing its center.
// Disks and cartilage are allowed to deform. Forearm shafts additionally
// need two different orientations for pronation and supination.
function rigidPiece(layer,part,rig) {
  const {indices,weights,base,points}=layer
  const {start,count,space,side}=part
  if (part.label==='椎间盘'||part.label==='肋软骨') return
  const mix=new Map()
  for (let j=start*2;j<(start+count)*2;j++) {
    if (weights[j]) mix.set(indices[j],(mix.get(indices[j])||0)+weights[j])
  }
  if (mix.size>1) {
    const [first,second]=[...mix].sort((a,b)=>b[1]-a[1])
    const primary=first[1]/(first[1]+second[1])
    for (let i=start;i<start+count;i++) {
      indices[2*i]=first[0]
      indices[2*i+1]=second[0]
      weights[2*i]=primary
      weights[2*i+1]=1-primary
    }
  }
  if (space!=='fore') return
  const bone=rig.byName['lowerarm_'+side]
  const from=new Vector3(), to=new Vector3(), p=new Vector3()
  let n=0,m=0
  for (let i=start;i<start+count;i++) {
    const y=points[i*3+1]
    p.fromArray(base,i*3)
    if (y>1014) {from.add(p);n++}
    if (y<829) {to.add(p);m++}
  }
  from.divideScalar(n)
  to.divideScalar(m)
  const turn=bone.bind.clone().multiply(new Quaternion().setFromAxisAngle(Y,side==='l'?-1.47:1.47))
    .multiply(bone.inverse)
  const wrist=to.clone().sub(bone.head).applyQuaternion(turn).add(bone.head)
  part.forearm={from,axis:to.sub(from).normalize(),wrist,bone,turn}
}

// Keep both proximal ends at the hinge and aim the distal ends at the
// turning wrist. Only the radius rolls around its own shaft. The length of
// the bone wins over an exact fit to the simplified wrist frame.
export function poseForearm(part,base,dst) {
  const {from,axis,wrist,bone,turn}=part.forearm
  const {swing}=bone
  const a=from.clone().applyQuaternion(swing.q).add(swing.shift)
  const ray=wrist.clone().applyQuaternion(bone.q).add(bone.shift).sub(a).normalize()
  const rotation=part.label==='桡骨' ? bone.q.clone().multiply(turn) : swing.q.clone()
  rotation.premultiply(new Quaternion().setFromUnitVectors(axis.clone().applyQuaternion(rotation),ray))
  const p=new Vector3()
  for (let i=part.start;i<part.start+part.count;i++) {
    p.fromArray(base,3*i).sub(from).applyQuaternion(rotation).add(a).toArray(dst,3*i)
  }
}

export function bindAtlas(layer,model,shape) {
  const {rig} = model
  const {points,base,weights,indices,parts,soft} = layer
  const torso = torsoMap(rig,shape)
  const limbs = {l:limbMap(rig,shape,'l',soft), r:limbMap(rig,shape,'r',soft)}
  const id = name => rig.byName[name].index
  const p=new Vector3(), out=new Vector3(), extra=new Vector3()
  const spine = ['pelvis','spine_01','spine_02','spine_03','neck_01','head'].map(id)
  const zones = [[876,954],[951,1024],[1010,1110],[1348,1408],[1439,1484]]
  for (const part of parts) {
    const {start,count,space,side} = part
    const maps = limbs[side || 'l']
    const digit = space.startsWith('digit') && digitMap(points,part,rig,maps.hand)
    const collar = id('clavicle_'+(side||'l'))
    const activate = activity[part.label]
    part.activity = activate
    part.size = sizeControl(part)
    const region = muscles[activate]
    const bone = region && rig.byName[region.part+'_'+side]
    const forces = []
    const freq = new Map()
    for (let i=start; i<start+count; i++) {
      p.fromArray(points,3*i)
      const x=Math.abs(p.x), y=p.y
      let first, second, w=0
      if (digit) first=digit(p,out)
      else if (maps[space]) first=maps[space](p,out)
      else if (space==='patella') {
        first=maps.thigh(p,out)
        second=maps.shin(p,extra)
        w=.5
      } else if (space==='biceps'||space==='forearm') {
        if (y<864) {
          first=maps.fore(p,out)
          second=maps.hand(p,extra)
          w=1-smooth(y,780,864)
        } else if (y>1275) {
          first=maps.arm(p,out)
          torso(p,extra)
          second=collar
          w=smooth(y,1275,1330)
        } else {
          first=maps.fore(p,out)
          second=maps.arm(p,extra)
          w=smooth(y,988,1095)
        }
      } else if (space==='leg'||space==='hip'||space==='glute') {
        if (y>665) {
          first=maps.thigh(p,out)
          torso(p,extra)
          second=spine[0]
          w=smooth(y,space==='glute'?674:708,space==='glute'?825:845)
        } else if (y<66) {
          first=maps.shin(p,out)
          second=maps.foot(p,extra)
          w=1-smooth(y,-30,63)
        } else {
          first=maps.shin(p,out)
          second=maps.thigh(p,extra)
          w=smooth(y,312,424)
        }
      } else {
        torso(p,out)
        if (space==='skull') first=spine[5]
        else if (space==='collar') first=collar
        else if (space==='pelvis') first=spine[0]
        else if (space==='chest') first=spine[3]
        else if (space==='trunk'||space==='trap'||space==='lat') {
          let k=0
          while (k<zones.length && y>zones[k][1]) k++
          first=spine[k]
          if (k<zones.length) {
            w=smooth(y,...zones[k])
            second=spine[k+1]
            extra.copy(out)
          }
          if (space==='trap' && x>48) {
            second=collar
            extra.copy(out)
            w=smooth(x,48,140)
          }
          if (space==='lat' && y>1150) {
            second=maps.arm(p,extra)
            w=smooth(y,1150,1265)*smooth(x,80,165)
          }
        } else {
          first = space==='pec' ? spine[3] : collar
          second = maps.arm(p,extra)
          if (space==='deltoid') w=smooth(x,120,192)*(.2+.8*(1-smooth(y,1220,1350)))
          else if (space==='cuff') w=smooth(x,112,171)
          else if (space==='pec') w=smooth(x,98,184)
          else throw Error('未定义解剖绑定 '+space)
        }
      }
      if (w>0) out.lerp(extra,w)
      const high=w>.5?second:first
      freq.set(high,(freq.get(high)||0)+1)
      indices[i*2]=high
      indices[i*2+1]=w>.5?first:(second??first)
      weights[i*2]=Math.max(w,1-w)
      weights[i*2+1]=Math.min(w,1-w)
      if (activate) {
        extra.copy(out).sub(bone.head).applyQuaternion(bone.inverse)
        const t=-extra.y/bone.length
        const amount=clamp(1-((t-region.center)/region.width)**2,0,1)
        extra.y=0
        extra.multiplyScalar(amount).applyQuaternion(bone.bind)
        out.addScaledVector(extra,.0025*shape[part.size])
        extra.multiplyScalar(.17)
        forces.push(extra.x,extra.y,extra.z)
      } else if (part.size && space!=='forearm') trunkRelief(part.size,shape,p,out)
      out.toArray(base,3*i)
    }
    part.joint=region ? region.joint+'_'+side : rig.bones[Array.from(freq).sort((a,b)=>b[1]-a[1])[0][0]].name
    if (activate) part.forces=Float32Array.from(forces)
    if (!soft) rigidPiece(layer,part,rig)
  }
}
