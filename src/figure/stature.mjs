import {clamp} from './joints.mjs'
import {newShape} from './shape.mjs'
import {fits} from './stature-fit.mjs'

export const statureRanges=fits.map(rows=>[rows[0].height,rows.at(-1).height])
const mix=(a,b,t)=>a+(b-a)*t

function bracket(index,height) {
  const [low,mid,high]=fits[index]
  const [a,b]=height<mid.height?[low,mid]:[mid,high]
  return [a,b,clamp((height-a.height)/(b.height-a.height),0,1)]
}

export function massRange(index,height) {
  const [low,high]=statureRanges[index]
  if (!(height>=low && height<=high)) return null
  const [a,b,t]=bracket(index,height)
  return a.indices.map((v,i)=>mix(v,b.indices[i],t)*(height/100)**2)
}

// Store ordinary editable controls. The kg input is never interpreted as a
// mass distribution, a fat fraction, or a force acting on the character.
export function statureShape(index,height,kg=null) {
  const mass=massRange(index,height)
  if (!mass) return null
  const [min,mid,max]=mass
  const value=kg??mid
  if (!(value>=min && value<=max)) return null
  const [a,b,t]=bracket(index,height)
  const j=value<mid?0:1
  const u=(value-mass[j])/(mass[j+1]-mass[j])
  const shape={...newShape(),height,sex:index*100,muscle:50}
  for (const key in a.controls[0]) {
    const at=k=>mix(a.controls[k][key],b.controls[k][key],t)
    shape[key]=mix(at(j),at(j+1),u)
  }
  return shape
}

// Carry the measured ribcage proportion over to the current shoulder–hip
// span. Beyond the sampled heights use the nearest ratio, not extrapolation.
export function lowerRibHeight(shape,anchors) {
  const shoulder=anchors['l-shoulder'].y
  const span=shoulder-anchors['l-upper-leg'].y
  const ratios=fits.map((_,index)=>{
    const [a,b,t]=bracket(index,shape.height)
    return mix(a.thorax,b.thorax,t)/mix(a.trunk,b.trunk,t)
  })
  // Midsagittal notch lies 6.285 atlas mm above the shoulder centre.
  // This interval scales like the shoulder to AC interval (29.5 → 27 mm).
  const notch=shoulder+.027*(shape.height/174)*(6.285/29.5)
  return notch-span*mix(ratios[0],ratios[1],shape.sex/100)
}
