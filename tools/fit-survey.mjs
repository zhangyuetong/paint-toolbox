// Reconstruct two reference presets. Match separate ANSUR II medians,
// subject to a small penalty for moving controls away from their defaults.
// The fit residuals are not a validation set or a population distribution.
import '../assets/figure/body.js'
import {Measurements, survey, profiles} from '../src/figure/measure.mjs'
import {unpack} from '../src/figure/pack.mjs'
import {newShape} from '../src/figure/shape.mjs'
import {pathToFileURL} from 'node:url'

const measure=new Measurements(await unpack(globalThis.paintFigure_body))
const targets={...survey,...profiles}
const dimensions=Object.keys(targets)
const weights={waist:1.6,hips:1.6,waistDepth:1.5,hipDepth:1.5,hipHeight:.6}
const keys=['fat','shoulders','arm','chestWidth','chestDepth','chestFat','waist',
  'pelvis','pelvisDepth','seat','torso','glutes','waistBreadth','waistForm','hipForm','calves','foot','height']
const clamp=(x,i)=>Math.max(i===0?-50:-100,Math.min(i===0?50:100,x))
function settings(sample,height,p) {
  const props={height,sex:sample*100,muscle:50}
  p.forEach((t,i)=>{
    const k=keys[i]
    // The A-pose scale and standing stature differ slightly. Fit a small
    // offset (millimetres) in exactly the same way as the other controls.
    if (k==='height') props.height=(props.height*10+t)/10
    else if (k==='arm') props.upperArm=props.forearm=props.hand=t
    else if (k==='calves') props.calvesl=props.calvesr=t
    else props[k]=k==='fat'?50+t:t
  })
  return props
}

const dot=(a,b)=>a.reduce((s,t,i)=>s+t*b[i],0)

// When a control saturates, reallocate the residual among the other
// controls. Projected coordinate descent on the small damped system.
function boundedStep(rows,p) {
  const x=p.map(()=>0)
  for (let pass=0;pass<100;pass++) {
    let change=0
    for (const [i,row] of rows.entries()) {
      const delta=(row.at(-1)-dot(x,row))/row[i]
      const next=clamp(p[i]+x[i]+delta,i)-p[i]
      change=Math.max(change,Math.abs(next-x[i]))
      x[i]=next
    }
    if (change<.0001) break
  }
  return x
}

export function fit(sample,target,fixedHeight=false) {
  const size=keys.length-Number(fixedHeight)
  const props=p=>settings(sample,target.stature,p)
  function residual(p) {
    const result=measure.measure({...newShape(),...props(p)})
    return dimensions.map(k=>(result[k]-target[k])*(weights[k]??1))
  }
  const penalty=.00004
  const cost=(r,p)=>dot(r,r)+penalty*dot(p,p)
  let p=Array(size).fill(0), r=residual(p)
  for (let iteration=0;iteration<9;iteration++) {
    const h=iteration<3?8:3
    const columns=p.map((_,i)=>{
      const delta=p[i]>40?-h:h
      const q=p.slice()
      q[i]+=delta
      return residual(q).map((v,j)=>(v-r[j])/delta)
    })
    const system=columns.map((a,i)=>[
      ...columns.map((b,j)=>dot(a,b)+(i===j?penalty+.0002:0)),
      -dot(a,r)-penalty*p[i]
    ])
    const step=boundedStep(system,p)
    let rate=1
    while (rate>.06) {
      const candidate=p.map((v,j)=>clamp(v+rate*step[j],j))
      const errors=residual(candidate)
      if (cost(errors,candidate)<cost(r,p)) {
        p=candidate
        r=errors
        break
      }
      rate*=.5
    }
    if (rate<=.06) break
  }
  p=p.map((x,i)=>keys[i]==='height'?Math.round(x):Math.round(10*x)/10)
  console.log(sample,target.stature,'errors (cm)',residual(p).map((x,i)=>+(x/(weights[dimensions[i]]??1)).toFixed(2)).join(' '))
  return props(p)
}
if (import.meta.url===pathToFileURL(process.argv[1]).href) {
  console.log(dimensions.join(' '))
  for (const sample of [0,1]) {
    const target=Object.fromEntries(dimensions.map(k=>[k,targets[k][sample+2]]))
    console.log(JSON.stringify(fit(sample,target)))
  }
  measure.dispose()
}
