import {Vector3} from 'three'
import {unitFor} from './muscle-unit.mjs'

// Relative stiffnesses for the drawing model. "support" resists sliding
// away from the posed bone/tendon field. Diagonals spanning two adjacent
// triangles resist bending, while oblique edges carry in-plane shear.
const belly={along:1.8,across:.75,bend:.38,support:.085}
const sheet={along:1.25,across:.85,bend:.26,support:.12}
const short={along:1.25,across:1,bend:.32,support:.24}
const tendon={along:3.6,across:1,bend:.18,support:.13}
const regions={
  upperArm:belly,forearm:belly,hip:belly,thighMuscle:belly,lowerLeg:belly,
  deltoid:belly,cuff:belly,neck:belly,
  trunk:sheet,pec:sheet,pecMinor:sheet,lat:sheet,trap:sheet,serratus:sheet,
  subclavian:short,skull:short,chest:short,hand:short,foot:short
}

// Each atlas piece has a separate closed mesh. Record each undirected
// edge only once, plus a chord joining the opposite vertices of its two
// incident faces. A chord never connects separate sheets or body parts.
function topology(p,faces,fixed) {
  const pairs=[],opposite=new Map()
  const link=(a,b)=>{if (!fixed[a] || !fixed[b]) pairs.push(a,b)}
  for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
    for (let j=0;j<3;j++) {
      const a=faces[i+j],b=faces[i+(j+1)%3],c=faces[i+(j+2)%3]
      const key=(Math.min(a,b)-p.start)*p.count+Math.max(a,b)-p.start
      const other=opposite.get(key)
      if (other===undefined) {
        opposite.set(key,c)
        link(a,b)
      } else {
        // Complement the first index to distinguish a chord, even at index 0.
        if (!fixed[other] || !fixed[c]) pairs.push(~other,c)
      }
    }
  }
  return Int32Array.from(pairs)
}

// The Achilles tendons and iliotibial tracts have no active path. Use
// their long dimension in the fitted mesh to resist axial extension.
function bandAxis({start,count},v) {
  const q=new Vector3()
  function farthest(from) {
    let max=-1,k
    for (let i=start;i<start+count;i++) {
      const r=q.fromArray(v,3*i).distanceToSquared(from)
      if (r>max) { max=r;k=i }
    }
    return new Vector3().fromArray(v,3*k)
  }
  const a=farthest(new Vector3().fromArray(v,3*start))
  return farthest(a).sub(a).normalize()
}

function bindLinkData(part,pairs,v,path) {
  const axis=part.tissue==='muscle' ? path?.reference.axis : bandAxis(part,v)
  const coords=path?.field.coords
  const n=pairs.length/2,rest=new Float32Array(n),longitudinal=new Float32Array(n)
  const bellyWeight=path && new Float32Array(n)
  for (let j=0;j<n;j++) {
    const a=pairs[2*j],b=pairs[2*j+1],k=a<0?~a:a,i=3*k,l=3*b
    const x=v[i]-v[l],y=v[i+1]-v[l+1],z=v[i+2]-v[l+2]
    const d2=x*x+y*y+z*z
    rest[j]=Math.sqrt(d2)
    // Muscles without a registered path respond isotropically.
    if (axis && d2>1e-14) longitudinal[j]=(x*axis.x+y*axis.y+z*axis.z)**2/d2
    if (path) {
      const s=.5*(coords[3*(k-part.start)]+coords[3*(b-part.start)])
      bellyWeight[j]=(4*s*(1-s))**2
    }
  }
  return {rest,longitudinal,bellyWeight}
}

