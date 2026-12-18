// Squared Euclidean distance to the nearest ink pixel, via lower envelopes
// of parabolas. Rows and columns are independent one-dimensional transforms.
function squaredDistance(ink,w,h){
  const d=new Uint32Array(ink.length),len=Math.max(w,h)
  const v=new Int32Array(len),z=new Float64Array(len+1),f=new Float64Array(len)
  const far=w*w+h*h+1
  for(let i=0;i<ink.length;i++)d[i]=ink[i]?0:far
  function line(start,stride,count){
    for(let i=0;i<count;i++)f[i]=d[start+i*stride]
    let k=0
    v[0]=0;z[0]=-Infinity;z[1]=Infinity
    for(let i=1;i<count;i++){
      let s
      while(true){
        const j=v[k]
        s=(f[i]-f[j])/(2*(i-j))+(i+j)/2
        if(s>z[k])break
        k--
      }
      v[++k]=i;z[k]=s;z[k+1]=Infinity
    }
    k=0
    for(let i=0;i<count;i++){
      while(z[k+1]<i)k++
      d[start+i*stride]=f[v[k]]+(i-v[k])**2
    }
  }
  for(let y=0;y<h;y++)line(y*w,1,w)
  for(let x=0;x<w;x++)line(x,w,h)
  return d
}

