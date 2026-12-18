import {Plane, Raycaster, Vector2, Vector3} from 'three'
import {chains, clamp, joints, otherSide, rangeFor, sideOf, sideSign} from './joints.mjs'

export const wrap = v => ((v+180)%360+360)%360-180
const mainJoints = ['pelvis','spine_01','spine_03','neck_01','head',
  'upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r',
  'thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r']
const hinge = {calf_l:'foot_l',calf_r:'foot_r',lowerarm_l:'hand_l',lowerarm_r:'hand_r'}

export function editAngle(state,id,i,value) {
  const {pose,settings} = state
  const v=clamp(value,...rangeFor(id,i,settings.limits))
  pose.angles[id][i]=v
  if (settings.mirror && sideOf(id)) pose.angles[otherSide(id)][i]=v
}

export function mirrorChain(state,end) {
  if (!state.settings.mirror) return
  for (const id of [chains[end].mid,chains[end].top]) state.pose.angles[otherSide(id)]=[...state.pose.angles[id]]
}

function screen(p,camera,width,height) {
  const v = p.clone().project(camera)
  return {x:(1+v.x)*width/2,y:(1-v.y)*height/2,visible:Math.abs(v.z)<1}
}

const coord = p => p.x.toFixed(1)+','+p.y.toFixed(1)
const line = (a,b) => '<path d="M'+coord(a)+' L'+coord(b)+'"/>'
const at = p => 'translate('+coord(p)+')'
const circle = (p,r,cls='') => '<circle class="'+cls+'" cx="'+p.x+'" cy="'+p.y+'" r="'+r+'"/>'

function loadArrow(project,{point,share}) {
  const base=project(point), tip=project(point.clone().setY(.28*share))
  const dx=tip.x-base.x, dy=tip.y-base.y, length=Math.hypot(dx,dy)
  if (!base.visible || !tip.visible || length<6) return ''
  const angle=Math.atan2(dy,dx)*180/Math.PI
  const head=Math.min(6,length*.32)
  return `<g class="fig-load" transform="${at(base)} rotate(${angle})">
    <path d="M0 0H${length}m-${head} -${head}l${head} ${head} -${head} ${head}"/>
    <circle r="3.5"/></g>`
}

export class Interaction {
  ray = new Raycaster()
  touches = new Map()
  marks = []
  constructor(editor,canvas,svg) {
    this.editor=editor
    this.canvas=canvas
    this.svg=svg
    const options={signal:editor.aborter.signal}
    canvas.addEventListener('contextmenu',e=>e.preventDefault(),options)
    for (const [event,method] of Object.entries({
      pointerdown:'down',pointermove:'move',pointerup:'end',pointercancel:'cancel',
      lostpointercapture:'cancel',dblclick:'focus',wheel:'wheel'
    })) canvas.addEventListener(event,this[method].bind(this),{...options,passive:false})
    canvas.addEventListener('pointerleave',()=>{if (!this.drag) this.hover(null)},options)
  }

  get camera() { return this.editor.stage.cameras.current }
  get height() { return this.canvas.clientHeight }
  get width() { return this.canvas.clientWidth }

