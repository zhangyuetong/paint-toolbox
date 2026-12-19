import {ContactSurface} from './contact-surface.mjs'
import {layerOrder} from './muscle-anatomy.mjs'
import {Vector3} from 'three'

// Position constraints between neighbouring muscle bellies. Work from a
// single snapshot, so the order of the parts never moves one side first.
// Re-bin the posed triangles, allowing the point of contact to slide.
const cell=.004
const incidentalDepth=.001

// Only a declared cover yields to its support. Otherwise nearby pieces
// are eligible in either direction, including on opposite body sides.
function relation(p,q) {
  if (p===q) return -1
  if (!p.soft) return +q.supports.has(p)
  if (p.side!==q.side) return 0
  const m=q.material
  if ((m.peers && m.peers===p.material.peers) || m.against?.includes(p.space)) return 1
  return p.material.against?.includes(q.space) ? -1 : 0
}

function bounds(p,v) {
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  for (let i=p.start*3;i<(p.start+p.count)*3;i+=3) {
    x0=Math.min(x0,v[i]); x1=Math.max(x1,v[i])
    y0=Math.min(y0,v[i+1]); y1=Math.max(y1,v[i+1])
    z0=Math.min(z0,v[i+2]); z1=Math.max(z1,v[i+2])
  }
  return {x0,y0,z0,x1,y1,z1}
}

export class MuscleContact {
  constructor(parts,faces,bones,layer) {
    this.faces=faces
    this.boneFaces=bones.mesh.geometry.index.array
    this.coefficients=new Float64Array(10*Math.max(...[...bones.parts,...layer.parts].map(p=>p.faceEnd-p.faceStart)))
    this.head=new Int32Array(2048)
    this.next=new Int32Array(16384)
    this.face=new Int32Array(16384)
    this.sheets=[]
    this.local=new Float32Array(layer.base.length)
    for (const p of parts) {
      const m=p.material
      // Use the actual atlas instances: an endpoint may belong to a
      // midline bone, a distinct forearm shaft, or a soft structure.
      const supports=p.supports=new Set(p.anchors.map(a=>a.bone))
      for (const {target} of [...p.origin,...p.insertion]) {
        if (!target.soft) supports.add(target)
      }
      if (m.bones) for (const q of bones.parts) {
        if ((!q.side || q.side===p.side) && m.bones.includes(q.label)) supports.add(q)
      }
    }
    this.moving=parts
    this.obstacles=[...parts,...bones.parts].map(part=>({part,priority:Int8Array.from(parts,q=>relation(part,q)),
      surface:new ContactSurface(part,part.soft?faces:this.boneFaces,part.soft?layer.points:bones.points)}))
    this.weights=new Float32Array(layer.base.length/3)
    for (const side of ['l','r']) for (const rule of layerOrder) {
      const select=labels=>parts.filter(p=>p.side===side && labels.includes(p.label))
      this.sheets.push({frame:rule.frame,cover:select(rule.cover),deep:select(rule.deep)})
    }
  }

  // The atlas stores a proximity mask for a split aponeurosis. Bind it
  // on the source geometry so folds cannot switch sides in a deep bend.
  // Follow only the driver's change relative to the common skinning
  // field. The bony ends remain in the original attachment frame.
  bindSheaths(parts,points) {
    const sheets=new Map(),weights=new Vector3()
    for (const part of parts) {
      const target=part.material.sharedSheath
      if (!target || target===part.label) continue
      const driver=parts.find(q=>q.label===target && q.side===part.side)
      if (!driver) throw Error('Missing sheath support '+part.title)
      // Interpolate on the local surface. Snapping to one vertex creates
      // steps across the thin sheet when the underlying muscle shortens.
      const {surface}=this.obstacles.find(o=>o.part===driver)
      if (surface.v!==points) surface.refit(points)
      const links=[]
      for (let k=0;k<part.count;k++) {
        const w=part.sheath[k]/255*(1-part.baseWeight[k]/255)
        if (!w) continue
        const a=3*(part.start+k)
        const face=surface.anchor(points[a],points[a+1],points[a+2],weights)
        for (let i=0;i<3;i++) {
          const share=w*weights.getComponent(i)
          if (share>0) links.push(a,3*(this.faces[face+i]-driver.start),share)
        }
      }
      if (!links.length) continue
      if (!sheets.has(driver)) sheets.set(driver,{driver,base:new Float32Array(3*driver.count),layers:[]})
      sheets.get(driver).layers.push({part,links:Float32Array.from(links)})
    }
    return [...sheets.values()]
  }

