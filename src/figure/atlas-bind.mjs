import {Matrix4, Quaternion, Vector3} from 'three'
import {clamp, fingers, joints} from './joints.mjs'
import {palmPoint,palmTurn} from './rig.mjs'
import {lowerRibHeight} from './stature.mjs'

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
  arm:[[163,1316,76],[214,1037,73]],
  fore:[[214,1037,73],[253,808,114]],
  thigh:[[87,812,79],[74,389,70]],
  shin:[[74,389,70],[72,-6,73]]
}
const acromion=[142.3,1345.5,64.6]
const boneNames = {arm:'upperarm',fore:'lowerarm',thigh:'thigh',shin:'calf'}
// Region-specific bulk on the atlas follows the same controls as the cast.
// Offsets fade toward attachments, leaving the rigid bones untouched.
function sizeControl(part) {
  if (part.material?.field) return part.material.field.size+part.side
  if (part.space==='forearm') return 'forearmMuscle'+part.side
  if (part.space==='pec') return 'pecs'
  if (part.space==='lat') return 'back'
  if (part.space==='wall') return 'abs'
  if (part.label.startsWith('臀')) return 'glutes'
}

// For a structure crossing a joint, offer the control that demonstrates
// the action. The frame with the most vertices is often the fixed end.
function control(part,fallback) {
  const {label,space,side}=part
  const unit=part.material?.unit
  if (unit) {
    const {joint}=unit.parameters
    return joints[joint] ? joint : joint+'_'+side
  }
  if (space==='subclavian') return 'clavicle_'+side
  if (space==='hip') return 'thigh_'+side
  if (space==='neck' || ['颈椎','颈后肌群','舌骨'].includes(label)) return 'neck_01'
  if (space==='wall' || label==='腰方肌') return 'spine_02'
  return fallback
}

function trunkRelief(key,shape,p,out,scale=1) {
  const x=Math.abs(p.x), y=p.y, sign=Math.sign(p.x)
  const unit=scale*shape.height/174
  const tone=unit*shape[key]*.00013
  const bulk=unit*(shape.muscle-55)*.000107
  const amount=tone+bulk
  if (key==='pecs') {
    out.z+=amount*smooth(x,5,50)*(1-smooth(x,110,167))*smooth(y,1135,1208)*(1-smooth(y,1280,1340))
  } else if (key==='back') {
    out.z-=amount*smooth(y,885,1050)*(1-smooth(y,1160,1260))*smooth(x,8,82)
  } else if (key==='abs') {
    // The rectus is enclosed by aponeuroses from the flat muscles.
    // Move the wall together in source coordinates. Two touching points
    // must receive the same displacement, regardless of the mesh ID.
    out.z+=amount*.58*(1-smooth(x,48,95))*smooth(p.z,120,162)
  } else if (key==='glutes') {
    // MPFB pelvis-tone mostly raises/lowers the prominence. Use posterior
    // shear for tone, keeping radial expansion tied to overall muscularity.
    // Attachment blending and the envelope can still change final volume.
    out.y+=tone*(1-smooth(p.z,-15,46))
    const t=bulk*smooth(y,617,730)*(1-smooth(y,818,945))
    out.z-=t*(1-smooth(p.z,-15,46))
    out.x+=sign*t*smooth(x,77,144)
  }
}

