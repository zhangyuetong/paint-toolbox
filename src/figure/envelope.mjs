import {Vector3} from 'three'
import {clamp} from './joints.mjs'

// Radial sections through the actual, morphed MPFB surface in bind space.
// Compute once per body shape. Only compress the outer band of a section,
// keeping the axis and the order of nested tissues. Do not crop posed meshes.
const rays=32
const turn=2*Math.PI/rays
const cosine=Float64Array.from({length:rays},(_,i)=>Math.cos(i*turn))
const sine=Float64Array.from({length:rays},(_,i)=>Math.sin(i*turn))
const lerp=(a,b,t)=>a+t*(b-a)

function segment(ring,x,z,u,v,outer) {
  const a=u-x, b=v-z
  const area=x*b-z*a
  for (let j=0;j<rays;j++) {
    const den=cosine[j]*b-sine[j]*a
    if (Math.abs(den)<1e-10) continue
    const t=(sine[j]*x-cosine[j]*z)/den
    if (t<0 || t>1) continue
    const r=area/den
    if (r>.009 && (outer ? r>ring[j] : r<ring[j])) ring[j]=r
  }
}

class Sections {
  constructor(model,axis,low,high,steps,outer=false) {
    const {base,data:{quads}}=model
    this.axis=axis
    this.low=low
    this.step=steps/(high-low)
    const local=new Float32Array(base.length)
    const p=new Vector3()
    for (let i=0;i<base.length;i+=3) {
      p.fromArray(base,i).sub(axis.head).applyQuaternion(axis.inverse)
      p.y=(p.y-low)*this.step
      p.toArray(local,i)
    }
    const rings=Array.from({length:steps+1},()=>new Float32Array(rays).fill(outer?0:Infinity))
    // Each crossed edge contributes one point. Paired intersections form
    // the boundary of the section, even for very sparsely sampled quads.
    for (let f=0;f<quads.length;f+=4) {
      const a=local[3*quads[f]+1],b=local[3*quads[f+1]+1]
      const c=local[3*quads[f+2]+1],d=local[3*quads[f+3]+1]
      const first=Math.max(0,Math.ceil(Math.min(a,b,c,d)))
      const last=Math.min(steps,Math.ceil(Math.max(a,b,c,d))-1)
      for (let k=first;k<=last;k++) {
        let paired=false,x,z
        for (let j=0;j<4;j++) {
          const i=3*quads[f+j],next=3*quads[f+((j+1)%4)]
          const y=local[i+1],h=local[next+1]
          if ((y>k)===(h>k)) continue
          const t=(k-y)/(h-y)
          const u=lerp(local[i],local[next],t),v=lerp(local[i+2],local[next+2],t)
          if (paired) segment(rings[k],x,z,u,v,outer)
          else {x=u;z=v}
          paired=!paired
        }
      }
    }
    // A ray may leave a limb and enter a neighbouring part. Ignore rings
    // with no containing surface instead of treating them as zero radius.
    this.rings=rings.map((ring,i)=>ring.map((r,j)=>{
      const rd=[ring[(j+rays-1)%rays],ring[(j+1)%rays],rings[Math.max(i-1,0)][j],rings[Math.min(i+1,steps)][j]]
      if (!Number.isFinite(r) || !r) return 1
      return .6*r+.1*rd.reduce((v,x)=>v+(Math.abs(x-r)<.035?x:r),0)
    }))
    this.tmp=new Vector3()
  }

  fit(out,padding,amount=1) {
    const {head,bind,inverse}=this.axis
    const p=this.tmp.copy(out).sub(head).applyQuaternion(inverse)
    const h=clamp((p.y-this.low)*this.step,0,this.rings.length-1)
    const i=Math.min(Math.floor(h),this.rings.length-2)
    const f=Math.atan2(p.z,p.x)/turn+rays
    const j=Math.floor(f),s=j%rays,t=(j+1)%rays
    const a=this.rings[i],b=this.rings[i+1]
    const limit=lerp(lerp(a[s],a[t],f-j),lerp(b[s],b[t],f-j),h-i)-padding
    const r=Math.sqrt(p.x*p.x+p.z*p.z)
    const band=limit*.21
    if (r<=limit-band) return
    const radius=limit-band*Math.exp((limit-band-r)/band)
    const scale=lerp(1,radius/r,amount)
    p.x*=scale
    p.z*=scale
    out.copy(p).applyQuaternion(bind).add(head)
  }
}

export function bodyEnvelope(model) {
  const {byName}=model.rig
  const limbs={}
  for (const name of ['upperarm','lowerarm','thigh','calf']) {
    for (const side of ['l','r']) {
      const b=byName[name+'_'+side]
      limbs[b.index]=new Sections(model,b,-b.length,0,16)
    }
  }
  // The wrist cross-section varies independently of hand length.
  // Stop before the fingers separate into five distinct contours.
  const palms={}
  for (const side of ['l','r']) {
    const wrist=byName['hand_'+side],span=wrist.head.distanceTo(byName['middle_01_'+side].head)
    palms[side]=new Sections(model,wrist,-.55*span,.12*span,10)
  }
  const {pelvis,head}=byName
  const height=head.head.y-pelvis.head.y
  const torso=new Sections(model,pelvis,-.08*height,.77*height,32)
  const skull=new Sections(model,head,-.2*height,.23*height,22,true)
  return {limbs,palms,torso,skull}
}