  draw() {
    const {editor:e,camera,width:w,height:h}=this
    const {pose,settings,look}=e.state
    const project = v => screen(v,camera,w,h)
    const rig=e.model.rig.byName
    const pos = id => project(rig[id].pos)
    const selected=e.selected
    const {center,polygon,inside,reactions}=e.model.balance
    let html=''
    if (settings.ruler) {
      const {min,max}=e.model.geometry.boundingBox
      const bottom=project(new Vector3(center.x,min.y,center.z))
      const top=project(new Vector3(center.x,max.y,center.z))
      html+='<g class="fig-ruler">'
      for (let i=0; i<=8; i++) {
        const y=top.y+(bottom.y-top.y)*i/8
        html+=line({x:24,y},{x:w-12,y})+'<text x="10" y="'+(y+4)+'">'+i+'</text>'
      }
      html+='</g>'
    }
    if (settings.balance) {
      const a=project(center), b=project(center.clone().setY(0))
      html+='<g class="fig-balance '+(inside?'stable':'off')+'">'
      if (polygon.length>2) html+='<polygon points="'+polygon.map(p=>coord(project(p))).join(' ')+'"/>'
      html+=line(a,b)+circle(a,5)+circle(b,4)+'</g>'
      if (reactions) for (const reaction of Object.values(reactions)) html+=loadArrow(project,reaction)
    }
    this.marks=[]
    if (settings.bones) {
      html+='<g class="fig-structure">'
      for (const b of Object.values(rig)) {
        const a=project(b.pos), c=project(b.tip)
        if (a.visible && c.visible) html+=line(a,c)
        if (b.parent && a.visible) html+=line(a,project(rig[b.parent].tip))
      }
      html+='</g>'
    }
    if (settings.handles && !look.solo) {
      const fingers=e.state.camera.span<.58
      const ids = new Set([...mainJoints,selected])
      if (fingers) for (const id of Object.keys(joints)) {
        if (joints[id].region.endsWith('手指')||id.startsWith('ball_')) ids.add(id)
      }
      const current=rig[selected]
      html+='<g class="fig-link">'+line(pos(selected),project(current.tip))+'</g>'
      for (const id of ids) {
        const p=pos(id)
        if (!p.visible || p.x<-10 || p.x>w+10 || p.y<-10 || p.y>h+10) continue
        const tip=!!chains[id], pin=pose.pins[id], active=selected===id
        const tiny=joints[id].region.endsWith('手指')
        const r=active ? 6 : tip ? 5.4 : tiny?2.6:3.5
        this.marks.push({...p,id,r})
        const cls=active?'chosen':tip?'ik':'fk'
        html+='<g data-joint="'+id+'" class="fig-marker '+cls+'" transform="'+at(p)+'">'
        if (pin) {
          const q=project(new Vector3().fromArray(pin.point))
          html+='<path class="fig-pin" d="M-7 -7H7V7H-7Z"/>'
          if (Math.hypot(q.x-p.x,q.y-p.y)>3) html+=line({x:0,y:0},{x:q.x-p.x,y:q.y-p.y})
        } else if (active) html+='<circle class="fig-halo" r="11"/>'
        html+='<circle r="'+r+'"/></g>'
      }
    }
    this.svg.innerHTML=html
    this.hover(this.highlight && this.marks.find(m=>m.id===this.highlight.id))
  }

  hover(mark) {
    this.highlight=mark
    const hint=this.editor.root.querySelector('.fig-float-label')
    hint.hidden=!mark
    if (mark) {
      const {id,x,y}=mark
      const action=chains[id]?'拖动定位':id==='pelvis'?'拖动平移':'拖动旋转'
      hint.textContent=joints[id].title+' · '+action
      hint.style.left=clamp(x,74,this.width-74)+'px'
      hint.style.top=Math.max(32,y-16)+'px'
    }
    this.canvas.style.cursor=this.drag?'grabbing':mark?'move':'grab'
  }

  point(e) {
    const r=this.canvas.getBoundingClientRect()
    return new Vector2(e.clientX-r.left,e.clientY-r.top)
  }
  closest(p,touch=false) {
    let best, dist=touch?21:11
    for (const m of this.marks) {
      const d=Math.hypot(p.x-m.x,p.y-m.y) - .5*m.r
      if (d<dist) {dist=d;best=m}
    }
    return best
  }

  cast(p) {
    this.ray.setFromCamera(new Vector2(p.x/this.width*2-1,1-p.y/this.height*2),this.camera)
    return this.ray.ray
  }

  pick(p) {
    this.cast(p)
    const {stage,model,state}=this.editor
    if (state.look.layer!=='body' && stage.atlas) {
      const part=stage.atlas.pick(this.ray)
      return part && {id:part.joint,part}
    }
    const [hit]=this.ray.intersectObject(stage.body,false)
    if (hit) return {id:model.pick(hit.faceIndex)}
  }

  down(event) {
    if (event.button>2) return
    const p=this.point(event)
    this.canvas.setPointerCapture(event.pointerId)
    this.touches.set(event.pointerId,p)
    const e=this.editor
    e.flush()
    if (this.touches.size===2) {
      const [a,b]=this.touches.values()
      this.drag={type:'pinch',distance:a.distanceTo(b),last:a.clone().lerp(b,.5)}
      return
    }
    if (this.touches.size>2) return
    const mark=event.button===0 && !event.altKey && !e.space && this.closest(p,event.pointerType==='touch')
    const id=mark?.id
    if (id) e.select(id)
    const b=e.model.rig.byName[id]
    const normal=this.camera.getWorldDirection(new Vector3())
    const plane=b && new Plane().setFromNormalAndCoplanarPoint(normal,b.pos)
    const type=event.button!==0||e.space?'pan':id?'joint':'orbit'
    e.begin()
    this.drag={
      type,id,start:p,last:p,moved:false,angles:id && [...e.state.pose.angles[id]],
      base:b?.pos.clone(), plane, normal,
      startAt:b && this.cast(p).intersectPlane(plane,new Vector3()),
      depth:event.shiftKey, usePick:event.button===0 && !event.altKey && !e.space
    }
    this.hover(mark)
  }