function limbMap(rig,shape,side,soft) {
  const sign = side==='r' ? -1 : 1
  const maps = {}
  const {shoulder}=rig.byName['clavicle_'+side]
  // Joint centres in the atlas. AC and SC use the midpoints of the closest
  // articular surfaces. The proximal humeral cap fits a sphere centred at H.
  const sc=new Vector3(15.2*sign,1314.7,136.5)
  const ac=new Vector3(...acromion)
  ac.x*=sign
  const h=new Vector3(163*sign,1316,76)
  const shaft=ac.clone().sub(sc)
  const ratio=shoulder.length/shaft.length()
  const collar=new Quaternion().setFromUnitVectors(shaft.normalize(),shoulder.axis)
  const scale=shoulder.socket.clone().divide(h.clone().sub(ac))
  maps.collar=(p,out)=>{
    out.copy(p).sub(sc).multiplyScalar(ratio).applyQuaternion(collar).add(shoulder.sc)
    return shoulder.collar.index
  }
  maps.scapula=(p,out)=>{
    out.copy(p).sub(h).multiply(scale).add(shoulder.head)
    return shoulder.blade.index
  }
  for (const [id,[p0,p1]] of Object.entries(source)) {
    const mirror = p => new Vector3(sign*p[0],p[1],p[2])
    const a = mirror(p0), b = mirror(p1)
    const bone = rig.byName[boneNames[id]+'_'+side]
    const inv = axes(a,b), length = a.distanceTo(b)
    const regional = shape[({arm:'biceps',fore:'forearmMuscle',thigh:'quadriceps',shin:'calves'})[id]+side]
    const core=.93*shape.height/174000
    const bulk = soft ? (.94+.0028*(shape.muscle-55)+.0017*regional)*shape.height/174000 : core
    const q = new Quaternion()
    maps[id] = (point,out,anchored=0) => {
      out.copy(point).sub(a).applyQuaternion(inv)
      const t = -out.y/length
      if (id==='fore' && soft) out.applyQuaternion(q.setFromAxisAngle(Y,-palmTurn*sign*smooth(t,.05,1)))
      // A tendon attached to the humerus must not move away from it when
      // the user enlarges the surrounding upper arm muscles.
      const radius=lerp(bulk,core,anchored)
      out.x*=radius
      out.z*=radius
      out.y = -t*bone.length
      out.applyQuaternion(bone.bind).add(bone.head)
      return bone.index
    }
  }
  const foot = rig.byName['foot_'+side], toe = rig.byName['ball_'+side]
  // Align the ankle with the middle metatarsophalangeal (MTP) joint.
  // After unrolling the splayed atlas foot the five MTP centres span
  // about 61 mm across, at 105–121 mm along the sole. MPFB has one
  // shared toe hinge, so reduce the longitudinal spread towards it.
  const angle = new Quaternion().setFromAxisAngle(Y,-sign*.48)
  const soleLength=toe.head.z-foot.head.z
  const soleDepth=foot.head.y-toe.head.y
  const footScale = foot.length/.138
  const sole = (p,out) => {
    out.set(p.x-72*sign,p.y+6,p.z-73).applyQuaternion(angle)
    const x=sign*out.x, u=smooth(out.z,20,115)
    const across=.005*sign*footScale
    out.x=out.x*lerp(.00079,.00094,u)*footScale+lerp(across,toe.head.x-foot.head.x,u)
    out.y*=soleDepth/67
    const z=out.z+u*(.32*Math.max(0,x-6)+.10*Math.max(0,-x-18))
    out.z=z<0 ? z*soleLength/134 : z<118 ? z*soleLength/118 :
      soleLength+(z-118)*(toe.tail.z-toe.head.z)/63
    out.add(foot.head)
    return foot.index
  }
  maps.forefoot=point=>smooth((point.z-foot.head.z)/soleLength,.84,1.20)
  maps.foot = sole
  maps.toe = (p,out) => {
    sole(p,out)
    return toe.index
  }
  const hand = rig.byName['hand_'+side]
  const palmScale = rig.byName['middle_01_'+side].head.distanceTo(hand.head)
  maps.hand = (p,out) => {
    palmPoint(out,sign,p.x,p.y,p.z).multiplyScalar(palmScale).applyQuaternion(hand.bind).add(hand.head)
    return hand.index
  }
  return maps
}