function topology(ink,w,h,gap,sensitivity=15,outerOnly=true){
  if(!ink.includes(1))return []
  const n=w*h,d=squaredDistance(ink,w,h)
  const order=new Int32Array(n)
  let count=0
  for(let i=0;i<n;i++)if(d[i])order[count++]=i
  const sorted=order.subarray(0,count)
  sorted.sort((a,b)=>d[b]-d[a])
  const parent=new Int32Array(n+1).fill(-1)
  const basin=new Int32Array(n).fill(-1)
  const outside=n
  parent[outside]=outside
  const border=i=>i<w||i>=n-w||i%w===0||i%w===w-1
  const threshold=1-sensitivity/100
  function root(i){
    while(parent[i]!==i){
      parent[i]=parent[parent[i]]
      i=parent[i]
    }
    return i
  }
  function neighbors(i,visit){
    if(i>=w)visit(i-w)
    if(i<n-w)visit(i+w)
    if(i%w)visit(i-1)
    if(i%w<w-1)visit(i+1)
  }
  // Kruskal in descending edge capacity min(Di,Dj). The virtual exterior
  // always survives. A merge into it occurs at the widest escape radius.
  let active
  function merge(j){
    if(parent[j]<0)return
    let a=root(active),b=root(j)
    if(a===b)return
    if(a===outside||(b!==outside&&d[a]>d[b]))[a,b]=[b,a]
    parent[a]=b
    const saddle=Math.sqrt(d[active])
    if(d[a]>d[active]&&1-saddle/Math.sqrt(d[a])>=threshold&&2*saddle<=gap+1){
      basin[a]=a
    }
  }
  for(const i of sorted){
    active=i;parent[i]=i
    if(border(i)){merge(outside);basin[i]=outside}
    neighbors(i,merge)
  }
  // Flood from persistent peaks by descending clearance. Equal levels
  // use FIFO order. Retain all interfaces, including parallel passages.
  const heads=new Map(),tails=new Map()
  for(const i of sorted)if(parent[i]===i)basin[i]=i
  parent.fill(-1)
  function enqueue(i,level){
    if(heads.has(level))parent[tails.get(level)]=i
    else heads.set(level,i)
    tails.set(level,i)
  }
  for(const i of sorted){
    if(basin[i]>=0)enqueue(i,d[i])
  }
  let level
  function expand(j){
    if(!d[j]||basin[j]>=0)return
    basin[j]=basin[active]
    enqueue(j,Math.min(level,d[j]))
  }
  for(const p of sorted){
    level=d[p]
    if(!heads.has(level))continue
    active=heads.get(level)
    while(active>=0){
      neighbors(active,expand)
      active=parent[active]
    }
    heads.delete(level);tails.delete(level)
  }
  const cut=new Uint8Array(n)
  function interfaceAt(i,j){
    const a=basin[i],b=basin[j]
    if(a<0||b<0||a===b)return
    if(outerOnly&&a!==outside&&b!==outside)return
    cut[i]=1
  }
  for(let i=0;i<n;i++){
    if(i%w<w-1)interfaceAt(i,i+1)
    if(i<n-w)interfaceAt(i,i+w)
  }
  const sites=groupCuts(cut,w,h,order)
  const result=[]
  for(const site of sites){
    let saddle=0,peak=Infinity,center
    for(const i of site.pixels)neighbors(i,j=>{
      if(j<i||basin[j]<0||basin[j]===basin[i])return
      const capacity=Math.min(d[i],d[j])
      if(capacity>saddle){saddle=capacity;center=i}
      for(const a of [basin[i],basin[j]])if(a!==outside)peak=Math.min(peak,d[a])
    })
    const score=1-Math.sqrt(saddle/peak)
    if(!saddle||score<threshold||2*Math.sqrt(saddle)>gap+1)continue
    const radius=Math.ceil(3*Math.sqrt(saddle))+2
    const seam=localSeam(ink,w,h,basin,center,radius,gap)
    const pixels=seam.length&&seam.length<=site.pixels.length?seam:site.pixels
    if(pixels.length>gap)continue
    const xs=Array.from(pixels,p=>p%w),ys=Array.from(pixels,p=>Math.floor(p/w))
    const l=Math.min(...xs),t=Math.min(...ys),r=Math.max(...xs),b=Math.max(...ys)
    result.push({score,x:(l+r+1)/2,y:(t+b+1)/2,size:Math.max(r-l,b-t)+1,
      pixels:Int32Array.from(pixels)})
  }
  return result.sort((a,b)=>b.score-a.score)
}
if(typeof module!=='undefined')module.exports={topology,squaredDistance}
// Minimum vertex cut in a local four-neighbor grid. A white pixel has
// capacity one; links between pixels and the two terminal rims are infinite.
function localSeam(ink,w,h,basin,center,radius,gap){
  const x=center%w,y=Math.floor(center/w)
  const left=Math.max(0,x-radius),top=Math.max(0,y-radius)
  const W=Math.min(w,x+radius+1)-left,H=Math.min(h,y+radius+1)-top
  const source=2*W*H,sink=source+1,inf=gap+1
  const edges=Array.from({length:sink+1},()=>[])
  function link(a,b,cap){
    const u={to:b,cap},v={to:a,cap:0}
    u.reverse=v;v.reverse=u
    edges[a].push(u);edges[b].push(v)
  }
  const original=i=>left+i%W+(top+Math.floor(i/W))*w
  for(let i=0;i<W*H;i++){
    const p=original(i)
    if(ink[p])continue
    const rim=i<W||i>=W*(H-1)||i%W===0||i%W===W-1
    link(2*i,2*i+1,rim?inf:1)
    if(rim){
      if(basin[p]===basin[center])link(source,2*i,inf)
      else link(2*i+1,sink,inf)
    }
    for(const j of [i%W?i-1:-1,i-W]){
      if(j<0||ink[original(j)])continue
      link(2*i+1,2*j,inf);link(2*j+1,2*i,inf)
    }
  }
  const q=new Int32Array(edges.length),prev=new Array(edges.length)
  for(let k=0;k<=gap;k++){
    prev.fill(null);prev[source]=true
    let tail=1;q[0]=source
    for(let i=0;i<tail&&!prev[sink];i++){
      for(const e of edges[q[i]])if(e.cap&&!prev[e.to]){
        prev[e.to]=e;q[tail++]=e.to
      }
    }
    if(!prev[sink]){
      const path=[]
      for(let i=0;i<W*H;i++)if(prev[2*i]&&!prev[2*i+1])path.push(original(i))
      return path
    }
    for(let j=sink;j!==source;){
      const e=prev[j]
      e.cap--;e.reverse.cap++;j=e.reverse.to
    }
  }
  return []
}
