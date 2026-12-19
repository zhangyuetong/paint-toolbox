// Sensitivity to landmark choice on the *same* standing surfaces.
// This check never supplies targets to the fit.
import '../assets/figure/body.js'
import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {unpack} from '../src/figure/pack.mjs'
import {Measurements,tape} from '../src/figure/measure.mjs'
import {statureShape} from '../src/figure/stature.mjs'
import {surveyPresets} from '../src/figure/shape.mjs'

// Intersect the torso triangles with a horizontal plane and clip each
// segment to the lateral range of a caliper blade. Keep concavities.
function contacts(mesh,trunk,h,lo,hi) {
  const f=mesh.index.array,v=mesh.attributes.position.array
  let min=Infinity,max=-Infinity
  for (let k=0;k<f.length;k+=3) {
    if (!trunk[f[k]]) continue
    const ends=[]
    for (let j=0;j<3;j++) {
      const a=f[k+j]*3,b=f[k+(j+1)%3]*3
      if ((v[a+1]>h)===(v[b+1]>h)) continue
      const t=(h-v[a+1])/(v[b+1]-v[a+1])
      ends.push([v[a]+t*(v[b]-v[a]),v[a+2]+t*(v[b+2]-v[a+2])])
    }
    if (!ends.length) continue
    const [[x,z],[u,w]]=ends.sort((a,b)=>a[0]-b[0])
    if (u<lo || x>hi) continue
    const a=x>=lo?z:z+(lo-x)*(w-z)/(u-x)
    const b=u<=hi?w:z+(hi-x)*(w-z)/(u-x)
    min=Math.min(min,a,b)
    max=Math.max(max,a,b)
  }
  assert(max>min)
  return {min,max,depth:max-min}
}

function inspect({mesh,trunk,navel,seat,floor},target) {
  const v=mesh.attributes.position.array
  let peak=Infinity,y
  // Include all subdivision vertices around the right gluteal prominence.
  for (let k=0;k<v.length;k+=3) {
    if (v[k]>=0 || v[k]<-target.hipWidth/200 || Math.abs(v[k+1]-seat)>.07) continue
    if (v[k+2]<peak) {peak=v[k+2];y=v[k+1]}
  }
  const at=(h,l,r)=>contacts(mesh,trunk,h,l,r)
  // ANSUR II marks: 4 cm to the participant's right of the navel and
  // a mark over the spine. The posterior mark is centred here by assumption.
  const marked=at(navel,-.04,0).max-at(navel,-.02,.02).min
  const exact=at(y,-Infinity,0).max-peak
  const atSurveyLevel=key=>tape(mesh,floor+target[key]/100,trunk).depth
  return [marked,at(navel,0,0).depth,atSurveyLevel('waistHeight'),
    exact,y-floor,atSurveyLevel('hipHeight')].map(d=>100*d)
}

const m=new Measurements(await unpack(globalThis.paintFigure_body))
const bands=new Map()
const text=await readFile('docs/figure-stature.csv','utf8')
for (const line of text.trim().split(/\r?\n/).slice(1)) {
  const [name,low,high,count,h,key,value]=line.split(',')
  const id=[name,low,high].join(',')
  if (!bands.has(id)) bands.set(id,{name,low,high,count,h,target:{}})
  bands.get(id).target[key]=Number(value)
}
const rows=[['分组','身高下界cm','身高上界cm','人数','平均身高cm','实测腰厚','模型腰厚','腰标记接触','腰正中线','按实测脐高取腰厚',
  '实测臀厚','模型臀厚','右臀最高突点测厚','实测臀点高','模型臀点高','右臀最高突点高','按实测臀高取臀厚']]
for (const {name,low,high,count,h,target} of bands.values()) {
  const group=Object.keys(surveyPresets).indexOf(name)
  let values
  const result=m.measure(statureShape(group,+h),s=>{values=inspect(s,target)})
  const [marked,mid,waist,exact,level,hip]=values
  rows.push([name,low,high,count,h,target.waistDepth,result.waistDepth,marked,mid,waist,
    target.hipDepth,result.hipDepth,exact,target.hipHeight,result.hipHeight,level,hip])
}
m.dispose()
const csv=rows.map(r=>r.map(x=>typeof x==='number'?+x.toFixed(3):x).join(','))
await writeFile('docs/figure-sections.csv','\uFEFF'+csv.join('\n')+'\n')
console.log('Section checks (cm)',rows.length-1,'bands')