function torsoMap(model,shape,profile,eye) {
  const {rig,base}=model
  const a = rig.anchors
  const s = shape.height/174
  const hip = a['l-upper-leg'], shoulder = a['l-shoulder']
  // Use corresponding joint centres for scale. The intermediate MPFB
  // spine controls are animation pivots, not labelled thoracic vertebrae.
  const pelvis=(hip.x-a['r-upper-leg'].x)/(2*source.thigh[0][0]) * 1000
  const chest=(shoulder.x-a['r-shoulder'].x)/(2*source.arm[0][0]) * 1000
  const heightAt=y=>lerp(hip.y,shoulder.y,(y-source.thigh[0][1])/(source.arm[0][1]-source.thigh[0][1]))
  const lumbar=heightAt(930)
  const waist=lumbar+.145*s
  // ANSUR II D27 uses the jugular notch and the lowest point on rib 10.
  // Atlas mm: FJ3290 midsagittal upper edge and FJ3225 inferior vertex.
  // Keep the shoulder and hip frames fixed. The anterior trunk follows the
  // rib cage. Posterior vertebrae retain their own longitudinal spacing.
  const rib=1022.6, shoulderLevel=source.arm[0][1], hipLevel=source.thigh[0][1]
  const ribY=lowerRibHeight(shape,a)
  const skull = (a['head-2'].y-a.head.y)/.156
  const left=a['l-eye'],right=a['r-eye']
  const headWidth = (left.x-right.x)/(.002*eye[0])
  const eyeY=(left.y+right.y)*.5
  const eyeZ=(left.z+right.z)*.5-(eye[2]-77)*.00096*skull
  let chin=Infinity
  for (let i=0;i<base.length;i+=3) {
    if (Math.abs(base[i])<.025*s && base[i+1]>a.neck.y+.015*s && base[i+2]>a.head.z+.055*s) {
      chin=Math.min(chin,base[i+1])
    }
  }
  const jaw=clamp(chin+.009*s,a.head.y-.073*s,a.head.y-.046*s)
  const depth = s*(1+shape.chestDepth*.0016)
  // Source height and sagittal centre, then target position and scale.
  // A common interpolation between pelvis and shoulder preserves spinal
  // proportions even when the animation controls are unevenly spaced.
  const levels = [
    [670,81,hip.y-.142*s, hip.z,s,s],
    [812,80,hip.y,hip.z,pelvis,s],
    [930,97,lumbar, a['spine-4'].z+.049*s, s,s],
    [990,105,lerp(lumbar,waist,60/145), a['spine-3'].z+.049*s, (s+chest)/2,depth],
    [1075,110,waist, a['spine-2'].z+.047*s, chest,depth],
    [1220,102,lerp(waist,shoulder.y,145/241), a['spine-1'].z+.044*s, (s+chest)/2,depth],
    [1316,76,shoulder.y,shoulder.z, chest,.91*depth],
    [acromion[1],76,shoulder.y+.027*s,shoulder.z, chest,.91*depth],
    [1380,80,a.neck.y-.016*s,a.neck.z+.007*s, .99*s, .85*s],
    [1422,78,jaw,a.head.z-.010*s,.94*headWidth,.92*skull],
    // Register the orbits around the eye centres, not the generic head
    // pivot. FJ1317 supplies the centre of the left sclera in the atlas.
    [eye[1],77,eyeY,eyeZ,headWidth,.96*skull],
    [1660,77,a.head.y+.168*skull,a.head.z, .95*headWidth, .95*skull]
  ]
  for (const level of levels) {
    const [y,centre,targetY,targetZ,,scale]=level
    level[6]=scale
    if (y<812 || y>1380) continue
    // Match front and back separately. A larger breast or more abdominal
    // fat should not inflate the whole rib cage or shift the vertebrae.
    const [,back,front]=profile[Math.round((y-profile[0][0])/10)]
    let near=Infinity,far=-Infinity
    const neck=y>=1380
    const halfWidth=neck?.044*s:.62*shoulder.x
    const halfBand=neck?.011*s:.02*s
    for (let i=0;i<base.length;i+=3) {
      if (Math.abs(base[i+1]-targetY)>halfBand || Math.abs(base[i])>halfWidth) continue
      near=Math.min(near,base[i+2])
      far=Math.max(far,base[i+2])
    }
    if (!Number.isFinite(near)) continue
    const margin=(neck?.004:.006+shape.fat*.00008)*s
    // Use available depth on both sides before squeezing one half.
    // Do not move the hip or shoulder reference frames.
    if (y>812 && y<1316) {
      const fit=Math.min(scale*.001,(far-near-2*margin)/(front-back))
      level[3]=clamp(targetZ,near+margin+(centre-back)*fit,far-margin-(front-centre)*fit)
    }
    level[5]=clamp(1000*(level[3]-near-margin)/(centre-back),.56*s,scale)
    level[6]=clamp(1000*(far-level[3]-margin)/(front-centre),.56*s,scale)
  }
  return (p,out) => {
    let i = 1
    while (i<levels.length-1 && p.y>levels[i][0]) i++
    const low=levels[i-1], high=levels[i]
    const u=(p.y-low[0])/(high[0]-low[0])
    const at = j => lerp(low[j],high[j],u)
    const z=p.z-at(1)
    let y=at(2)
    if (p.y>hipLevel && p.y<shoulderLevel) {
      const front=p.y<rib ? lerp(hip.y,ribY,(p.y-hipLevel)/(rib-hipLevel))
        : lerp(ribY,shoulder.y,(p.y-rib)/(shoulderLevel-rib))
      // The costal margin runs from rib 10 (|x|=113, z=112) up to the
      // xiphoid (y=1164, z=206). Fade into the vertebral column medially
      // and the arm frame laterally. All tissues share this spatial field.
      const x=Math.abs(p.x)
      const lateral=smooth(x,40,113)*smooth(p.z,62,112)
      const anterior=smooth(p.y,rib,1164)*smooth(p.z,112,206)
      const cage=lerp(lateral,1,anterior)*(1-smooth(x,113,acromion[0]))
      y=lerp(y,front,cage)
    }
    out.set(p.x*at(4)*.001,y,at(3)+z*at(z>0?6:5)*.001)
  }
}