  index(p,v,box,f=this.faces) {
    const {x0,y0,x1,y1}=box, coef=this.coefficients
    const width=this.width=1+Math.floor((x1-x0)/cell)
    const size=width*(1+Math.floor((y1-y0)/cell))
    if (size>this.head.length) this.head=new Int32Array(size)
    this.head.fill(-1,0,size)
    let n=0
    for (let i=p.faceStart*3;i<p.faceEnd*3;i+=3) {
      const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3
      const ux=v[b]-v[a],uy=v[b+1]-v[a+1],vx=v[c]-v[a],vy=v[c+1]-v[a+1]
      const det=ux*vy-uy*vx
      if (Math.abs(det)<1e-14) continue
      const uz=v[b+2]-v[a+2],vz=v[c+2]-v[a+2],k=10*(i/3-p.faceStart)
      coef[k]=v[a]; coef[k+1]=v[a+1]; coef[k+2]=v[a+2]
      coef[k+3]=vy/det; coef[k+4]=-vx/det
      coef[k+5]=-uy/det; coef[k+6]=ux/det
      coef[k+7]=uz; coef[k+8]=vz
      coef[k+9]=Math.sign(det)
      const l=Math.floor((Math.min(v[a],v[b],v[c])-x0)/cell)
      const r=Math.floor((Math.max(v[a],v[b],v[c])-x0)/cell)
      const d=Math.floor((Math.min(v[a+1],v[b+1],v[c+1])-y0)/cell)
      const u=Math.floor((Math.max(v[a+1],v[b+1],v[c+1])-y0)/cell)
      for (let y=d;y<=u;y++) for (let x=l;x<=r;x++) {
        if (n===this.next.length) {
          const next=new Int32Array(2*n),face=new Int32Array(2*n)
          next.set(this.next); face.set(this.face)
          this.next=next; this.face=face
        }
        const j=y*width+x
        this.next[n]=this.head[j]
        this.face[n]=k
        this.head[j]=n++
      }
    }
  }

  push(p,v,box,free,delta,surface,points,clearance,incidental) {
    const {head,next,face,width,coefficients:c}=this
    const inset=incidental ? incidentalDepth : 0
    const x0=box.x0+inset,y0=box.y0+inset,z0=box.z0+inset
    const x1=box.x1-inset,y1=box.y1-inset,z1=box.z1-inset
    for (let k=p.start;k<p.start+p.count;k++) {
      const j=k*3,x=v[j],y=v[j+1],z=v[j+2]
      if (!free[k] || x<x0 || x>x1 || y<y0 || y>y1 || z<z0 || z>z1) continue
      const bin=Math.floor((x-box.x0)/cell)+width*Math.floor((y-box.y0)/cell)
      let winding=0
      for (let h=head[bin];h!==-1;h=next[h]) {
        const i=face[h],rx=x-c[i]+1e-10,ry=y-c[i+1]+2e-10
        const s=rx*c[i+3]+ry*c[i+4]
        if (s<0 || s>1) continue
        const t=rx*c[i+5]+ry*c[i+6]
        if (t<0 || s+t>1) continue
        const d=c[i+2]+s*c[i+7]+t*c[i+8]-z
        // This ray hit bounds the shortest exit from above.
        if (incidental && Math.abs(d)<=inset) {winding=0;break}
        if (d>0) winding+=c[i+9]
      }
      // Winding only classifies inside/outside. Neither the ray nor the
      // camera determines the correction. Blend simultaneous constraints.
      if (!winding) continue
      if (!surface.v) surface.refit(points)
      const d=surface.exit(x,y,z,clearance)
      // Deep incidental crossings need a response, while a grazing
      // overlap must not transmit motion through unrelated tissues.
      if (incidental) {
        const depth=d.length()
        if (depth<=inset) continue
        d.multiplyScalar(Math.min(1,(depth-inset)/inset))
      }
      const w=d.lengthSq()
      if (!w) continue
      const blend=w/(this.weights[k]+w)
      this.weights[k]+=w
      delta[j]+=blend*(d.x-delta[j])
      delta[j+1]+=blend*(d.y-delta[j+1])
      delta[j+2]+=blend*(d.z-delta[j+2])
    }
  }

