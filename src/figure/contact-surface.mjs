import {Triangle,Vector3} from 'three'

// Topology is immutable, positions are not. Split once in atlas coordinates
// and refit only obstacles which actually receive interior queries this pass.
export class ContactSurface {
  constructor(part,faces,source) {
    this.faces=faces
    const ids=this.order=Uint32Array.from({length:part.faceEnd-part.faceStart},(_,i)=>3*(i+part.faceStart))
    const nodes=this.nodes=[]
    function build(begin,end) {
      const index=nodes.length
      const node={begin,end,left:0,right:0,x0:0,x1:0,y0:0,y1:0,z0:0,z1:0}
      nodes.push(node)
      if (end-begin>8) {
        const centroid=(i,a)=>source[3*faces[i]+a]+source[3*faces[i+1]+a]+source[3*faces[i+2]+a]
        let axis=0,span=-1
        for (let a=0;a<3;a++) {
          let lo=Infinity,hi=-Infinity
          for (let k=begin;k<end;k++) {
            const x=centroid(ids[k],a)
            lo=Math.min(lo,x); hi=Math.max(hi,x)
          }
          if (hi-lo>span) {axis=a;span=hi-lo}
        }
        ids.subarray(begin,end).sort((a,b)=>centroid(a,axis)-centroid(b,axis))
        const mid=(begin+end)>>1
        node.left=build(begin,mid)
        node.right=build(mid,end)
      }
      return index
    }
    build(0,ids.length)
    this.query=new Vector3()
    this.triangle=new Triangle()
    this.point=new Vector3()
    this.offset=new Vector3()
    this.stack=new Int32Array(64)
    this.candidates=new Float64Array(4*ids.length)
  }

  refit(v) {
    this.v=v
    const {nodes,faces,order}=this
    for (let i=nodes.length-1;i>=0;i--) {
      const n=nodes[i]
      if (n.left) {
        const a=nodes[n.left],b=nodes[n.right]
        n.x0=Math.min(a.x0,b.x0);n.x1=Math.max(a.x1,b.x1)
        n.y0=Math.min(a.y0,b.y0);n.y1=Math.max(a.y1,b.y1)
        n.z0=Math.min(a.z0,b.z0);n.z1=Math.max(a.z1,b.z1)
      } else {
        let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
        for (let j=n.begin;j<n.end;j++) for (let k=order[j];k<order[j]+3;k++) {
          const t=faces[k]*3,x=v[t],y=v[t+1],z=v[t+2]
          x0=Math.min(x0,x);x1=Math.max(x1,x)
          y0=Math.min(y0,y);y1=Math.max(y1,y)
          z0=Math.min(z0,z);z1=Math.max(z1,z)
        }
        n.x0=x0;n.x1=x1;n.y0=y0;n.y1=y1;n.z0=z0;n.z1=z1
      }
    }
  }

  faceAt(i) {
    const {faces,triangle,v}=this
    triangle.a.fromArray(v,3*faces[i])
    triangle.b.fromArray(v,3*faces[i+1])
    triangle.c.fromArray(v,3*faces[i+2])
    return triangle
  }

  // Binding only needs the closest triangle, in source units. The contact
  // solver also collects neighbouring exits within a soft margin in metres.
  nearest(x,y,z,c) {
    const {stack,nodes,order,query,point}=this
    query.set(x,y,z)
    let face=-1,count=0,top=1,best=Infinity,limit=Infinity
    stack[0]=0
    while (top) {
      const n=nodes[stack[--top]]
      if (distance2(n,x,y,z)>limit) continue
      if (n.left) {
        const a=distance2(nodes[n.left],x,y,z),b=distance2(nodes[n.right],x,y,z)
        stack[top++]=a<b?n.right:n.left
        stack[top++]=a<b?n.left:n.right
        continue
      }
      for (let k=n.begin;k<n.end;k++) {
        const i=order[k]
        this.faceAt(i).closestPointToPoint(query,point).sub(query)
        const d=point.lengthSq()
        if (!(d<limit)) continue
        if (d<best) {
          best=d
          face=i
          limit=c ? (1.64*Math.sqrt(d)+.00055)**2 : d
        }
        if (!c) continue
        c[count++]=d;c[count++]=point.x;c[count++]=point.y;c[count++]=point.z
      }
    }
    return {face,best,limit,count}
  }

  anchor(x,y,z,weights) {
    const {face}=this.nearest(x,y,z)
    const tri=this.faceAt(face)
    tri.closestPointToPoint(this.query,this.point)
    if (!tri.getBarycoord(this.point,weights)) throw Error('Degenerate attachment triangle')
    return face
  }

  // Smooth competing exits near the medial axis. The closest point on
  // a triangle can slide onto an edge or vertex without a face-normal jump.
  exit(x,y,z,clearance) {
    const {candidates:c,offset}=this
    const {count,best,limit}=this.nearest(x,y,z,c)
    offset.set(0,0,0)
    if (!count || !best) return offset
    let total=0
    for (let i=0;i<count;i+=4) {
      if (c[i]>=limit) continue
      const w=((limit-c[i])/(limit-best))**2
      total+=w
      offset.x+=w*c[i+1];offset.y+=w*c[i+2];offset.z+=w*c[i+3]
    }
    const depth=Math.sqrt(best)
    const amount=Math.min(.004,depth+clearance*depth/(depth+.00007))
    return offset.multiplyScalar(amount/(total*Math.max(depth,offset.length()/total)))
  }
}

function distance2(n,x,y,z) {
  const u=Math.max(n.x0-x,0,x-n.x1)
  const v=Math.max(n.y0-y,0,y-n.y1)
  const w=Math.max(n.z0-z,0,z-n.z1)
  return u*u+v*v+w*w
}
