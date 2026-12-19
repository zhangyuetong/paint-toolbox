// Run from the repository root: node tools/atlas-audit.mjs [pixel size in mm]
// Compares the editor's own layers only.
// A zero error here is necessary for containment, never evidence of anatomical accuracy.
import {mkdir,writeFile} from 'node:fs/promises'
import topology from '../src/topology.js'
import assert from 'node:assert/strict'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {newState} from '../src/figure/state.mjs'
import {studies,plantFeet} from '../src/figure/poses.mjs'
import {newShape,bodyPresets} from '../src/figure/shape.mjs'
import {Atlas} from '../src/figure/atlas.mjs'

// Reuse the first tool's exact squared Euclidean distance transform.
const {squaredDistance}=topology
const step=Number(process.argv[2]??1)
assert([.5,1,2].includes(step))
const scale=1000/step
const model=new FigureModel(await unpack(globalThis.paintFigure_body))
const source=await unpack(globalThis.paintFigure_anatomy)
const atlas=new Atlas(source)
const state=newState()
state.look.layer='muscle'
const layers=[atlas.bones,atlas.muscles]
const objects=[model.geometry,...layers.map(layer=>layer.mesh.geometry)]
const rows=[]

// Orthographic union of triangles at the centers of a uniform millimeter grid.
// An integer in the label buffer identifies the triangle's structure.
function raster(mask,w,vertices,indices,axis,ox,oy,start,end,tag) {
  for(let j=start;j<end;j+=3){
    let a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3
    if(vertices[a+1]>vertices[b+1]){const t=a;a=b;b=t}
    if(vertices[b+1]>vertices[c+1]){const t=b;b=c;c=t}
    if(vertices[a+1]>vertices[b+1]){const t=a;a=b;b=t}
    const ay=vertices[a+1]*scale-oy,by=vertices[b+1]*scale-oy,cy=vertices[c+1]*scale-oy
    const first=Math.ceil(ay),last=Math.ceil(cy)
    if(last<=first)continue
    const ax=vertices[a+axis]*scale-ox,bx=vertices[b+axis]*scale-ox,cx=vertices[c+axis]*scale-ox
    for(let y=first;y<last;y++){
      const s=ax+(cx-ax)*(y-ay)/(cy-ay)
      const t=y<by ? ax+(bx-ax)*(y-ay)/(by-ay) : bx+(cx-bx)*(y-by)/(cy-by)
      const lower=Math.ceil(Math.min(s,t)),upper=Math.ceil(Math.max(s,t))
      if(lower<upper)mask.fill(tag,y*w+lower,y*w+upper)
    }
  }
}
function testGrid(){
  const w=100,h=100,mask=new Uint8Array(w*h)
  const points=[10,10,0,60,10,0,60,60,0,10,60,0].map(x=>x/scale)
  raster(mask,w,points,[0,1,2,3,2,0],0,.5,.5,0,6,1)
  assert.equal(mask.reduce((a,b)=>a+b,0),2500)
  const d=squaredDistance(mask,w,h)
  assert.equal(d[15*w+62],9)
  assert.equal(d[63*w+62],25)
  assert.equal(d[34*w+21],0)
}
testGrid()
function measure(body,pose,axis){
  const dim=axis===0?'x':'z'
  const min=d=>Math.floor(scale*Math.min(...objects.map(g=>g.boundingBox.min[d])))-2
  const max=d=>Math.ceil(scale*Math.max(...objects.map(g=>g.boundingBox.max[d])))+2
  const ox=min(dim),oy=min('y'),w=max(dim)-ox,h=max('y')-oy
  const skin=new Uint8Array(w*h)
  const draw=(mask,geom,start,end,tag)=>raster(mask,w,geom.attributes.position.array,geom.index.array,axis,
    ox+.5,oy+.5,start,end,tag)
  draw(skin,model.geometry,0,model.geometry.index.count,1)
  const d=squaredDistance(skin,w,h),mask=new Uint16Array(w*h)
  for(const layer of layers){
    mask.fill(0)
    for(const [j,p] of layer.parts.entries())draw(mask,layer.mesh.geometry,3*p.faceStart,3*p.faceEnd,j+1)
    let n=0,out=0,five=0,ten=0,peak=0,tag=0
    for(let i=0;i<mask.length;i++){
      if(!mask[i])continue
      n++
      if(d[i]===0)continue
      out++
      const d2=d[i]*step*step
      if(d2>25)five++
      if(d2>100)ten++
      if(d2>peak){peak=d2;tag=mask[i]}
    }
    assert(n>0)
    rows.push({body,pose,view:axis===0?'正面':'侧面',layer:layer.soft?'肌肉与肌腱':'骨骼与软骨',
      area:n*step*step,out:out/n*100,five:five/n*100,ten:ten/n*100,
      peak:Math.sqrt(peak),part:tag?layer.parts[tag-1].title:''})
  }
}
for(const body of Object.keys(bodyPresets)){
  state.shape=newShape(body)
  for(const study of studies){
    state.pose=study.make()
    model.update(state)
    if(study.plant)plantFeet(model,state)
    atlas.update(model,state)
    measure(body,study.title,0)
    measure(body,study.title,2)
  }
  console.log(body,rows.length)
}
assert.equal(rows.length,432)
function show(items){
  const avg=f=>items.reduce((s,p)=>s+p[f],0)/items.length
  const sorted=items.map(p=>p.peak).sort((a,b)=>a-b)
  const worst=items.find(p=>p.peak===sorted.at(-1))
  const mid=sorted.length/2
  assert(items.length>0 && mid===Math.floor(mid))
  return [items.length,avg('out').toFixed(3),avg('five').toFixed(3),avg('ten').toFixed(3),
    ((sorted[mid-1]+sorted[mid])/2).toFixed(2),sorted.at(-1).toFixed(2),worst.body,worst.pose,worst.view,worst.part]
}
const csv=['体型,姿势,投影,图层,图层投影面积mm2,超出体表占比%,超出5mm以上占比%,超出10mm以上占比%,最大超出mm,最大超出处结构']
for(const row of rows)csv.push(Object.values(row).map(x=>typeof x==='number'?+x.toFixed(5):x).join(','))
const file=new URL(`../dist/atlas-audit-${step}mm.csv`,import.meta.url)
await mkdir(new URL('.',file),{recursive:true})
await writeFile(file,'\uFEFF'+csv.join('\r\n')+'\r\n')
for(const layer of ['骨骼与软骨','肌肉与肌腱']){
  const items=rows.filter(p=>p.layer===layer)
  console.log(layer,'n, mean outside %, >5mm %, >10mm %, median peak mm, max mm, worst case')
  console.log('ALL',...show(items))
  for(const body of Object.keys(bodyPresets))console.log(body,...show(items.filter(p=>p.body===body)))
  for(const name of ['标准站姿','深蹲','疾跑','弓步','仰卧'])console.log(name,...show(items.filter(p=>p.pose===name)))
}