// In the atlas several flexor/extensor tendons continue beyond the palm.
// Follow the closest digital ray and blend at the actual knuckles, using
// the same articular centres for the rigid phalanges and their tendons.
function handPaths(digits,rig,side,palm) {
  const mirror=side==='r' ? -1 : 1
  const hand=rig.byName['hand_'+side]
  const span=hand.head.distanceTo(rig.byName['middle_01_'+side].head)
  const chain=[], byId={}
  const tmp=new Vector3()
  for (const [index,row] of digits.entries()) {
    const pts=row.map(([x,y,z])=>new Vector3(x*mirror,y,z))
    let previous
    for (let k=1;k<pts.length;k++) {
      const n=k-1+(index===0?1:0)
      const a=pts[k-1], axis=pts[k].clone().sub(a), length=axis.length()
      axis.normalize()
      const digit=rig.byName[fingers[index]+'_0'+(n||1)+'_'+side]
      const start=digit.head.clone(),end=digit.tail.clone()
      if (!n) {
        palm(a,start)
        end.copy(digit.head)
      }
      const target=end.clone().sub(start)
      // Map the palm normal first to avoid a 90 degree roll of every digit.
      const src=new Vector3(),dst=new Vector3()
      palm(a,src)
      palm(pts[k],dst)
      const align=new Quaternion().setFromUnitVectors(dst.sub(src).normalize(),target.clone().normalize())
      const bone=n?digit:hand
      const id=bone.index
      const radius=span/109
      const segment={a,axis,length,id,previous}
      segment.map=(p,out,soft=false)=>{
        tmp.copy(p).sub(a)
        const t=tmp.dot(axis)/length
        tmp.addScaledVector(axis,-t*length)
        out.set(-mirror*tmp.z,tmp.y,mirror*tmp.x).applyQuaternion(hand.bind).applyQuaternion(align)
        const cap=n===3 ? .81 : 1
        out.multiplyScalar((soft?.85:.77)*radius).add(start).addScaledVector(target,cap*t)
        return id
      }
      if (previous) previous.next=segment
      previous=byId['digit'+index+n]=segment
      chain.push(segment)
    }
  }
  const nearest=(p,out,extra)=>{
    let best,along,distance=Infinity
    for (const s of chain) {
      const t=clamp(tmp.copy(p).sub(s.a).dot(s.axis),0,s.length)
      const d=tmp.addScaledVector(s.axis,-t).lengthSq()
      if (d<distance) {
        best=s
        along=t/s.length
        distance=d
      }
    }
    best.map(p,out,true)
    const near=along<.5?best.previous:best.next
    const mix=.5*(1-smooth(Math.min(along,1-along)*best.length,0,9))
    if (near && mix>0) {
      near.map(p,extra,true)
      return [best.id,near.id,mix]
    }
    if (!best.previous && along<.55) {
      const w=smooth(along,0,.55)
      extra.copy(out)
      palm(p,out)
      return [hand.index,best.id,w]
    }
    return [best.id,best.id,0]
  }
  return {byId,nearest}
}
// Give each rigid piece one blend of the frames influencing its center.
// Disks and cartilage are allowed to deform. Forearm shafts additionally
// need two different orientations for pronation and supination.
function rigidPiece(layer,part,rig) {
  const {indices,weights}=layer
  const {start,count,space,side}=part
  if (space==='fore') {
    const fore=rig.byName['lowerarm_'+side]
    const frame=part.label==='桡骨'?fore.radius:fore.ulna
    for (let i=start;i<start+count;i++) {
      indices[2*i]=frame.index
      weights[2*i]=1
      weights[2*i+1]=0
    }
    return
  }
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
}

