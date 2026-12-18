/** Ink is nonzero. Background uses four-connectivity. */
function detect(ink,w,h,gap,minArea=36){
  const n=w*h, queue=new Int32Array(n), labels=new Int32Array(n)
  const dist=new Uint16Array(n)
  let tail=0
  for(let i=0;i<n;i++) if(ink[i]) queue[tail++]=i
  if(!tail)return []
  function neighbors(i,visit){
    if(i%w)visit(i-1)
    if(i%w<w-1)visit(i+1)
    if(i>=w)visit(i-w)
    if(i<n-w)visit(i+w)
  }
  // Manhattan dilation
  let depth
  function spread(j){
    if(!ink[j]&&!dist[j]){
      dist[j]=depth
      queue[tail++]=j
    }
  }
  const radius=Math.ceil(gap/2)
  for(let k=0;k<tail;k++){
    const i=queue[k]
    depth=dist[i]+1
    if(depth<=radius)neighbors(i,spread)
  }
  // Keep substantial cores, then grow them back through the original white pixels.
  let id=0
  function mark(j){
    if(!labels[j]&&!ink[j]&&!dist[j]){
      labels[j]=id
      queue[tail++]=j
    }
  }
  for(let i=0;i<n;i++){
    if(ink[i]||dist[i]||labels[i])continue
    id++
    tail=0
    mark(i)
    for(let k=0;k<tail;k++)neighbors(queue[k],mark)
    if(tail<minArea)for(let k=0;k<tail;k++)labels[queue[k]]=-1
  }
  tail=0
  for(let i=0;i<n;i++)if(labels[i]>0)queue[tail++]=i
  const cut=new Uint8Array(n)
  let current
  function grow(j){
    if(ink[j])return
    if(labels[j]<=0){
      labels[j]=labels[current]
      queue[tail++]=j
    }else if(labels[j]!==labels[current]&&j>current)cut[current]=1
  }
  for(let k=0;k<tail;k++){
    current=queue[k]
    neighbors(current,grow)
  }
  return groupCuts(cut,w,h,queue)
}
function groupCuts(cut,w,h,queue){
  let tail=0
  const n=w*h
  // Group adjacent interface pixels into individually selectable repairs.
  const result=[]
  function collect(j){
    if(cut[j]){
      cut[j]=0
      queue[tail++]=j
    }
  }
  for(let i=0;i<n;i++)if(cut[i]){
    tail=0
    collect(i)
    let left=w,right=0,top=h,bottom=0
    for(let k=0;k<tail;k++){
      const p=queue[k], x=p%w,y=Math.floor(p/w)
      left=Math.min(left,x);right=Math.max(right,x)
      top=Math.min(top,y);bottom=Math.max(bottom,y)
      for(let a=Math.max(0,x-1);a<=Math.min(w-1,x+1);a++)
        for(let b=y-1;b<=y+1;b++)collect(b*w+a)
    }
    result.push({x:(left+right+1)/2,y:(top+bottom+1)/2,
      size:Math.max(right-left,bottom-top)+1,pixels:queue.slice(0,tail)})
  }
  return result
}
if(typeof module!=='undefined')module.exports={detect,groupCuts}