  // A thin sheet can pass *through* its cover and end up completely outside
  // it. Test order in a moving anatomical frame, even at zero winding.
  // Only constrain points actually under the cover. Its outline stays free.
  orderSheets(rig,v,delta,free) {
    const local=this.local,d=new Vector3()
    for (const {frame,cover,deep} of this.sheets) {
      const q=rig.byName[frame].q,inverse=q.clone().invert()
      for (const p of [...cover,...deep]) {
        for (let j=3*p.start;j<3*(p.start+p.count);j+=3) d.fromArray(v,j).applyQuaternion(inverse).toArray(local,j)
      }
      for (const p of deep) delta.fill(Infinity,p.start,p.start+p.count)
      for (const surface of cover) {
        const box=bounds(surface,local)
        this.index(surface,local,box)
        const {head,next,face,width,coefficients:c}=this
        for (const p of deep) for (let k=p.start;k<p.start+p.count;k++) {
          const x=local[k*3],y=local[k*3+1]
          if (x<box.x0 || x>box.x1 || y<box.y0 || y>box.y1) continue
          const bin=Math.floor((x-box.x0)/cell)+width*Math.floor((y-box.y0)/cell)
          for (let h=head[bin];h!==-1;h=next[h]) {
            const j=face[h],rx=x-c[j],ry=y-c[j+1]
            const s=rx*c[j+3]+ry*c[j+4],t=rx*c[j+5]+ry*c[j+6]
            if (s<0 || t<0 || s+t>1) continue
            delta[k]=Math.min(delta[k],c[j+2]+s*c[j+7]+t*c[j+8])
          }
        }
      }
      d.set(0,0,1).applyQuaternion(q)
      for (const p of deep) for (let k=p.start;k<p.start+p.count;k++) {
        if (!free[k] || !Number.isFinite(delta[k])) continue
        const w=p.material.span ? p.attachment[k-p.start]/255 : .5
        const distance=delta[k]-local[k*3+2]
        // Ignore other folds which only overlap in projection.
        if (distance>.014) continue
        const amount=Math.min(.009,distance+.003)*Math.min(1,12*w,12*(1-w))
        if (amount<=0) continue
        v[3*k]+=amount*d.x; v[3*k+1]+=amount*d.y; v[3*k+2]+=amount*d.z
      }
    }
  }

  project(v,free,delta,skeleton,moving,discover) {
    this.weights.fill(0)
    const boxes=[]
    for (const p of moving) boxes[p.slot]=bounds(p,v)
    for (const {part:p,surface,priority} of this.obstacles) {
      const points=p.soft?v:skeleton
      const a=boxes[p.slot]??bounds(p,points)
      let indexed=false
      surface.v=null
      for (const q of moving) {
        const kind=priority[q.slot]
        if (kind<0 || (!kind && !discover)) continue
        const b=boxes[q.slot]
        if (a.x1<b.x0 || a.x0>b.x1 || a.y1<b.y0 || a.y0>b.y1 || a.z1<b.z0 || a.z0>b.z1) continue
        const m=q.material
        const shared=m.sharedSheath && m.sharedSheath===p.material?.sharedSheath
        if (!indexed) this.index(p,points,a,p.soft?this.faces:this.boneFaces)
        indexed=true
        this.push(q,v,a,free,delta,surface,points,kind && !shared ? m.clearance : 0,!kind)
      }
    }
  }
}
