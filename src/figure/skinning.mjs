import {Box3, BufferAttribute, BufferGeometry, DynamicDrawUsage, Sphere, Vector3} from 'three'
import {lowerRibHeight} from './stature.mjs'

// The lower lateral rib cage follows the chest when turning. The original
// MPFB skin can rotate with the waist there. Transfer only spinal weights,
// fading to the original skin along the belly, back and below the ribs.
export function bindChest(rig,shape,v,{indices,weights,stride}) {
  const bottom=lowerRibHeight(shape,rig.anchors)
  const {spine_01,spine_02,spine_03}=rig.byName
  const s=shape.height/174
  const ramp=x=>Math.min(1,Math.max(0,x))
  const smooth=x=>x*x*(3-2*x)
  for (let i=0,k=0;i<v.length;i+=3,k+=stride) {
    const above=ramp(((v[i+1]-bottom)/s+.10)/.14)
    const side=ramp(Math.abs(v[i])/(.115*s))
    // Centre the front-to-back transition on the spine. On shallow
    // chests the lateral ribs can reach this plane during rotation.
    const front=ramp(.5+(v[i+2]-rig.anchors['spine-2'].z)/(.07*s))
    const fraction=smooth(above)*smooth(side)*front
    if (!fraction) continue
    let next=k,transfer=0
    for (let j=k;j<k+stride && weights[j];j++) {
      const id=indices[j]
      let w=weights[j]
      if (id===spine_01.index || id===spine_02.index) {
        transfer+=w*fraction
        w*=1-fraction
      }
      if (w) {indices[next]=id;weights[next++]=w}
    }
    if (!transfer) continue
    if (next===k+stride) throw Error('胸廓蒙皮权重超出容量')
    indices[next]=spine_03.index
    weights[next++]=transfer
    if (next<k+stride) weights[next]=0
  }
}

// Keep axial twist away from the axilla and elbow, and blend it in along
// the shaft. The atlas and the cast sample the same bind-space ramp.
export function splitTwist(rig, positions, source, strength, stride) {
  const indices=new Uint8Array(positions.length/3*(stride+2))
  const weights=new Float32Array(indices.length)
  const v=new Vector3()
  for (let i=0; i<source.length; i+=stride) {
    let k=i+2*i/stride
    for (let j=i; j<i+stride && strength[j]; j++) {
      const bone=rig.skinBones[source[j]]
      const w=strength[j]
      if (!bone.swing) {
        indices[k]=bone.index
        weights[k++]=w
        continue
      }
      v.fromArray(positions,3*i/stride).sub(bone.head).applyQuaternion(bone.inverse)
      const fraction=-v.y/bone.length
      const t=Math.max(0,Math.min(1,bone.name.startsWith('upper') ? (fraction-.04)/.62 : (fraction-.06)/.87))
      const turn=t*t*(3-2*t)
      indices[k]=turn>.5?bone.index:bone.swing.index
      weights[k++]=w*Math.max(turn,1-turn)
      if (turn>0 && turn<1) {
        indices[k]=turn>.5?bone.swing.index:bone.index
        weights[k++]=w*Math.min(turn,1-turn)
      }
    }
  }
  return {indices,weights,stride:stride+2}
}

// Translation encoded by .5 * (tx,ty,tz,0) * rotation.
// Real and dual parts are interleaved per bone.
export function palette(bones, result={data:new Float32Array(bones.length*8)}) {
  const dst=result.data
  for (const b of bones) {
    const {x,y,z,w} = b.q
    const {x:a,y:c,z:d} = b.shift
    const i = b.index*8
    dst[i] = x
    dst[i+1] = y
    dst[i+2] = z
    dst[i+3] = w
    dst[i+4] = .5*(a*w+c*z-d*y)
    dst[i+5] = .5*(c*w+d*x-a*z)
    dst[i+6] = .5*(d*w+a*y-c*x)
    dst[i+7] = -.5*(a*x+c*y+d*z)
  }
  // At most two inverted arms. A few torso points use both swings,
  // so each branch must keep the other arm's interpolation intact.
  const arms=bones.filter(b=>b.swing?.fade)
  function variants(data,i) {
    if (i===arms.length) return {data}
    const b=arms[i],{index,fade}=b.swing
    const full=data.slice()
    full.copyWithin(index*8,b.index*8,b.index*8+8)
    return {index,fade,base:variants(data,i+1),full:variants(full,i+1)}
  }
  result.variants=arms.length ? variants(dst,0) : null
  return result
}

