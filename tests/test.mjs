import {detect} from '../src/detect.js'
import assert from 'node:assert/strict'
const ink=new Uint8Array(10000)
const scan=()=>detect(ink,100,100,10)
assert.equal(scan().length,0)
for(let i=20;i<=80;i++){
  ink[i*100+20]=ink[i*100+80]=ink[2000+i]=ink[8000+i]=1
}
assert.equal(scan().length,0)
for(const base of [2000,8000]){
  ink.fill(0,base+47,base+54)
  assert.equal(scan().length,base===2000?1:2)
}
assert.equal(detect(ink,100,100,4).length,0)
for(const site of scan()){
  assert.equal(site.pixels.length,7)
  for(const p of site.pixels)ink[p]=1
}
assert.equal(scan().length,0)
console.log('OK')

const {groupCuts}=await import('../src/detect.js')
Object.assign(globalThis,{detect,groupCuts})
const {topology,squaredDistance}=await import('../src/topology.js')
globalThis.topology=topology
const {analyze}=await import('../src/algorithms.js')
ink.fill(0,2047,2054)
for(const mode of ['topology','outline','impact','original','pair','curve','extend','close','ball','water','persist','graph','mask']){
  const sites=analyze(ink,100,100,10,mode,[5050,1010])
  const patched=ink.slice()
  for(const s of sites)for(const i of s.pixels)patched[i]=1
  assert.equal(sites.length,1,mode)
  const reached=new Set([5050])
  for(const i of reached){
    for(const j of [i-100,i+100,i-1,i+1])
      if(patched[j]===0&&Math.abs(i%100-j%100)<=1)reached.add(j)
  }
  assert.ok(!reached.has(1010),mode)
  assert.equal(analyze(patched,100,100,10,mode,[5050,1010]).length,0,mode)
  console.log(mode,'OK')
}

// Nested contours: only the outer break admits a fill from the canvas edge.
const nested=new Uint8Array(10000)
for(const edge of [10,30]){
  const end=99-edge
  for(let i=edge;i<=end;i++){
    nested[i*100+edge]=nested[i*100+end]=nested[end*100+i]=1
    if(Math.abs(i-50)>1)nested[edge*100+i]=1
  }
}
const outer=analyze(nested,100,100,10,'outline')
assert.equal(outer.length,1)
assert.ok(outer[0].y<15)
assert.equal(analyze(nested,100,100,10,'impact').length,2)
for(const p of outer[0].pixels)nested[p]=1
assert.equal(analyze(nested,100,100,10,'outline').length,0)
assert.equal(analyze(nested,100,100,10,'impact').length,1)
const d=squaredDistance(Uint8Array.from({length:63},(_,i)=>+(i===9||i===48)),9,7)
for(let p=0;p<63;p++){
  assert.equal(d[p],Math.min(...[9,48].map(i=>
    (p%9-i%9)**2+(Math.floor(p/9)-Math.floor(i/9))**2)))
}
assert.equal(topology(nested,100,100,10).length,0)
assert.equal(topology(nested,100,100,10,25,false).length,1)
for(const scale of [1,2]){
  const w=100*scale
  const parallel=Uint8Array.from({length:w*w},(_,p)=>{
    const i=Math.floor(p%w/scale),j=Math.floor(p/w/scale)
    return j===80&&i>=48&&i<=52?0:ink[j*100+i]
  })
  const sites=topology(parallel,w,w,10*scale)
  assert.equal(sites.length,2)
  for(const site of sites)for(const p of site.pixels)parallel[p]=1
  assert.equal(detect(parallel,w,w,10*scale).length,0)
}
console.log('Distance, nested contours and parallel gaps OK')