// Minimize the sum of squared spring extensions and soft supports.
// For fixed edge directions this is a quadratic problem. Reproject the
// directions after each damped Jacobi step. Exact pins have no unknowns.
// Reference lengths are measured AFTER neutral volume calibration.
export class TissueElasticity {
  constructor(layer,faces,fixed) {
    // The nine abdominal structures already share one constrained
    // material field. Independent projections there split the sheath.
    this.networks=layer.parts.filter(p=>p.space!=='wall').map(part=>{
      const material=part.tissue==='muscle'?regions[part.space]:tendon
      if (!material) throw Error('Missing tissue material '+part.title)
      return {part,material,pairs:topology(part,faces,fixed)}
    })
    const size=Math.max(...this.networks.map(n=>n.part.count))
    this.pose=new Float32Array(3*size)
    this.force=new Float32Array(3*size)
    this.inverse=new Float32Array(size)
    const count=Math.max(...this.networks.map(n=>n.pairs.length/2))
    this.length=new Float32Array(count)
    this.weight=new Float32Array(count)
  }

  bind(v,paths) {
    const byPart=new Map(paths.map(p=>[p.part,p]))
    for (const net of this.networks) {
      Object.assign(net,bindLinkData(net.part,net.pairs,v,byPart.get(net.part)))
    }
  }

  solve(v,free,units,draft) {
    for (const net of this.networks) {
      const unit=units && net.bellyWeight ? unitFor(units,net.part) : null
      this.balance(net,v,free,unit,draft?2:7)
    }
  }

  balance(net,v,free,unit,steps) {
    const {part,pairs,rest,longitudinal,bellyWeight,material}=net
    const {along,across,bend}=material
    const support=part.material?.support??material.support
    const {start,count}=part,offset=3*start
    const {pose,force,inverse,length,weight}=this
    const tension=unit?.tension??0,stretch=unit?.stretch
    const axial=stretch?stretch.length**2-1:0
    const radial=stretch?stretch.width*stretch.depth-1:0
    // Hold the posed & actively shortened field as a compliant support.
    // A target length, not a second contraction applied to the live edge.
    inverse.fill(0,0,count)
    let peak=0
    for (let j=0;j<rest.length;j++) {
      const id=pairs[2*j],chord=id<0,a=chord?~id:id,b=pairs[2*j+1]
      const i=3*a,l=3*b
      const x=v[i]-v[l],y=v[i+1]-v[l+1],z=v[i+2]-v[l+2]
      const t=longitudinal[j]
      const ratio=stretch?Math.sqrt(1+bellyWeight[j]*(radial+(axial-radial)*t)):1
      const target=length[j]=rest[j]*ratio
      const k=weight[j]=chord?bend:across+(along*(1+tension)-across)*t
      inverse[a-start]+=k
      inverse[b-start]+=k
      peak=Math.max(peak,Math.abs(Math.sqrt(x*x+y*y+z*z)-target))
    }
    // A rigidly carried rest shape has zero elastic work. Ignore only
    // sub-micron round-off from the floating-point skinning palette.
    if (peak<1e-6) return
    pose.set(v.subarray(offset,offset+3*count))
    for (let i=0;i<count;i++) {
      const f=free[start+i]
      inverse[i]=f && inverse[i] ? .92*f/(inverse[i]*(f+support)) : 0
    }
    for (let pass=0;pass<steps;pass++) {
      force.fill(0,0,3*count)
      for (let j=0;j<rest.length;j++) {
        const id=pairs[2*j],i=3*(id<0?~id:id),l=3*pairs[2*j+1]
        const x=v[l]-v[i],y=v[l+1]-v[i+1],z=v[l+2]-v[i+2]
        const d=Math.sqrt(x*x+y*y+z*z)
        if (d<1e-9) continue
        const k=weight[j]*(1-length[j]/d),a=i-offset,b=l-offset
        force[a]+=k*x;force[a+1]+=k*y;force[a+2]+=k*z
        force[b]-=k*x;force[b+1]-=k*y;force[b+2]-=k*z
      }
      for (let j=0;j<count;j++) {
        const scale=inverse[j]
        if (!scale) continue
        const pull=.92*support/(free[start+j]+support)
        for (let i=3*j;i<3*j+3;i++) {
          v[offset+i]+=scale*force[i]+pull*(pose[i]-v[offset+i])
        }
      }
    }
  }
}