  move(event) {
    const p=this.point(event)
    const d=this.drag
    if (!d) {
      this.hover(this.closest(p))
      return
    }
    if (!this.touches.has(event.pointerId)) return
    this.touches.set(event.pointerId,p)
    const e=this.editor, view=e.state.camera
    if (d.type==='pinch') {
      if (this.touches.size<2) return
      e.fitted=false
      const [a,b]=this.touches.values(), mid=a.clone().lerp(b,.5)
      const dist=Math.max(1,a.distanceTo(b))
      e.stage.cameras.pan(view,mid.x-d.last.x,mid.y-d.last.y,this.height)
      e.stage.cameras.zoom(view,d.distance/dist,mid.x-this.width/2,mid.y-this.height/2,this.height)
      d.distance=dist
      d.last=mid
    } else {
      if (!d.moved && p.distanceTo(d.start)<3) return
      d.moved=true
      const dx=p.x-d.last.x, dy=p.y-d.last.y
      if (d.type==='pan') {
        e.fitted=false
        e.stage.cameras.pan(view,dx,dy,this.height)
      }
      if (d.type==='orbit') {
        view.azimuth=wrap(view.azimuth-dx*.4)
        view.elevation=clamp(view.elevation+dy*.38,-89.9,89.9)
      }
      if (d.type==='joint') this.dragJoint(p,event.shiftKey)
      d.last=p
    }
    e.request(d.type==='joint',true)
  }

  dragJoint(p,depth) {
    const e=this.editor, {id,start,angles}=this.drag, rig=e.model.rig
    const {pose,settings,camera}=e.state
    const dx=p.x-start.x, dy=p.y-start.y
    const b=rig.byName[id]
    if (chains[id] || id==='pelvis') {
      const d=this.drag
      if (d.depth!==depth) {
        d.depth=depth
        d.start=p
        d.base=b.pos.clone()
        d.startAt=this.cast(p).intersectPlane(d.plane,new Vector3())
        return
      }
      let goal
      if (depth) goal=d.base.clone().addScaledVector(d.normal,-dy*camera.span/this.height)
      else {
        const q=this.cast(p).intersectPlane(d.plane,new Vector3())
        if (!q || !d.startAt) return
        goal=q.sub(d.startAt).add(d.base)
      }
      goal.clampScalar(-30,30)
      if (id==='pelvis') {
        if (settings.ground && !Object.keys(pose.pins).length && Math.abs(goal.y-d.base.y)>.001) settings.ground=false
        pose.root=goal.toArray()
      } else {
        if (pose.pins[id]) pose.pins[id].point=goal.toArray()
        rig.reach(pose,id,goal,settings)
        mirrorChain(e.state,id)
      }
    } else if (hinge[id] && (pose.pins[hinge[id]]||depth)) {
      const end=hinge[id]
      rig.reach(pose,end,rig.byName[end].pos.clone(),settings,(p.x-this.drag.last.x)*.85)
      mirrorChain(e.state,end)
    } else {
      e.releaseChain(id)
      const axis=(i,v)=>editAngle(e.state,id,i,angles[i]+v)
      const left=sideSign(id)
      if (depth && angles.length>2) axis(2,dx*.64)
      else if (!sideOf(id)) {
        axis(0,dy*.45)
        axis(1,dx*.55)
      } else {
        axis(0,-dy*.62)
        if (angles.length>1) axis(1,left*dx*.54)
      }
    }
  }

  end(event) {
    const d=this.drag
    this.touches.delete(event.pointerId)
    if (!d) return
    if (d.type==='pinch' && this.touches.size) return
    this.drag=null
    const e=this.editor
    if (!d.moved && d.usePick && !d.id) {
      const result=this.pick(this.point(event))
      if (result) e.select(result.id,result.part)
    }
    this.hover(null)
    e.commit()
  }
  cancel(event) {
    if (!this.touches.has(event.pointerId)) return
    this.touches.delete(event.pointerId)
    if (!this.drag) return
    this.drag=null
    this.hover(null)
    this.editor.commit()
  }
  wheel(event) {
    event.preventDefault()
    if (this.drag) return
    const e=this.editor
    const p=this.point(event)
    const delta=event.deltaY*(event.deltaMode?16:1)
    const factor=Math.exp(clamp(delta*.0011,-.5,.5))
    e.begin()
    e.fitted=false
    e.stage.cameras.zoom(e.state.camera,factor,p.x-this.width/2,p.y-this.height/2,this.height)
    e.request(false,true)
    clearTimeout(this.wheelEnd)
    this.wheelEnd=setTimeout(()=>e.commit(),180)
  }
  focus(event) {
    const p=this.point(event)
    const item=this.closest(p) || this.pick(p)
    if (item) this.editor.select(item.id,item.part)
    this.editor.action(item?'focus':'fit')
  }
  dispose() {
    clearTimeout(this.wheelEnd)
  }
}
