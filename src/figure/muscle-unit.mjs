import {Vector3} from 'three'
import {resolveFrame} from './rig.mjs'
import {bundles} from './muscle-anatomy.mjs'
import {clamp,sides} from './joints.mjs'

// Quasi-static Hill-type unit. Force is normalized by peak isometric
// force. Excursion, fibre and series extension use optimal fibre length.
// No force-velocity term: frame order must not affect a pose editor.
// These are illustrative curves, not an OpenSim parameter set.
const passiveScale=Math.expm1(4)
const activeAt=l=>Math.exp(-(((l-1)/.50)**2))
const passiveAt=l=>Math.expm1(4*Math.max(0,l-1)/.60)/passiveScale

function fibreAt(path,activation,slack) {
  // Invert the quadratic tendon curve: at unit load the tendon extends
  // by 5% of its slack length. Solve length closure by bisection.
  let lo=0,hi=path
  if (!activation && path<=1) return path
  for (let i=0;i<42 && hi>lo;i++) {
    const l=(lo+hi)/2,load=activation*activeAt(l)+passiveAt(l)
    if (l+.05*slack*Math.sqrt(load)>path) hi=l
    else lo=l
  }
  return (lo+hi)/2
}

export function equilibrium(excursion,activation,slack=1) {
  if (!(excursion>=-.5 && excursion<=.5 && activation>=0 && activation<=1 &&
        slack>=.2 && slack<=3)) throw RangeError('Musculotendon input outside model range')
  const path=1+excursion
  const fibre=fibreAt(path,activation,slack)
  const active=activation*activeAt(fibre),passive=passiveAt(fibre)
  const extension=path-fibre
  // Skinning already follows the moving attachments. Measure only the
  // extra shortening relative to the relaxed fibre at this SAME length.
  // Normalize by the tendon extension at unit load.
  const relaxed=activation ? fibreAt(path,0,slack) : fibre
  const response=clamp((relaxed-fibre)/(.05*slack),0,1)
  return {activation,excursion,fibre,slack,extension,active,passive,
    tension:active+passive,response}
}

// Free contraction in a local fibre, width, depth basis. Share partitions
// the log transverse strain. Zero means blocked depth, one blocked width.
// This is a target for a material element, before attachment/skin constraints.
// An EMG signal cannot determine either the shortening or this partition.
export function muscleStretch(shortening,depthShare=.5) {
  if (!(shortening>=0 && shortening<1 && depthShare>=0 && depthShare<=1)) {
    throw new RangeError('Invalid muscle shortening or transverse strain share')
  }
  const length=1-shortening
  if (depthShare===.5) {
    const scale=1/Math.sqrt(length)
    return {length,width:scale,depth:scale}
  }
  const depth=length**(-depthShare)
  return {length,width:1/(length*depth),depth}
}

function dot(terms,values) {
  let sum=0
  for (const key in terms) sum+=terms[key]*values[key]
  return sum
}

// Retain only lengths and directions. Translating the rig onto the floor
// after the solve leaves these quantities unchanged.
function trace(points,rig,neutral=false) {
  const segments=[]
  const centres=neutral && []
  let length=0,first,last
  for (const {index,local} of points) {
    const {q,shift}=rig.skinBones[index]
    const next=local.clone().applyQuaternion(q).add(shift)
    if (last) {
      const delta=next.clone().sub(last)
      const distance=delta.length()
      if (neutral) centres.push(length+distance*.5)
      length+=distance
      segments.push(delta.divideScalar(distance || 1))
    } else first=next
    last=next
  }
  const path={length,segments}
  if (neutral) {
    path.axis=last.sub(first).normalize()
    path.knots=centres.map(x=>x/length)
  }
  return path
}

export function bindUnits(rest) {
  const lines=[]
  for (const side of sides) for (const {id,parameters,route} of bundles) {
    const points=parameters.path.map(({frame,anchor,x,y,z})=>{
      const bone=resolveFrame(rest,anchor,side)
      const {index,q,shift}=resolveFrame(rest,frame,side)
      const local=new Vector3(side==='l'?x:-x,y,z).multiplyScalar(bone.length)
        .add(bone.pos).sub(shift).applyQuaternion(q.clone().invert())
      return {index,local}
    })
    const reference=trace(points,rest,true)
    if (!reference.axis.lengthSq() || reference.segments.some(v=>!v.lengthSq())) {
      throw Error('Degenerate muscle path '+id)
    }
    lines.push({id,side,parameters,points,reference,depthShare:route.depthShare})
  }
  return lines
}

export function muscleUnits(lines,rig,signals,strength) {
  const result={l:{},r:{}}
  for (const {id,side,parameters,points,reference,depthShare} of lines) {
    const {drive,gain,slack,shorten}=parameters
    let activation=0
    if (strength) {
      const x=signals[side]
      activation=clamp(dot(drive,x),0,1)*strength*(gain ? 1+dot(gain,x) : 1)
    }
    // Rigid transport can leave a few ulps on either side of zero.
    // Remove that noise before the square-root tendon law magnifies it.
    const path=trace(points,rig)
    const ratio=path.length/reference.length
    const pathRatio=Math.abs(ratio-1)<1e-12 ? 1 : ratio
    // The neutral line spans one optimal fibre plus the slack tendon.
    // Keep the measured ratio even when the material law saturates.
    const dx=clamp((pathRatio-1)*(1+slack),-.5,.5)
    const unit=equilibrium(dx,activation<1e-12 ? 0 : Math.min(activation,1),slack)
    unit.path=path
    unit.pathRatio=pathRatio
    unit.stretch=muscleStretch(shorten*unit.response,depthShare)
    result[side][id]=unit
  }
  return result
}

export function unitFor(units,p) {
  return units[p.side][p.id]
}
