import {Matrix3,Matrix4,Vector3} from 'three'
import {linkStride} from './atlas-bind.mjs'
import {isHand,joints,sideOf} from './joints.mjs'

// One bit per anatomical region, shared by the atlas and the cast. A joint
// may belong to both sides of its blend. Position alone never grants access.
function region(name) {
  const side=sideOf(name)
  if (!side) return {head:1,neck_01:2,spine_03:4,spine_02:8,spine_01:8,pelvis:16}[name]
  const digit=joints[name].digit
  const part=name.slice(0,-2)
  const bit=digit ? 6+digit : {clavicle:0,upperarm:1,lowerarm:2,hand:3,thigh:4,calf:5,foot:6,ball:6}[part]
  if (bit===undefined) throw Error('Missing tissue region '+name)
  return 1<<((side==='l'?5:17)+bit)
}

export function tissueRegions(model,layer) {
  const {count,quads,edges,output}=model.surface
  const {indices,weights,bones}=model.data
  const masks=model.rig.skinBones.map(b=>b.name && region(b.name))
  for (const bone of model.rig.bones) if (bone.swing) masks[bone.swing.index]=masks[bone.index]
  const skin=new Uint32Array(output.length/3),drive=new Uint32Array(count)
  for (let k=0;k<count;k++) {
    const i=4*k
    for (let j=i;j<i+4 && weights[j];j++) {
      if (j===i || weights[j]>=.1) skin[k]|=masks[indices[j]]
    }
    const name=bones[indices[i]][0]
    // Long tendons can be contained by the hand or foot, but cannot
    // produce a contractile bulge there. Keep smoothing on the same domain.
    if (!isHand(name) && !/^(foot|ball)_/.test(name)) drive[k]=skin[k]
  }
  let next=count
  for (let i=0;i<quads.length;i+=4) {
    skin[next++]=skin[quads[i]]|skin[quads[i+1]]|skin[quads[i+2]]|skin[quads[i+3]]
  }
  for (let i=0;i<edges.length;i+=4) skin[next++]=skin[edges[i]]|skin[edges[i+1]]
  const muscle=new Uint32Array(layer.base.length/3)
  const {links,binding}=layer
  // Up to two extra influences for the bridge endpoint and collar.
  const stride=binding.stride+2
  const frames=new Uint8Array(muscle.length*stride),shares=new Float32Array(frames.length)
  for (let k=0,j=0;k<muscle.length;k++) {
    const bridge=links[j]===3*k
    const w=bridge?links[j+1]:0,b=bridge?links[j+6]:0
    const add=(frame,value,i)=>{
      if (value<=0) return
      frames[i]=frame
      shares[i]=value
      if (value>=.1) muscle[k]|=masks[frame]
    }
    const a=stride*k
    for (let t=0;t<binding.stride;t++) {
      const i=binding.stride*k+t
      const share=binding.weights[i]
      if (!share) break
      add(binding.indices[i],share*(1-w)*(1+Math.min(0,b)),a+t)
    }
    if (bridge) {
      add(links[j+2],w*(1-Math.max(0,b)),a+binding.stride)
      add(links[j+7],b>0?w*b:-(1-w)*b,a+binding.stride+1)
      j+=linkStride
    }
  }
  return {skin,drive,muscle,frames,shares,stride}
}

// Transport the neutral correction as a vector, never a point. All the
// participating frames, including both ends of a bridge, rotate it.
// Rotation deltas are identity at neutral even for a multi-bone blend.
export class RestShape {
  constructor(rig,regions,mapped,fitted) {
    this.regions=regions
    this.offset=fitted.map((x,i)=>x-mapped[i])
    this.inverse=rig.skinBones.map(b=>b.q.clone().invert())
  }

  apply(rig,v) {
    const {frames,shares,stride}=this.regions
    const rot=new Matrix4(),m=new Matrix3(),d=new Vector3()
    const matrices=rig.skinBones.map((b,i)=>{
      rot.makeRotationFromQuaternion(b.q.clone().multiply(this.inverse[i]))
      return m.setFromMatrix4(rot).elements.slice()
    })
    for (const b of rig.bones) if (b.swing?.fade) {
      const {fade,index}=b.swing
      const a=matrices[index],full=matrices[b.index]
      for (let i=0;i<9;i++) a[i]+=fade*(full[i]-a[i])
    }
    for (let i=0,k=0;i<v.length;i+=3,k+=stride) {
      const x=this.offset[i],y=this.offset[i+1],z=this.offset[i+2]
      if (!(x||y||z)) continue
      d.set(0,0,0)
      for (let j=k;j<k+stride;j++) {
        const w=shares[j]
        if (!w) continue
        const a=matrices[frames[j]]
        d.x+=w*(a[0]*x+a[3]*y+a[6]*z)
        d.y+=w*(a[1]*x+a[4]*y+a[7]*z)
        d.z+=w*(a[2]*x+a[5]*y+a[8]*z)
      }
      v[i]+=d.x;v[i+1]+=d.y;v[i+2]+=d.z
    }
  }
}