// Dual quaternion skinning (Kavan et al., 2008). The sign of a relative
// half-turn is ambiguous. Transfer only that influence to point blending
// as the dot product approaches zero. A tiny third weight must not switch
// the other bones to a different blend. No dependence on frame history.
function skinPoint(src,dst,mats,indices,weights,stride,i,j) {
  const first = indices[j]*8
  const u=src[i], v=src[i+1], r=src[i+2]
  let x=0, y=0, z=0, w=0, a=0, b=0, c=0, d=0
  let sum=0,linear=0,lx=0,ly=0,lz=0
  for (let k=j; k<j+stride; k++) {
    let t = weights[k]
    if (t === 0) break
    sum+=t
    const p = indices[k]*8
    if (k!==j) {
      const X=mats[p],Y=mats[p+1],Z=mats[p+2],W=mats[p+3]
      const dot=X*mats[first]+Y*mats[first+1]+Z*mats[first+2]+W*mats[first+3]
      const h=Math.abs(dot)/.18
      if (h<1) {
        const f=t*(1-h*h*(3-2*h))
        const A=mats[p+4],B=mats[p+5],C=mats[p+6],D=mats[p+7]
        const tx=Y*r-Z*v,ty=Z*u-X*r,tz=X*v-Y*u
        lx+=f*(W*tx+Y*tz-Z*ty+W*A-D*X+Y*C-Z*B)
        ly+=f*(W*ty+Z*tx-X*tz+W*B-D*Y+Z*A-X*C)
        lz+=f*(W*tz+X*ty-Y*tx+W*C-D*Z+X*B-Y*A)
        linear+=f
        t-=f
      }
      if (dot<0) t=-t
    }
    x+=mats[p]*t
    y+=mats[p+1]*t
    z+=mats[p+2]*t
    w+=mats[p+3]*t
    a+=mats[p+4]*t
    b+=mats[p+5]*t
    c+=mats[p+6]*t
    d+=mats[p+7]*t
  }
  const scale=linear ? 2/sum : 0
  const s=(2-scale*linear)/(x*x+y*y+z*z+w*w)
  const tx=y*r-z*v, ty=z*u-x*r, tz=x*v-y*u
  dst[i]   = u+s*(w*tx+y*tz-z*ty + w*a-d*x+y*c-z*b)+scale*lx
  dst[i+1] = v+s*(w*ty+z*tx-x*tz + w*b-d*y+z*a-x*c)+scale*ly
  dst[i+2] = r+s*(w*tz+x*ty-y*tx + w*c-d*z+x*b-y*a)+scale*lz
}

export function skin(src,dst,{data,variants},indices,weights,stride=4) {
  // Interpolate in point space so even the reference quaternion can
  // pass through the singularity. Evaluate only the affected branches.
  function blend(node,i,j) {
    if (node.data) return skinPoint(src,dst,node.data,indices,weights,stride,i,j)
    blend(node.base,i,j)
    for (let k=j;k<j+stride && weights[k];k++) {
      if (indices[k]!==node.index) continue
      const x=dst[i],y=dst[i+1],z=dst[i+2]
      blend(node.full,i,j)
      dst[i]=x+node.fade*(dst[i]-x)
      dst[i+1]=y+node.fade*(dst[i+1]-y)
      dst[i+2]=z+node.fade*(dst[i+2]-z)
      break
    }
  }
  for (let i=0,j=0;i<src.length;i+=3,j+=stride) {
    if (variants) blend(variants,i,j)
    else skinPoint(src,dst,data,indices,weights,stride,i,j)
  }
}

export function geometry(positions, indices) {
  const geom = new BufferGeometry()
  geom.setIndex(new BufferAttribute(indices,1))
  geom.setAttribute('position', new BufferAttribute(positions,3).setUsage(DynamicDrawUsage))
  geom.setAttribute('normal', new BufferAttribute(new Float32Array(positions.length),3).setUsage(DynamicDrawUsage))
  geom.boundingBox = new Box3()
  geom.boundingSphere = new Sphere()
  return geom
}

