import {Quaternion,Vector3} from 'three'
import {rectusSheath} from './anatomy.mjs'
import {unitFor} from './muscle-unit.mjs'

// Reduced, quasi-static torsion of the anterior wall. The two ends move
// with the pubis and costal margin. Interior rings can slide relative to
// the skeleton, but share one displacement across the thin laminae.
// Relative stiffnesses, not measured human material constants.
const material={shear:1,fibre:5,bending:.008,support:5}
const intervals=24
const ramp=x=>x<=0?0:x>=1?1:x*x*(3-2*x)

// Symmetric positive definite band matrix with two subdiagonals.
// Eliminate in place and solve for the Newton step of the free rings.
function solve(d,a,b,r) {
  for (let i=0;i<d.length;i++) {
    if (i>=2) {
      const w=b[i]/d[i-2]
      d[i]-=w*b[i]
      a[i]-=w*a[i-1]
      r[i]-=w*r[i-2]
    }
    if (i) {
      const w=a[i]/d[i-1]
      d[i]-=w*a[i]
      r[i]-=w*r[i-1]
    }
  }
  for (let i=d.length-1;i>=0;i--) {
    if (i+2<d.length) r[i]-=b[i+2]*r[i+2]
    if (i+1<d.length) r[i]-=a[i+1]*r[i+1]
    r[i]/=d[i]
  }
}

// s is height / free length. For rotation u(s), a longitudinal fibre
// winds at slope g=radius*du/ds / length, stretching by hypot(1,g)-1.
// The shear and curvature terms penalize local slip and sharp folds.
// Both endpoint rotations are prescribed, so their increments are zero.
function equilibrium(target,aspect,tension) {
  const {shear,fibre,bending,support}=material
  const n=intervals,h=1/n
  const u=target.slice(),d=new Float64Array(n-1),a=d.slice(),b=d.slice(),r=d.slice()
  const bend=bending/h**4
  for (let pass=0;pass<5;pass++) {
    d.fill(support);a.fill(0);b.fill(0)
    for (let i=1;i<n;i++) {
      const k=i-1
      r[k]=support*(target[i]-u[i])
    }
    for (let i=0;i<n;i++) {
      const delta=u[i+1]-u[i],length=Math.hypot(1,aspect*delta/h)
      const force=(shear+tension+fibre*(1-1/length))*delta/(h*h)
      const stiffness=(shear+tension+fibre*(1-1/length**3))/(h*h)
      if (i>0) {r[i-1]+=force;d[i-1]+=stiffness}
      if (i<n-1) {r[i]-=force;d[i]+=stiffness}
      if (i>0 && i<n-1) a[i]-=stiffness
    }
    for (let k=0;k<n-1;k++) {
      const force=bend*(u[k]-2*u[k+1]+u[k+2])
      d[k]+=4*bend
      r[k]+=2*force
      if (k>0) {d[k-1]+=bend;r[k-1]-=force;a[k]-=2*bend}
      if (k<n-2) {d[k+1]+=bend;r[k+1]-=force;a[k+1]-=2*bend}
      if (k>0 && k<n-2) b[k+1]+=bend
    }
    // Outside the free span the sheet is bound to the pelvis or
    // cartilage. Resist a kink at either end with zero exterior slope.
    const end=2*bend
    d[0]+=end;d[n-2]+=end
    r[0]+=end*(u[0]-u[1]);r[n-2]+=end*(u[n]-u[n-1])
    solve(d,a,b,r)
    let max=0
    for (let i=0;i<r.length;i++) {
      u[i+1]+=r[i]
      max=Math.max(max,Math.abs(r[i]))
    }
    if (max<1e-7) break
  }
  return u
}

