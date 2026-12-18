function analyze(ink,w,h,gap,mode,points=[],sensitivity=15,outerOnly=true){
  if(mode==='topology')return topology(ink,w,h,gap,sensitivity,outerOnly)
  if(mode==='original')return detect(ink,w,h,gap)
  const n=w*h,r=gap/2,q=new Int32Array(n),cut=new Uint8Array(n)
  const dirs=[1,w,-1,-w], around=[-w,1-w,1,w+1,w,w-1,-1,-w-1]
  const x=i=>i%w,y=i=>Math.floor(i/w)
  const index=(a,b)=>a>=0&&b>=0&&a<w&&b<h?b*w+a:-1
  function each(i,f){
    if(x(i)<w-1)f(i+1,0)
    if(i<n-w)f(i+w,1)
    if(x(i))f(i-1,2)
    if(i>=w)f(i-w,3)
  }
  const labels=new Int32Array(n)
  let tail=0
  function borders(){
    for(let i=0;i<n;i++)if(labels[i]){
      for(const j of [x(i)<w-1?i+1:-1,i+w])
        if(labels[j]&&labels[i]!==labels[j])cut[i]=1
    }
  }
  // Close all candidate seams temporarily. Reopen the widest ones first
  // when a side is only a sliver, preserving parallel leaks between large basins.
  function significantCuts(){
    const seams=[],blocked=ink.slice()
    for(let scale=Math.min(4,gap);;scale=Math.min(gap,scale*2)){
      for(const site of detect(blocked,w,h,scale,8)){
        seams.push(site)
        for(const p of site.pixels)blocked[p]=1
      }
      if(scale===gap)break
    }
    const area=new Int32Array(n+1)
    let id=0
    function fill(j){
      if(!blocked[j]&&!labels[j]){
        labels[j]=id
        q[tail++]=j
      }
    }
    for(let i=0;i<n;i++)if(!blocked[i]&&!labels[i]){
      id++;tail=0;fill(i)
      for(let k=0;k<tail;k++)each(q[k],fill)
      area[id]=tail
    }
    const parent=new Int32Array(id+1)
    function root(a){
      while(parent[a]){a=parent[a]}
      return a
    }
    function sides(site){
      const ids=new Set()
      function add(j){if(labels[j])ids.add(root(labels[j]))}
      for(const p of site.pixels)each(p,add)
      return Array.from(ids).sort((a,b)=>area[b]-area[a])
    }
    const minArea=Math.max(36,Math.ceil(n*.005))
    const kept=[]
    for(const site of seams.sort((a,b)=>b.size-a.size)){
      const ids=sides(site)
      const edge=site.pixels.some(i=>!x(i)||!y(i)||x(i)===w-1||y(i)===h-1)
      if(!edge&&ids.length>1&&area[ids[1]]>=Math.max(minArea,10*site.size**2)){
        kept.push(site)
        continue
      }
      if(!ids.length)continue
      const first=ids[0]
      for(const other of ids.slice(1)){
        parent[other]=first
        area[first]+=area[other]
      }
      for(const p of site.pixels)labels[p]=first
      area[first]+=site.pixels.length
    }
    const result=kept.filter(s=>sides(s).length>1)
    if(mode==='outline'){
      const exterior=new Set()
      function markBorder(i){
        if(labels[i])exterior.add(root(labels[i]))
      }
      for(let a=0;a<w;a++){markBorder(a);markBorder(n-w+a)}
      for(let b=0;b<n;b+=w){markBorder(b);markBorder(b+w-1)}
      return result.filter(site=>{
        const adjacent=sides(site)
        return adjacent.some(id=>exterior.has(id))&&adjacent.some(id=>!exterior.has(id))
      })
    }
    return result
  }
  if(mode==='impact'||mode==='outline')return significantCuts()
  // Two-pass chamfer distance, axial cost 3 and diagonal cost 4.
  function distance(mask){
    const d=new Uint16Array(n)
    for(let pass=0;pass<2;pass++){
      const step=pass?-1:1
      for(let i=pass?n-1:0;i>=0&&i<n;i+=step){
        if(mask[i])continue
        const prev=i-step*w
        let v=pass?d[i]:65535
        if(x(i)!==(pass?w-1:0))v=Math.min(v,d[i-step]+3)
        if(prev>=0&&prev<n){
          v=Math.min(v,d[prev]+3)
          if(x(i))v=Math.min(v,d[prev-1]+4)
          if(x(i)<w-1)v=Math.min(v,d[prev+1]+4)
        }
        d[i]=v
      }
    }
    return d
  }
  function geometry(){
    // Zhang-Suen thinning with simultaneous deletion in each half-step.
    const a=ink.slice()
    let changed=true
    while(changed){
      changed=false
      for(let step=0;step<2;step++){
        tail=0
        for(let i=w+1;i<n-w-1;i++){
          if(!a[i]||!x(i)||x(i)===w-1)continue
          const N=a[i-w],E=a[i+1],S=a[i+w],W=a[i-1]
          if(step?(N*E*W||N*S*W):(N*E*S||E*S*W))continue
          let count=0,rises=0,last=a[i-w-1]
          for(const offset of around){
            const v=a[i+offset]
            count+=v;rises+=v>last;last=v
          }
          if(count>=2&&count<=6&&rises===1)q[tail++]=i
        }
        if(tail)changed=true
        while(tail)a[q[--tail]]=0
      }
    }
    const tips=[]
    for(let i=w+1;i<n-w-1;i++){
      if(!a[i]||!x(i)||x(i)===w-1)continue
      let p=i,prev=-1
      for(let k=0;k<6;k++){
        const next=around.map(o=>p+o).filter(j=>a[j]&&j!==prev&&Math.abs(x(j)-x(p))<=1)
        if(next.length!==1)break
        prev=p;p=next[0]
      }
      if(p===i)continue
      const dx=x(i)-x(p),dy=y(i)-y(p),len=Math.hypot(dx,dy)
      labels[i]=tips.push({i,u:dx/len,v:dy/len})
    }
    for(const t of tips){
      if(t.used)continue
      const X=x(t.i),Y=y(t.i)
      if(mode==='extend'){
        const path=[]
        for(let k=1;k<=gap+16;k++){
          const j=index(Math.round(X+k*t.u),Math.round(Y+k*t.v))
          if(j<0)break
          if(!ink[j])path.push(j)
          else if(path.length){
            if(path.length<=gap)for(const p of path)cut[p]=1
            break
          }
        }
        continue
      }
      let best,score=Infinity
      const range=gap+12
      for(let b=Math.max(0,Y-range);b<=Math.min(h-1,Y+range);b++)
        for(let a=Math.max(0,X-range);a<=Math.min(w-1,X+range);a++){
          const s=tips[labels[b*w+a]-1]
          if(!s||s.used||s===t)continue
          const dx=a-X,dy=b-Y,L=Math.hypot(dx,dy)
          const f=(dx*t.u+dy*t.v)/L,g=-(dx*s.u+dy*s.v)/L
          if(L>range||Math.min(f,g)<(mode==='curve'?.18:.5))continue
          const cost=L*(3-f-g)
          if(cost<score){best=s;score=cost}
        }
      if(!best)continue
      const dx=x(best.i)-X,dy=y(best.i)-Y,L=Math.hypot(dx,dy)
      const path=new Set()
      let hit=false
      for(let k=0;k<=Math.ceil(4*L);k++){
        const z=k/Math.ceil(4*L),m=1-z
        function coord(start,delta,u,v){
          return Math.round(start+(mode==='curve'?
            delta*z*z*(3-2*z)+L*m*z*(m*u+z*v):delta*z))
        }
        const p=index(coord(X,dx,t.u,best.u),coord(Y,dy,t.v,best.v))
        if(p<0){hit=true;break}
        if(ink[p]){if(path.size)hit=true}
        else if(hit){path.clear();break}
        else path.add(p)
      }
      if(path.size&&path.size<=gap){
        for(const p of path)cut[p]=1
        t.used=best.used=true
      }
    }
  }
  // Unit-capacity undirected grid. Seed disks act as source and sink.
  function mincut(){
    const flow=new Int8Array(4*n),parent=new Int8Array(n)
    for(let k=0;k<2;k++){
      const p=points[k]
      for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
        const j=index(x(p)+a,y(p)+b)
        if(j>=0&&!ink[j]&&a*a+b*b<=r*r){
          if(labels[j]&&labels[j]!==k+1)throw Error('两个标记太近，请重新选点')
          labels[j]=k+1
        }
      }
    }
    for(let iter=0;iter<=gap;iter++){
      parent.fill(-1);tail=0
      for(let i=0;i<n;i++)if(labels[i]===1){parent[i]=4;q[tail++]=i}
      let end=-1
      for(let k=0;k<tail&&end<0;k++){
        const i=q[k]
        each(i,(j,d)=>{
          if(!ink[j]&&parent[j]<0&&flow[4*i+d]<1){
            parent[j]=d;q[tail++]=j
            if(labels[j]===2)end=j
          }
        })
      }
      if(end<0){
        for(let k=0;k<tail;k++){
          const i=q[k]
          each(i,j=>{if(!ink[j]&&parent[j]<0)cut[i]=1})
        }
        return
      }
      while(parent[end]!==4){
        const d=parent[end],p=end-dirs[d]
        flow[4*p+d]++;flow[4*end+(d+2)%4]--
        end=p
      }
    }
    throw Error('最小割超过尺度预算，请调大尺度或重新选点')
  }
  let clearance
  function regions(d){
    clearance=d
    const limit=3*r
    let id=0
    if(mode==='close'){
      // Separable square closing with clipped image boundaries.
      let input=ink
      for(const dilation of [true,false])for(const horizontal of [true,false]){
        const output=new Uint8Array(n),len=horizontal?w:h,step=horizontal?1:w
        for(let row=0;row<n/len;row++){
          const start=horizontal?row*w:row
          let sum=0
          for(let k=-r;k<len;k++){
            if(k+r<len)sum+=input[start+(k+r)*step]
            if(k>r)sum-=input[start+(k-r-1)*step]
            if(k>=0)output[start+k*step]=dilation?sum>0:sum===Math.min(len-1,k+r)-Math.max(0,k-r)+1
          }
        }
        input=output
      }
      for(let i=0;i<n;i++)cut[i]=input[i]&&!ink[i]
      return
    }
    // Descending superlevel filtration. Older (higher) peaks survive merges.
    const bucket=new Int32Array(65536).fill(-1),next=new Int32Array(n)
    for(let i=0;i<n;i++)if(d[i]){
      next[i]=bucket[d[i]];bucket[d[i]]=i
    }
    if(mode==='persist'){
      const parent=new Int32Array(n).fill(-1)
      function root(i){
        while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}
        return i
      }
      for(let level=65535;level>0;level--)for(let i=bucket[level];i>=0;i=next[i]){
        parent[i]=i
        each(i,j=>{
          if(parent[j]<0)return
          let a=root(i),b=root(j)
          if(a===b)return
          if(d[a]>d[b])[a,b]=[b,a]
          if(level<=limit&&d[a]-level>=6)labels[a]=++id
          parent[a]=b
        })
      }
      for(let i=0;i<n;i++)if(parent[i]===i)labels[i]=++id
    }else if(mode==='mask'){
      labels[points[0]]=1;labels[points[1]]=2
    }else{
      // Rolling disk uses all reachable centers; watershed uses regional maxima.
      for(let level=65535;level>limit;level--)for(let i=bucket[level];i>=0;i=next[i]){
        if(labels[i])continue
        labels[i]=++id;tail=1;q[0]=i
        let peak=true
        for(let k=0;k<tail;k++)each(q[k],j=>{
          if(d[j]>level)peak=false
          if(!labels[j]&&(mode==='ball'?d[j]>limit:d[j]===level)){
            labels[j]=id;q[tail++]=j
          }
        })
        if(mode==='water'&&!peak)for(let k=0;k<tail;k++)labels[q[k]]=-1
      }
      for(let i=0;i<n;i++)if(labels[i]<0)labels[i]=0
    }
    // Bucket priority flood by maximum bottleneck clearance.
    bucket.fill(-1)
    const last=new Int32Array(65536)
    function put(i,l){
      if(bucket[l]<0)bucket[l]=i
      else next[last[l]]=i
      last[l]=i;next[i]=-1
    }
    for(let i=0;i<n;i++)if(labels[i])put(i,mode==='ball'?limit:d[i])
    for(let l=65535;l>0;l--)while(bucket[l]>=0){
      const i=bucket[l];bucket[l]=next[i]
      each(i,j=>{
        if(d[j]&&!labels[j]){
          labels[j]=labels[i]
          put(j,mode==='ball'?limit:Math.min(l,d[j]))
        }
      })
    }
    borders()

  }
  if(mode==='mask'||mode==='graph'){
    if(points.length!==2)return []
    if(points.some(i=>ink[i]))throw Error('请在空白处选点')
  }
  if(['pair','curve','extend'].includes(mode))geometry()
  else if(mode==='graph')mincut()
  else regions(distance(ink))
  return groupCuts(cut,w,h,q).filter(s=>{
    if(mode==='close')return true
    if(clearance&&s.pixels.some(i=>clearance[i]>3*r))return false
    return s.size<=gap*2
  })
}
if(typeof module!=='undefined')module.exports={analyze}