export function refresh(geom,faces=geom.index.array) {
  // Avoid hundreds of thousands of BufferAttribute reads per pointer move.
  const {position, normal} = geom.attributes
  const v = position.array, n = normal.array, f = faces
  n.fill(0)
  for (let i=0; i<f.length; i+=3) {
    const a=f[i]*3, b=f[i+1]*3, c=f[i+2]*3
    const ux=v[b]-v[a], uy=v[b+1]-v[a+1], uz=v[b+2]-v[a+2]
    const vx=v[c]-v[a], vy=v[c+1]-v[a+1], vz=v[c+2]-v[a+2]
    const x=uy*vz-uz*vy, y=uz*vx-ux*vz, z=ux*vy-uy*vx
    n[a]+=x; n[a+1]+=y; n[a+2]+=z
    n[b]+=x; n[b+1]+=y; n[b+2]+=z
    n[c]+=x; n[c+1]+=y; n[c+2]+=z
  }
  let lx=Infinity, ly=Infinity, lz=Infinity, hx=-Infinity, hy=-Infinity, hz=-Infinity
  for (let i=0; i<v.length; i+=3) {
    const x=n[i], y=n[i+1], z=n[i+2]
    const inv=1/(Math.sqrt(x*x+y*y+z*z)||1)
    n[i]=x*inv; n[i+1]=y*inv; n[i+2]=z*inv
    lx=Math.min(lx,v[i]); ly=Math.min(ly,v[i+1]); lz=Math.min(lz,v[i+2])
    hx=Math.max(hx,v[i]); hy=Math.max(hy,v[i+1]); hz=Math.max(hz,v[i+2])
  }
  geom.boundingBox.min.set(lx,ly,lz)
  geom.boundingBox.max.set(hx,hy,hz)
  geom.boundingBox.getBoundingSphere(geom.boundingSphere)
  position.needsUpdate = normal.needsUpdate = true
}

// One Catmull-Clark pass on closed quads. Build connectivity only once.
// Vertex ids remain stable for joint picking and the original mesh stays
// available for the low-cost preview and contact calculations.
export class Subdivision {
  constructor(count, quads) {
    this.count = count
    this.quads = quads
    const valence = this.valence = new Uint8Array(count)
    const edgeIds = new Uint32Array(quads.length)
    const map = new Map(), edges = []
    const nf = this.faceCount = quads.length/4
    for (let i=0; i<quads.length; i++) {
      const a = quads[i], b = quads[(i&~3)+((i+1)&3)]
      const key = a<b ? a*count+b : b*count+a
      valence[a]++
      if (map.has(key)) {
        const edge = map.get(key)
        edges[4*edge+3] = count+(i>>2)
        edgeIds[i] = count+nf+edge
      } else {
        const edge = edges.length/4
        map.set(key,edge)
        edges.push(a,b,count+(i>>2),0)
        edgeIds[i] = count+nf+edge
      }
    }
    if (edges.length !== quads.length*2 || edges.some((v,i) => i%4===3 && !v)) {
      throw Error('表面必须由封闭的四边形组成')
    }
    this.edges = Uint32Array.from(edges)
    const indices = new Uint32Array(quads.length*6)
    for (let i=0; i<quads.length; i++) {
      const face = count+(i>>2)
      indices.set([quads[i],edgeIds[i],face,quads[i],face,edgeIds[(i&~3)+((i+3)&3)]],6*i)
    }
    this.output = new Float32Array(3*(count+nf+map.size))
    this.geom = geometry(this.output,indices)
  }

  interpolate(input,output) {
    const {count,faceCount,quads,edges,valence} = this
    output.fill(0,0,3*count)
    for (let i=0, f=count*3; i<quads.length; i+=4,f+=3) {
      const a=quads[i]*3, b=quads[i+1]*3, c=quads[i+2]*3, d=quads[i+3]*3
      for (let j=0; j<3; j++) {
        const center = .25*(input[a+j]+input[b+j]+input[c+j]+input[d+j])
        output[f+j] = center
        output[a+j] += center+input[b+j]
        output[b+j] += center+input[c+j]
        output[c+j] += center+input[d+j]
        output[d+j] += center+input[a+j]
      }
    }
    for (let i=0; i<count; i++) {
      const n = valence[i], a = 1/(n*n), b = 1-2/n
      for (let k=i*3; k<i*3+3; k++) output[k] = a*output[k]+b*input[k]
    }
    for (let i=0, j=(count+faceCount)*3; i<edges.length; i+=4, j+=3) {
      const a=edges[i]*3, b=edges[i+1]*3, c=edges[i+2]*3, d=edges[i+3]*3
      for (let k=0; k<3; k++) output[j+k] = .25*(input[a+k]+input[b+k]+output[c+k]+output[d+k])
    }
  }

  update(input) {
    this.interpolate(input,this.output)
    refresh(this.geom)
  }
}
