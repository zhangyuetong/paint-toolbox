import {chains, joints, rangeFor, restPose} from './joints.mjs'
import {newShape, shapeRanges} from './shape.mjs'
import {finishes, layers, newLook} from './renderer.mjs'
import {focalRange,newCamera} from './camera.mjs'
import {studies} from './poses.mjs'
import {sections} from './atlas-guide.mjs'

const storageKey = 'paint-toolbox.figure.v1'
const poseKey = 'paint-toolbox.poses.v1'
export const maxFileSize = 128 * 1024
export const cameraRanges = {
  azimuth:[-180,180], elevation:[-89.9,89.9], roll:[-180,180], focal:focalRange, span:[.06,35]
}
export const lightRanges = {
  azimuth:[-180,180], elevation:[-85,90], key:[0,550], fill:[0,300], rim:[0,400],
  softness:[1,12], warmth:[-100,100], ao:[0,100], outline:[0,100],
  shell:[0,85], muscleOpacity:[0,100]
}
export function newState() {
  return {
    version:1, shape:newShape(), pose:studies[0].make(), camera:newCamera(), look:newLook(),
    settings:{limits:true, shoulders:true, flex:85, ground:true, mirror:false,
      balance:false, handles:true, bones:false, ruler:false, coupling:false}
  }
}

function check(condition,key) {
  if (!condition) throw Error('无效的人体参考文件，检查「'+key+'」。')
}
function number(value,lo,hi,key) {
  check(Number.isFinite(value) && value>=lo && value<=hi,key)
  return value
}
function vector(value,n,lo,hi,key) {
  check(Array.isArray(value) && value.length===n,key)
  return value.map(x=>number(x,lo,hi,key))
}
function group(data,defaults,ranges) {
  const out={}
  for (const [key,v] of Object.entries(defaults)) {
    const value=data?.[key]
    if (typeof v==='boolean') {
      check(typeof value==='boolean',key)
      out[key]=value
    } else if (typeof v==='number') {
      out[key]=number(value,...ranges[key],key)
    }
  }
  return out
}

function validatePose(data,limited) {
  const pose=restPose()
  pose.root=vector(data?.root,3,-30,30,'骨盆位置')
  for (const [name,{axes,title}] of Object.entries(joints)) {
    const values=data?.angles?.[name]
    check(Array.isArray(values) && values.length===axes.length,title)
    pose.angles[name]=values.map((v,i)=>number(v,...rangeFor(name,i,limited),title))
  }
  check(data.pins && typeof data.pins==='object' && !Array.isArray(data.pins),'固定点')
  for (const [name,pin] of Object.entries(data.pins)) {
    check(Object.hasOwn(chains,name),'固定点')
    const point=vector(pin?.point,3,-35,35,'目标点')
    const frame=vector(pin?.frame,4,-1.001,1.001,'锁定方向')
    check(Math.abs(1-Math.hypot(...frame))<.001,'锁定方向')
    pose.pins[name]={point,frame}
  }
  return pose
}

// Reconstruct only the editor's known fields. No URLs, HTML or arbitrary
// mesh input can be supplied via a saved scene.
export function validate(data) {
  check(data?.version===1,'文件版本')
  const state=newState()
  state.settings=group({coupling:false,...data.settings},state.settings,{flex:[0,100]})
  if (import.meta.surfaceOnly) state.settings.coupling=false
  // Earlier v1 scenes used the unmodified waist and hip sections.
  state.shape=group({waistForm:0,hipForm:0,waistBreadth:0,...data.shape},state.shape,shapeRanges)
  state.pose=validatePose(data.pose,state.settings.limits)
  state.camera=group(data.camera,state.camera,cameraRanges)
  state.camera.target=vector(data.camera.target,3,-100,100,'相机位置')
  state.look=group(data.look,state.look,lightRanges)
  for (const key of ['color','background']) {
    const v=data.look[key]
    check(typeof v==='string' && /^#[\da-f]{6}$/i.test(v),key)
    state.look[key]=v
  }
  for (const [key,entries] of [['layer',layers],['finish',finishes]]) {
    const v=data.look[key]
    check(typeof v==='string' && Object.hasOwn(entries,v),key)
    state.look[key]=v
  }
  const solo=data.look.solo??''
  check(typeof solo==='string' && /^[\u4e00-\u9fff]{0,24}$/.test(solo),'单独显示')
  state.look.solo=state.look.layer==='body'?'':solo
  const section=data.look.section??'all'
  check(typeof section==='string' && Object.hasOwn(sections,section),'解剖层次')
  state.look.section=import.meta.surfaceOnly?'all':section
  return state
}

export function recall() {
  const data=localStorage.getItem(storageKey)
  return data ? validate(JSON.parse(data)) : null
}

export function remember(state) {
  localStorage.setItem(storageKey,JSON.stringify(state))
}

export function savedPoses() {
  const list=JSON.parse(localStorage.getItem(poseKey) || '[]')
  check(Array.isArray(list) && list.length<=40,'个人姿势')
  return list.map(({name,pose})=>{
    check(typeof name==='string' && name.length<=24,'姿势名称')
    return {name,pose:validatePose(pose,false)}
  })
}

export function storePoses(items) {
  if (items.length>40) throw Error('个人姿势已满 40 个，请先导出场景，或移除不用的姿势。')
  localStorage.setItem(poseKey,JSON.stringify(items))
}

export class History {
  past=[]
  future=[]
  begin(state) {
    this.before ??= JSON.stringify(state)
  }
  commit(state) {
    if (!this.before) return false
    const before=this.before
    this.before=null
    if (before===JSON.stringify(state)) return false
    this.past.push(before)
    if (this.past.length>80) this.past.shift()
    this.future.length=0
    return true
  }
  undo(state,redo=false) {
    this.commit(state)
    const [src,dst]=redo?[this.future,this.past]:[this.past,this.future]
    if (!src.length) return state
    dst.push(JSON.stringify(state))
    return JSON.parse(src.pop())
  }
}