// For a broad sheet, averaging rotations across shoulder and torso can
// swing the entire muscle out of the body. Instead, carry two material
// points in their respective frames and interpolate their displacements.
// The ordinary skin pass already transported the origin side, including
// distributed axial twist on the arms and bending along the spine.
export const linkStride=11
export function poseAttachments(layer,rig,dst) {
  const a=new Vector3(), b=new Vector3(), offset=new Vector3()
  const aux=new Vector3(), anchor=new Vector3()
  const {links}=layer
  for (let i=0;i<links.length;i+=linkStride) {
    const vertex=links[i], w=links[i+1]
    const mobile=rig.skinBones[links[i+2]]
    a.fromArray(dst,vertex)
    b.fromArray(links,i+3).applyQuaternion(mobile.q).add(mobile.shift)
    const blend=links[i+6]
    if (blend) {
      const collar=rig.skinBones[links[i+7]]
      anchor.fromArray(links,i+8)
      aux.copy(anchor).applyQuaternion(collar.q).add(collar.shift)
      if (blend>0) {
        // The outer trapezius spans the scapular spine and the clavicle.
        b.lerp(aux,blend)
      } else {
        // Third frame for the clavicular head of pectoralis major.
        // Only the actual origin patch inherits the full clavicle roll.
        a.lerp(aux,-blend)
      }
    }
    a.lerp(b,w).toArray(dst,vertex)
  }
  // Apply the declared via-point offsets in the moving support frame.
  for (const {profile,side,sign,weights} of layer.folds) {
    const frame=rig.byName[profile.frame],shaft=rig.byName[profile.shaft+'_'+side]
    const up=a.set(0,1,0).applyQuaternion(frame.q)
    const down=b.copy(shaft.pos).sub(shaft.tip).dot(up)/shaft.length
    const scale=shaft.length*smooth(down,...profile.range)
    if (!scale) continue
    const [x,y,z]=profile.direction
    offset.set(x*sign,y,z).applyQuaternion(frame.q).multiplyScalar(scale)
    for (let k=0;k<weights.length;k+=2) {
      const i=weights[k], t=weights[k+1]
      dst[i]+=offset.x*t
      dst[i+1]+=offset.y*t
      dst[i+2]+=offset.z*t
    }
  }
}

// A broad fan must converge at its narrow insertion. Limit the lever arm
// of the rotating humerus to the actual tendon footprint, retaining the
// full spread and rotation of the vertices at the attachment itself.
function footprint(points,part,arm) {
  const sum=new Vector3(),v=new Vector3()
  let n=0
  for (let i=0;i<part.count;i++) {
    if (part.attachment[i]!==255) continue
    sum.add(v.fromArray(points,3*(part.start+i)))
    n++
  }
  arm(sum.divideScalar(n),v,1)
  return v
}