export class AbdominalWall {
  constructor(layer,rest,fixed) {
    const {base,points,binding}=layer
    const wall=layer.parts.filter(p=>p.space==='wall')
    const mid=wall.find(p=>p.label===rectusSheath.midline)
    this.rectus=wall.filter(p=>p.label===rectusSheath.contains)
    const {pelvis,spine_01,spine_02,spine_03}=rest.byName
    this.chain=[pelvis,spine_01,spine_02,spine_03].map(b=>b.index)
    // Medial rectus footprints delimit the free span. Use common atlas
    // coordinates for the whole sheet so adjacent layers cannot drift.
    let lo=-Infinity,hi=Infinity
    for (const p of this.rectus) for (let k=p.start;k<p.start+p.count;k++) {
      if (!fixed[k] || Math.abs(points[k*3])>25) continue
      if (base[3*k+1]<spine_02.head.y) lo=Math.max(lo,points[3*k+1])
      else hi=Math.min(hi,points[3*k+1])
    }
    if (!Number.isFinite(hi-lo) || hi<=lo) throw Error('Missing rectus footprints')
    const coordinate=k=>(points[3*k+1]-lo)*intervals/(hi-lo)
    const z=spine_02.head.z
    const rings=this.rings=[]
    // Sample the actual bind palette on the linea alba. Integrate over
    // a small neighbourhood instead of picking one vertex per height.
    for (let i=0;i<=intervals;i++) {
      const row=new Float64Array(4)
      let sum=0,y=0,radius=0
      for (let k=mid.start;k<mid.start+mid.count;k++) {
        const w=Math.exp(-((coordinate(k)-i)**2))
        sum+=w;y+=w*base[3*k+1];radius+=w*(base[3*k+2]-z)
        const j=k*binding.stride
        for (let m=j;m<j+2;m++) if (binding.weights[m]) {
          row[this.chain.indexOf(binding.indices[m])]+=w*binding.weights[m]
        }
      }
      rings.push({row:row.map(x=>x/sum),height:y/sum,radius:radius/sum})
    }
    this.aspect=rings[intervals/2].radius/(rings.at(-1).height-rings[0].height)
    // Attenuate slip toward lateral insertions and over the last few
    // centimetres around fixed footprints. Include pins of ALL sheets.
    const fringe=30 // atlas mm
    const pins=new Map()
    for (const p of wall) for (let k=p.start;k<p.start+p.count;k++) if (fixed[k]) {
      const y=Math.floor(points[3*k+1]/fringe)
      for (let j=y-1;j<=y+1;j++) {
        if (!pins.has(j)) pins.set(j,[])
        pins.get(j).push(3*k)
      }
    }
    const entries=[]
    for (const p of wall) for (let k=p.start;k<p.start+p.count;k++) {
      const t=coordinate(k),i=3*k
      if (t<=0 || t>=intervals || fixed[k]) continue
      const x=points[i],y=points[i+1],depth=points[i+2]
      const anterior=ramp((135-Math.abs(x))/85)*ramp((depth-95)/65)
      if (!anterior) continue
      let distance=fringe**2
      for (const j of pins.get(Math.floor(y/fringe))??[]) {
        const dy=y-points[j+1]
        if (dy*dy<distance) distance=Math.min(distance,dy*dy+(x-points[j])**2+(depth-points[j+2])**2)
      }
      const j=k*binding.stride,w=binding.weights[j+1]
      const a=this.chain.indexOf(binding.indices[j])
      const b=w ? this.chain.indexOf(binding.indices[j+1]) : a
      // The narrow pubic attachment carries the bottom of the wall.
      // Let it yield progressively over the first sixth of the span.
      const slip=anterior*ramp(Math.sqrt(distance)/fringe)*Math.min(1,6*t/intervals)
      entries.push(i,t,slip,a,b,w,base[i],base[i+2]-z)
    }
    this.entries=Float32Array.from(entries)
  }

  apply(rig,v,units) {
    const chain=this.chain.map(i=>rig.skinBones[i].q)
    const turns=[0],q=new Quaternion()
    let gain=1
    for (let i=1;i<chain.length;i++) {
      q.copy(chain[i-1]).invert().multiply(chain[i])
      // Axial part of the relative rotation, invariant to whole-body
      // motion. Fade through ambiguous half turns in unrestricted poses.
      gain*=ramp(Math.abs(q.w)/.2)
      turns.push(turns[i-1]+2*Math.atan2(q.y*Math.sign(q.w),Math.abs(q.w)))
    }
    if (!gain || turns.every(t=>Math.abs(t)<1e-9)) return
    const target=this.rings.map(({row})=>row.reduce((s,w,i)=>s+w*turns[i],0))
    target[0]=0
    target[intervals]=turns.at(-1)
    const tension=units ? this.rectus.reduce((s,p)=>s+unitFor(units,p).tension,0)/this.rectus.length : 0
    const u=equilibrium(target,this.aspect,tension)
    const d=new Vector3(),e=this.entries
    for (let j=0;j<e.length;j+=8) {
      const i=e[j],t=e[j+1],k=Math.min(intervals-1,Math.floor(t))
      const a=e[j+3],b=e[j+4],w=e[j+5]
      const skin=turns[a]+w*(turns[b]-turns[a])
      const angle=gain*e[j+2]*(u[k]+(t-k)*(u[k+1]-u[k])-skin)
      const s=Math.sin(angle),c=Math.cos(angle)-1,x=e[j+6],z=e[j+7]
      q.slerpQuaternions(chain[a],chain[b],w)
      d.set(c*x+s*z,0,c*z-s*x).applyQuaternion(q)
      v[i]+=d.x;v[i+1]+=d.y;v[i+2]+=d.z
    }
  }
}