export function bindAtlas(layer,model,shape,envelope) {
  const {rig} = model
  const {points,base,weights,indices,parts,soft} = layer
  const torso = torsoMap(model,shape,layer.profile,layer.eye)
  const limbs = {l:limbMap(rig,shape,'l',soft), r:limbMap(rig,shape,'r',soft)}
  for (const side of ['l','r']) {
    const maps=limbs[side]
    maps.paths=handPaths(layer.digits,rig,side,maps.hand)
  }
  const id = name => rig.byName[name].index
  const p=new Vector3(), out=new Vector3(), extra=new Vector3(), aux=new Vector3(), radial=new Vector3()
  const mid=new Vector3()
  const spine = ['pelvis','spine_01','spine_02','spine_03','neck_01','head'].map(id)
  const zones = [[876,954],[951,1024],[1010,1110],[1348,1408],[1439,1484]]
  // Constrain each endpoint in its own frame. A rib and a muscle anchored
  // to it must use the same trunk map, even if the other end is mobile.
  function fit(point,frame,y) {
    if (frame===spine[5]) {
      envelope.skull.fit(point,.003,smooth(y,1400,1450)*(1-smooth(y,1590,1640)))
    } else if (spine.includes(frame)) {
      envelope.torso.fit(point,.003,1-smooth(y,1260,1320))
    } else {
      envelope.limbs[frame]?.fit(point,soft?.002:.003)
    }
  }
  const links=[]
  const folds=[]
  for (const part of parts) {
    const {start,count,side} = part
    const regionSpace=part.space==='wall'?'trunk':part.space
    // Use the same endpoint frames as the mechanical line. Passive pieces
    // have only the atlas annotation. Keep the full mapped patch on each bone.
    const path=part.material?.unit?.parameters.path
    const from=path?.[0].frame,to=path?.at(-1).frame
    const spansSpine=part.space==='hip' && (path ? from.startsWith('spine_') : part.origin.some(site=>site.target.space==='trunk'))
    const toPatella=path ? to==='patella' : part.insertion.some(site=>site.target.space==='patella')
    const maps = limbs[side || 'l']
    const digit = maps.paths.byId[regionSpace]
    const region=part.material?.field
    part.size = sizeControl(part)
    const onCollar=path ? from==='collar' : part.origin.some(site=>site.target.space==='collar')
    const underCollar=path ? to==='collar' : onCollar || part.label==='颈阔肌'
    const {fan,fold}=part.material??{}
    const foldWeights=[]
    if (fold) folds.push({profile:fold,side,sign:side==='l'?1:-1,weights:foldWeights})
    const bone = region && rig.byName[region.part+'_'+side]
    const insertion=fan && footprint(points,part,maps.arm)
    const freq = new Map()
    for (let i=start; i<start+count; i++) {
      p.fromArray(points,3*i)
      const x=Math.abs(p.x), y=p.y
      const space=spansSpine && y>=zones[0][0] ? 'trunk' : regionSpace
      const attachment=part.attachment[i-start]/255
      const origin=part.baseWeight[i-start]/255
      if (fold) {
        const t=fold.taper ? 4*attachment*smooth(x,...fold.taper) : 1-origin
        if (t>0 && attachment<1) foldWeights.push(3*i,t*(1-attachment))
      }
      let first, second, w=0, adjacent, bend=0, other=0, blend=0, bridge=attachment>0
      if (digit) first=digit.map(p,out)
      else if (soft && (space==='foot' || (space==='lowerLeg' && y<0 && p.z>121))) {
        // Tendons of the long flexors and extensors continue onto the toes.
        first=maps.foot(p,out)
        second=id('ball_'+side)
        w=maps.forefoot(out)
        extra.copy(out)
      }
      else if (soft && (space==='hand'||space==='forearm') && y<780) {
        [first,second,w]=maps.paths.nearest(p,out,extra)
      }
      else if (maps[space]) first=maps[space](p,out)
      else if (space==='patella') {
        maps.thigh(p,out)
        first=rig.byName['calf_'+side].knee.index
      } else if (space==='upperArm'||space==='forearm') {
        if (y<864) {
          first=maps.fore(p,out)
          second=maps.hand(p,extra)
          w=1-smooth(y,780,864)
        } else if (y>=1095) {
          first=maps.arm(p,out)
        } else {
          first=maps.fore(p,out)
          second=maps.arm(p,extra)
          w=smooth(y,988,1095)
        }
      } else if (space==='lowerLeg'||space==='thighMuscle'||space==='hip') {
        if (y>665) {
          first=maps.thigh(p,out)
          torso(p,extra)
          second=spine[0]
          w=space==='hip'?smooth(y,674,825):smooth(y,708,845)
          bridge=w>0 && w<1
        } else if (y<66) {
          first=maps.shin(p,out)
          second=maps.foot(p,extra)
          w=1-smooth(y,-30,63)
        } else if (toPatella && y>315 && y<465) {
          first=y<368 ? maps.shin(p,out) : maps.thigh(p,out)
          maps.thigh(p,extra)
          second=rig.byName['calf_'+side].knee.index
          w=smooth(y,315,368)*(1-smooth(y,398,465))
          w*=1-smooth(Math.abs(Math.abs(p.x)-81),18,48)
          bridge=true
        } else {
          first=maps.shin(p,out)
          second=maps.thigh(p,extra)
          w=smooth(y,327,439)
        }
      } else {
        torso(p,out)
        if (space==='skull') first=spine[5]
        else if (space==='pelvis') first=spine[0]
        else if (space==='chest') first=spine[3]
        else if (space==='pecMinor'||space==='serratus'||space==='subclavian') {
          first=spine[3]
          second=(space==='subclavian'?maps.collar:maps.scapula)(p,extra)
          w=attachment
        }
        else if (space==='trunk'||space==='neck'||space==='trap'||space==='lat') {
          let k=0
          while (k<zones.length && y>zones[k][1]) k++
          first=spine[k]
          if (k<zones.length) {
            w=smooth(y,...zones[k])
            second=spine[k+1]
            extra.copy(out)
          }
          if (attachment) {
            adjacent=second
            bend=w
            const target=(path ? to==='upperarm' : space==='lat')?maps.arm:underCollar?maps.collar:maps.scapula
            second=target(p,extra,attachment)
            blend=part.collar[i-start]/255
            if (blend) other=maps.collar(p,aux)
            w=attachment
          }
        } else {
          if (space==='deltoid' && onCollar) first=maps.collar(p,out)
          else if (space==='pec') {
            first=spine[3]
            if (onCollar && origin) {
              other=maps.collar(p,aux)
              blend=-origin
            }
            bridge=true
          }
          else if (space==='deltoid'||space==='cuff') first=maps.scapula(p,out)
          else throw Error('未定义解剖绑定 '+space)
          second = maps.arm(p,extra,attachment)
          w=attachment
        }
      }
      if (region) {
        radial.copy(out)
        if (w) radial.lerp(extra,w)
        radial.sub(bone.head).applyQuaternion(bone.inverse)
        const t=-radial.y/bone.length
        const bulk=clamp(1-((t-region.center)/region.width)**2,0,1)
        radial.y=0
        radial.multiplyScalar(bulk*(1-smooth(attachment,.45,1))).applyQuaternion(bone.bind)
        const size=.002*shape[part.size]
        out.addScaledVector(radial,size)
        if (w) extra.addScaledVector(radial,size)
      }
      if (bridge) {
        const size=part.size
        if (size && !region) trunkRelief(size,shape,p,out,1-origin)
        if (fan) extra.lerp(insertion,1-w*w)
        if (space==='hip' && size) trunkRelief(size,shape,p,extra)
        fit(out,first,y)
        fit(extra,second,y)
        if (fan && w>0 && w<1) {
          // The free span should also fit the body, while preserving the
          // displacement between its fixed and moving coordinate frames.
          radial.copy(out).lerp(extra,w)
          fit(mid.copy(radial),first,y)
          mid.sub(radial).multiplyScalar(4*w*(1-w))
          out.add(mid)
          extra.add(mid)
        }
        if (toPatella) envelope.limbs[id('thigh_'+side)].fit(extra,.002)
        links.push(3*i,w,second,extra.x,extra.y,extra.z,blend,other,aux.x,aux.y,aux.z)
        second=adjacent
        w=bend
      } else if (w>0) out.lerp(extra,w)
      const high=w>.5?second:first
      freq.set(high,(freq.get(high)||0)+1)
      indices[i*2]=high
      indices[i*2+1]=w>.5?first:(second??first)
      weights[i*2]=Math.max(w,1-w)
      weights[i*2+1]=Math.min(w,1-w)
      if (part.size && !bridge && !region && space!=='forearm') trunkRelief(part.size,shape,p,out,1-origin)
      if (digit || space==='hand') {
        if (y>758) envelope.palms[side].fit(out,soft?.001:.002,smooth(y,758,784))
      } else if (!bridge) fit(out,high,y)
      out.toArray(base,3*i)
    }
    const main=Array.from(freq).sort((a,b)=>b[1]-a[1])[0][0]
    part.joint=control(part,rig.skinBones[main].name)
    if (!soft) rigidPiece(layer,part,rig)
  }
  layer.links=Float32Array.from(links)
  if (soft) layer.folds=folds
}
