import {Atlas} from './atlas.mjs'
import {newCamera} from './camera.mjs'
import {HandContacts} from './contact.mjs'
import {bodyObject, download, renderPNG, sceneFile} from './export.mjs'
import {icon} from './icons.mjs'
import {Interaction, editAngle, wrap} from './interaction.mjs'
import {displayValue, lookControls, poseControls, refreshInputs, shapeControls} from './inspector.mjs'
import {chains, clamp, joints, limitPose, mirrorPose, otherSide, setHand, sideOf, sides} from './joints.mjs'
import {action as button, dialogFrame, exportForm, help, layout} from './layout.mjs'
import {settle} from './mechanics.mjs'
import {FigureModel} from './model.mjs'
import {loadPack} from './pack.mjs'
import {plantFeet, studies} from './poses.mjs'
import {lighting, newLook, StudioRenderer} from './renderer.mjs'
import {newShape} from './shape.mjs'
import {History, maxFileSize, newState, recall, remember, savedPoses, storePoses, validate} from './state.mjs'

export const loadBody=()=>loadPack('body')
const tabs={pose:poseControls,shape:shapeControls,look:lookControls}
const views={front:[0,0],back:[180,0],left:[90,0],right:[-90,0],top:[0,89.9],bottom:[0,-89.9]}
const feet=['foot_l','foot_r']

export function start(root,data) {
  if (!window.WebGL2RenderingContext) throw Error('需要支持 WebGL 2 的浏览器，请开启硬件加速。')
  root.innerHTML=layout()
  const canvas=root.querySelector('.fig-canvas')
  if (!canvas.getContext('webgl2',{alpha:true,antialias:false})) {
    throw Error('浏览器未能创建 WebGL 2 画布。请启用硬件加速后重新打开。')
  }
  return new Studio(root,data,canvas)
}

class Studio {
  aborter=new AbortController()
  history=new History()
  selected='upperarm_l'
  handSide='both'
  sculptSide='both'
  tab='pose'
  filter='all'
  folds={}
  scroll={}
  state=newState()
  defaults=newState()
  favorites=[]
  saved=true
  ready=false

  constructor(root,data,canvas) {
    this.root=root
    this.$=q=>root.querySelector(q)
    this.dialog=this.$('dialog')
    this.controls=this.$('.fig-controls')
    this.model=new FigureModel(data)
    this.stage=new StudioRenderer(canvas,this.model)
    this.interaction=new Interaction(this,canvas,this.$('.fig-guides'))
    this.resize()
    let restored
    try {
      restored=recall()
    } catch {
      this.toast('本地场景不可用，已载入初始姿势。')
    }
    try { this.favorites=savedPoses() } catch { this.saved=false }
    if (restored) {
      this.state=restored
      this.updateModel()
    } else this.applyStudy(0)
    this.ready=true
    this.connect()
    this.panel()
    this.draw()
    this.observer=new ResizeObserver(()=>this.resize())
    this.observer.observe(this.$('.fig-frame'))
  }

  resize() {
    const viewport=this.$('.fig-frame')
    const w=viewport.clientWidth, h=viewport.clientHeight
    if (!w || !h) return
    const dpr=Math.min(window.devicePixelRatio||1,2,2200/Math.max(w,h))
    this.stage.resize(w*dpr,h*dpr)
    if (this.ready) {
      if (this.fitted) this.fit()
      this.request()
    }
  }

  fit() {
    const h=this.interaction.height
    const inset=this.interaction.width<610 ? 57 : this.state.look.solo ? 100 : 72
    const margin=Math.max(1.20,h/Math.max(h*.57,h-2*inset))
    this.stage.cameras.fit(this.state.camera,this.stage.subject(this.state),margin)
    this.fitted=true
  }

  applyStudy(index) {
    const study=studies[index]
    this.state.pose=study.make()
    this.state.settings.ground=true
    this.updateModel()
    if (study.plant) {
      plantFeet(this.model,this.state)
      this.updateAtlas()
    }
    if (!this.$('[data-hold]').checked) {
      const [azimuth,elevation]=study.view
      Object.assign(this.state.camera,{azimuth,elevation,roll:0})
      this.fit()
    }
    this.preset={index,angles:JSON.stringify(this.state.pose.angles)}
    this.root.classList.remove('library-open')
  }

  updateModel() {
    const resized=this.fitted && this.model.shapeKey!==JSON.stringify(this.state.shape)
    this.model.update(this.state)
    this.updateAtlas()
    if (resized || (this.state.look.solo && this.fitted)) this.fit()
    this.deform=false
  }
  updateAtlas() {
    if (this.state.look.layer==='body') return
    if (import.meta.surfaceOnly) {
      const {look}=this.state
      const zoomed=!!look.solo
      look.layer='body'
      look.solo=''
      if (zoomed) this.fit()
      } else if (this.stage.atlas) {
        this.stage.atlas.update(this.model,this.state)
      } else if (!this.loading) {
      this.toast('正在载入本地解剖图层…')
      this.loading=loadPack('anatomy').then(data=>{
        if (this.aborter.signal.aborted) return
        this.stage.addAtlas(new Atlas(data))
        this.updateAtlas()
        if (this.state.look.solo) this.select(this.stage.atlas.selection.joint,this.stage.atlas.selection)
        this.toast('')
        this.request()
      }).catch(error=>{
        if (this.aborter.signal.aborted) return
        this.state.look.layer='body'
        this.state.look.solo=''
        this.toast('解剖图层读取失败，已保留体表。请检查 anatomy.js。')
        console.error(error)
        this.request()
      }).finally(()=>{this.loading=null})
    }
  }

  begin() { this.history.begin(this.state) }
  request(deform=false,draft=false) {
    this.deform ||= deform
    this.draft=draft
    this.frame ??= requestAnimationFrame(()=>this.draw())
  }
  flush() {
    if (this.frame!=null) {
      cancelAnimationFrame(this.frame)
      this.draw()
    }
  }
  draw() {
    this.frame=null
    if (this.deform) this.updateModel()
    const {camera}=this.state
    camera.target=camera.target.map(v=>clamp(v,-100,100))
    this.stage.draw(this.state,{draft:this.draft})
    this.interaction.draw()
    this.sync()
  }
  persist() {
    try { remember(this.state) }
    catch {
      if (this.saved) this.toast('浏览器无法自动保存，请使用「保存」保留场景。')
      this.saved=false
    }
  }
  commit() {
    if (this.deform) this.updateModel()
    if (this.history.commit(this.state)) this.persist()
    if (this.released) {
      this.released=false
      this.panel()
    }
    this.request()
  }
  change(fn,rebuild=false) {
    this.begin()
    fn()
    if (rebuild) this.panel()
    this.commit()
  }
  restore(state) {
    this.state=state
    this.fitted=false
    this.clearPart()
    this.updateModel()
    if (state.look.solo && this.stage.atlas) this.selected=this.stage.atlas.selection.joint
    this.panel()
    this.persist()
    this.request()
  }
  toast(text) {
    const message=this.$('.fig-toast')
    clearTimeout(this.toastTimer)
    message.textContent=text
    message.hidden=!text
    if (text) this.toastTimer=setTimeout(()=>message.hidden=true,3300)
  }

  panel(tab=this.tab) {
    this.scroll[this.tab]=this.controls.scrollTop
    for (const el of this.controls.querySelectorAll('details')) this.folds[el.dataset.fold]=el.open
    this.tab=tab
    this.controls.innerHTML=tabs[tab](this)
    for (const el of this.controls.querySelectorAll('details')) {
      if (el.dataset.fold in this.folds) el.open=this.folds[el.dataset.fold]
    }
    const list=this.$('[data-joints]')
    if (list) list.value=this.selected
    this.controls.scrollTop=this.scroll[tab]||0
    this.sync()
  }

  sync() {
    const {settings,look,camera,pose}=this.state
    const anatomical=look.layer!=='body'
    const $=this.$
    this.$('[data-do="undo"]').disabled=!this.history.past.length
    this.$('[data-do="redo"]').disabled=!this.history.future.length
    $('[data-do="projection"] span').textContent=camera.ortho?'正交':'透视 · '+Math.round(camera.focal)+' mm'
    const preset=this.preset?.angles===JSON.stringify(pose.angles) ? this.preset.index : -1
    const active={
      tab:this.tab,layer:look.layer,side:this.sculptSide,handSide:this.handSide,
      filter:this.filter,study:String(preset),color:look.color,background:look.background
    }
    for (const b of this.root.querySelectorAll('button[data-do]')) {
      const {do:key,arg}=b.dataset
      let on
      if (Object.hasOwn(active,key)) on=arg===active[key]
      else if (key==='toggle') {
        b.disabled=arg==='settings.handles' && !!look.solo
        on=!b.disabled && displayValue(this.state,arg)
      }
      else if (key==='pin') on=!!pose.pins[arg]
      else if (key==='isolate') on=!!look.solo
      else if (key==='favorite') on=this.filter==='saved'
      else if (key==='body') on=JSON.stringify(newShape(arg))===JSON.stringify(this.state.shape)
      else if (key==='light') on=Object.entries(lighting[arg]).every(([k,v])=>look[k]===v)
      if (on!==undefined && b.getAttribute('aria-pressed')!==String(on)) b.setAttribute('aria-pressed',String(on))
    }
    refreshInputs(this.root,this.state)
    const note=$('.fig-note')
    const n=Object.keys(pose.pins).length
    const {balance,pinError,geometry}=this.model
    const messages=[]
    if (n) messages.push('已固定 '+n+' 处')
    if (pinError>.008) messages.push('目标超出可达范围 '+Math.round(pinError*100)+' cm')
    if (geometry.boundingBox.min.y<-.009) messages.push('部分体表低于地面')
    if (settings.balance) {
      messages.push(balance.polygon.length<3?'未形成支撑区':balance.inside?'重心在支撑区内':'重心在支撑区外')
      if (balance.reactions) {
        const left=Math.round(100*(balance.reactions.l?.share??0))
        messages.push(`估算承重　左脚 ${left}%　右脚 ${100-left}%`)
      }
    }
    note.textContent=messages.join(' · ')
    note.hidden=!messages.length
    if (!import.meta.surfaceOnly) {
      $('.fig-attribution').hidden=$('.fig-anatomy').hidden=!anatomical
      if (anatomical) this.syncAnatomy()
    }
    const hint=this.interaction.drag?.id
    $('.fig-hint').textContent=hint ?
      joints[hint].title+(chains[hint]?' · 拖动定位，按 Shift 调整远近':' · 拖动调整，右侧可精调角度') :
      '拖动背景旋转　·　右键平移　·　滚轮缩放　·　双击聚焦'
    $('.fig-metrics').textContent=this.state.shape.height+' cm　·　'+(this.saved?'本机处理':'请保存文件')
    const unlock=$('[data-do="unlock"]')
    if (unlock) unlock.disabled=!n
  }

  syncAnatomy() {
    const {atlas}=this.stage, {look,settings}=this.state
    const menu=this.$('[data-part]'), part=atlas?.selection
    if (atlas && menu.dataset.layer!==look.layer) {
      menu.dataset.layer=look.layer
      menu.replaceChildren(new Option('点选或查找部位',''))
      for (const layer of [atlas.muscles,atlas.bones]) {
        if (layer.soft && look.layer==='bone') continue
        const group=document.createElement('optgroup')
        group.label=layer.soft?'肌肉与肌腱':'骨骼与软骨'
        for (const title of layer.groups.keys()) group.append(new Option(title,title))
        menu.append(group)
      }
    }
    menu.value=part?.title??''
    this.$('[data-do="focusPart"]').disabled=!part
    this.$('[data-do="isolate"]').disabled=!part
    this.$('.fig-opacity').hidden=look.layer!=='overlay'||!!look.solo
    const info=[]
    if (part) {
      if (look.solo) info.push('单独显示')
      if (!part.id) info.push('简化示意')
      if (part.activity) {
        const response=this.model.active[part.side][part.activity]*settings.flex
        info.push('响应 '+Math.round(response)+'%')
      }
    }
    this.$('.fig-part').textContent=info.join(' · ')
  }

  select(id,part) {
    this.selected=id
    const {atlas}=this.stage, {look}=this.state
    if (atlas) atlas.selection=part || atlas.find(look.solo)
    const hand=/hand|手指/.test(id+joints[id].region)
    if (hand) this.handSide=sideOf(id)
    this.panel('pose')
    if (hand) this.$('[data-fold="hands"]').open=true
    this.controls.scrollTop=0
    this.request()
  }
  clearPart() {
    if (this.stage.atlas) this.stage.atlas.selection=null
  }

  choosePart(title) {
    const {atlas}=this.stage
    const {look}=this.state
    const part=atlas.find(title)
    if (look.solo) this.change(()=>{
      look.solo=title
      this.fit()
    })
    if (part) this.select(part.joint,part)
    else {
      this.clearPart()
      this.panel()
      this.request()
    }
  }

  edit(input,commit) {
    const key=input.dataset.key
    const keys=key.split('.')
    const [group,id,joint,axis]=keys
    const isNumber=['number','range'].includes(input.type)
    if (isNumber && (!input.value || !Number.isFinite(input.valueAsNumber))) {
      if (commit) {input.value=displayValue(this.state,key);this.commit()}
      return
    }
    const value=isNumber ? clamp(input.valueAsNumber,+input.min,+input.max) :
      input.type==='checkbox'?input.checked:input.value
    if (commit && isNumber) input.value=value
    this.begin()
    const {pose,settings,shape}=this.state
    if (group==='pose') {
      this.releaseChain(joint)
      editAngle(this.state,joint,+axis,value)
    } else if (group==='pin') {
      pose.pins[id].point[joint]=value/100
    } else if (group==='root') {
      if (id==='1') settings.ground=false
      pose.root[id]=value/100
    } else {
      this.state[group][id]=value
      if (key==='settings.limits'&&value) limitPose(pose)
      if (group==='shape' && this.tab==='shape' && this.sculptSide==='both' && id.endsWith('l')) {
        const right=id.slice(0,-1)+'r'
        if (Object.hasOwn(shape,right)) shape[right]=value
      }
    }
    const deform=['pose','shape','root','pin'].includes(group)||
      ['settings.ground','settings.limits','settings.shoulders','settings.flex'].includes(key)
    this.deform ||= deform
    if (commit) {
      this.commit()
      if (key==='settings.limits') this.panel()
    } else this.request(deform,true)
  }

  releaseChain(joint) {
    const {settings,pose}=this.state
    for (const [end,{top,mid}] of Object.entries(chains)) {
      if ([end,top,mid].includes(joint) && (pose.pins[end] || settings.mirror&&pose.pins[otherSide(end)])) {
        delete pose.pins[end]
        if (settings.mirror) delete pose.pins[otherSide(end)]
        this.$('[data-fold="target"]')?.remove()
        this.released=true
        this.toast('已解除对应手脚的固定。')
      }
    }
  }

  focus() {
    const {camera}=this.state, b=this.model.rig.byName[this.selected]
    const id=this.selected
    camera.target=b.pos.clone().lerp(b.tip,.35).toArray()
    camera.span=id==='head'?.44 : id.startsWith('hand')?.46 :
      joints[id].region.endsWith('手指')?.21 : Math.max(.45,b.length*2.3)
    this.fitted=false
  }

  action(key,arg) {
    const {pose,settings,look,camera}=this.state
    const selected=this.selected
    const at=this.stage.atlas
    switch (key) {
      case 'undo': case 'redo': return this.restore(this.history.undo(this.state,key==='redo'))
      case 'tab': return this.panel(arg)
      case 'side': this.sculptSide=arg;return this.panel()
      case 'handSide': this.handSide=arg;return this.sync()
      case 'library':
        this.root.classList.toggle(matchMedia('(max-width:1050px)').matches?'library-open':'library-closed')
        return
      case 'expand': {
        const on=this.root.classList.toggle('fig-full')
        this.$('[data-do="expand"]').innerHTML=icon(on?'reduce':'expand')
        return
      }
      case 'views': this.$('.fig-views').hidden=!this.$('.fig-views').hidden;return
      case 'help': return this.modal('使用说明',help)
      case 'open': return this.$('[data-file]').click()
      case 'save':
        this.flush()
        return download(sceneFile(this.state),'人体参考.json')
      case 'export': return this.exportDialog()
      case 'close': return this.dialog.close()
      case 'filter': return this.filterLibrary(arg)
      case 'favorite': return this.filterLibrary(this.filter==='saved'?'all':'saved')
      case 'storePose': return this.favoriteDialog()
      case 'remove': return this.removeFavorite(+arg)
    }
    this.change(()=>{
      switch (key) {
        case 'resetPose': this.applyStudy(0); break
        case 'study': this.applyStudy(+arg);break
        case 'recall':
          this.state.pose=structuredClone(this.favorites[+arg].pose)
          if (settings.limits) limitPose(this.state.pose)
          this.updateModel()
          if (!this.$('[data-hold]').checked) this.fit()
          this.root.classList.remove('library-open')
          break
        case 'flip':
          this.state.pose=mirrorPose(pose)
          this.selected=otherSide(selected)
          if (!look.solo) this.clearPart()
          this.deform=true
          break
        case 'resetJoint':
          this.releaseChain(selected)
          for (let i=0;i<pose.angles[selected].length;i++) editAngle(this.state,selected,i,0)
          this.deform=true
          break
        case 'hand':
          for (const side of sides) {
            if (settings.mirror||this.handSide==='both'||this.handSide===side) setHand(pose,side,arg)
          }
          this.deform=true
          break
        case 'pin':
          if (pose.pins[arg]) delete pose.pins[arg]
          else pose.pins[arg]=this.model.rig.pin(arg)
          this.deform=true
          break
        case 'feet':
          for (const id of feet) pose.pins[id]=this.model.rig.pin(id)
          this.deform=true
          break
        case 'balance':
          settings.balance=true
          this.toast(settle(this.model,this.state,+arg))
          this.updateAtlas()
          break
        case 'contacts': {
          this.contacts??=new HandContacts(this.model.data)
          const {moved,remaining}=this.contacts.resolve(this.model,this.state)
          this.toast(remaining>.002 ?
            '仍有重叠，建议检查腕部固定点并微调肘部。' :
            moved ? '手已移至体表附近。' : '未检测到明显的手部穿插。')
          this.updateAtlas()
          break
        }
        case 'unlock': pose.pins={};this.deform=true;break
        case 'body': case 'resetShape':
          this.state.shape=newShape(key==='body'?arg:'均衡')
          this.updateModel()
          break
        case 'light': Object.assign(look,lighting[arg]);break
        case 'color': case 'background': look[key]=arg;break
        case 'resetLook':
          this.state.look=newLook()
          this.clearPart()
          if (look.solo) this.fit()
          break
        case 'toggle': {
          const [group,id]=arg.split('.')
          this.state[group][id]=!this.state[group][id]
          break
        }
        case 'layer':
          if (look.solo) {
            look.solo=''
            this.fit()
          }
          look.layer=arg
          this.clearPart()
          this.updateAtlas()
          break
        case 'isolate':
          look.solo=look.solo?'':at.selection.title
          this.fit()
          break
        case 'focusPart':
          this.stage.cameras.fit(camera,at.positions(at.selection.title),1.53)
          this.fitted=false
          break
        case 'fit': this.fit();break
        case 'focus': this.focus();break
        case 'projection': camera.ortho=!camera.ortho;break
        case 'resetCamera': this.state.camera=newCamera();this.fit();break
        case 'view': {
          const [azimuth,elevation]=views[arg]
          Object.assign(camera,{azimuth,elevation,roll:0})
          this.fit()
          this.$('.fig-views').hidden=true
          break
        }
      }
    },['resetPose','study','recall','flip','pin','feet','unlock','resetJoint','layer','resetLook'].includes(key))
  }

  filterLibrary(which) {
    this.filter=which
    const saved=which==='saved', list=this.$('.fig-saved')
    list.hidden=!saved
    this.$('.fig-poses').hidden=saved
    this.$('.fig-filters').hidden=saved
    for (const b of this.root.querySelectorAll('[data-group]')) b.hidden=which!=='all'&&b.dataset.group!==which
    list.replaceChildren()
    if (saved) {
      if (!this.favorites.length) list.innerHTML='<p>还没有个人姿势。点右上角的加号，保存当前姿势。</p>'
      this.favorites.forEach(({name},i)=>{
        const row=document.createElement('div')
        row.innerHTML=button('recall','应用姿势','',' ',i)+button('remove','移除姿势','trash','',i)
        row.firstElementChild.textContent=name
        row.firstElementChild.title=name
        row.firstElementChild.setAttribute('aria-label',name)
        list.append(row)
      })
    }
    this.sync()
  }
  favoriteDialog() {
    this.modal('收藏当前姿势',`<label>姿势名称<input name="name" type="text" maxlength="24" placeholder="我的姿势" required autofocus></label>
      <p>保留关节角度和固定点。套用时保留当前体型与灯光。个人姿势只保存在当前浏览器。</p>`,'收藏',data=>{
      const name=data.get('name').trim()
      if (!name) throw Error('请填写姿势名称。')
      const next=[{name,pose:structuredClone(this.state.pose)},...this.favorites]
      storePoses(next)
      this.favorites=next
      this.filterLibrary('saved')
    })
  }
  removeFavorite(index) {
    this.modal('移除个人姿势','<p>当前画面不受影响。移除后无法撤销。</p>','移除',()=>{
      const next=this.favorites.filter((_,i)=>i!==index)
      storePoses(next)
      this.favorites=next
      this.filterLibrary('saved')
    })
  }

  modal(title,content,label,onSubmit) {
    const dialog=this.dialog
    dialog.innerHTML=dialogFrame(title,content,label)
    const form=dialog.querySelector('form')
    const buttons=form.querySelectorAll('button')
    let pending=false
    dialog.oncancel=event=>{if (pending) event.preventDefault()}
    form.onsubmit=async event=>{
      event.preventDefault()
      if (!onSubmit || pending) return
      pending=true
      for (const button of buttons) button.disabled=true
      try {
        await onSubmit(new FormData(form))
        dialog.close()
      } catch (error) {
        form.querySelector('.fig-error').textContent=error.message
      } finally {
        for (const button of buttons) button.disabled=false
        pending=false
      }
    }
    dialog.showModal()
  }
  exportDialog() {
    this.flush()
    const anatomy=this.state.look.layer!=='body'
    this.modal('导出参考',exportForm,'导出',async data=>{
      const format=data.get('format')
      if (format==='obj') return download(bodyObject(this.model.geometry),'人体参考.obj')
      if (this.loading) await this.loading
      if (this.aborter.signal.aborted) return
      if (anatomy && !this.stage.atlas) throw Error('解剖图层尚未载入。请关闭窗口并重新选择图层。')
      const png=await renderPNG(this.stage,this.state,{
        size:Number(data.get('size')),sheet:format==='sheet',transparent:data.has('transparent')
      })
      if (this.aborter.signal.aborted) return
      download(png,format==='sheet'?'人体四视图.png':'人体参考.png')
    })
    if (!import.meta.surfaceOnly && anatomy) {
      const note=this.$('.fig-credit-note')
      const button=note.querySelector('button'), field=note.querySelector('textarea')
      note.hidden=false
      button.onclick=async()=>{
        if (this.loading) await this.loading
        if (!this.stage.atlas || !note.isConnected) return
        field.value=this.stage.atlas.credit
        try {
          await navigator.clipboard.writeText(field.value)
          button.textContent='已复制署名与许可'
        } catch {
          // Local files and private windows can prohibit clipboard writes.
          field.hidden=false
          field.select()
          button.textContent='已选中，请手动复制'
        }
      }
    }
    const format=this.$('[name=format]')
    format.onchange=()=>{
      this.$('.fig-png-options').hidden=format.value==='obj'
      this.$('.fig-obj-note').hidden=format.value!=='obj'
    }
  }
  async open(file) {
    if (!file) return
    try {
      if (file.size>maxFileSize) throw Error('场景文件不能超过 128 KB。')
      const data=validate(JSON.parse(await file.text()))
      if (this.aborter.signal.aborted) return
      this.begin()
      this.restore(data)
      this.commit()
      this.toast('已打开场景。')
    } catch (error) {
      this.toast(error instanceof SyntaxError ? '请选择人体参考导出的场景 JSON。' : error.message)
    }
  }

  connect() {
    const {root,aborter}=this
    const listen=(node,type,fn)=>node.addEventListener(type,fn,{signal:aborter.signal})
    listen(root,'click',event=>{
      const b=event.target.closest('[data-do]')
      if (!event.target.closest('.fig-camera,.fig-views')) this.$('.fig-views').hidden=true
      if (b) this.action(b.dataset.do,b.dataset.arg)
    })
    listen(root,'input',({target})=>{
      if (target.dataset.key && target.type!=='checkbox' && target.tagName!=='SELECT') this.edit(target,false)
    })
    listen(root,'change',({target})=>{
      if (target.dataset.key) this.edit(target,true)
      if (target.hasAttribute('data-part')) this.choosePart(target.value)
      if (target.hasAttribute('data-joints')) this.select(target.value)
      if (target.hasAttribute('data-file')) {
        this.open(target.files[0])
        target.value=''
      }
    })
    listen(root,'dblclick',({target})=>{
      if (target.type==='range') {
        target.value=displayValue(this.defaults,target.dataset.key)
        this.edit(target,true)
      }
    })
    listen(root,'pointerdown',event=>{
      const sphere=event.target
      if (!sphere.matches('.fig-sphere')) return
      sphere.setPointerCapture(event.pointerId)
      const {look}=this.state
      const az=look.azimuth,el=look.elevation
      this.begin()
      sphere.onpointermove=e=>{
        look.azimuth=Math.round(wrap(az+(e.clientX-event.clientX)*1.9))
        look.elevation=Math.round(clamp(el-(e.clientY-event.clientY)*1.4,-85,90))
        this.request(false,true)
      }
      sphere.onlostpointercapture=()=>{
        sphere.onpointermove=null
        this.commit()
      }
    })
    listen(root,'dragover',e=>e.preventDefault())
    listen(root,'drop',e=>{e.preventDefault();this.open(e.dataTransfer.files[0])})
    listen(window,'keydown',e=>{
      const ctrl=e.ctrlKey||e.metaKey, key=e.key.toLowerCase()
      if (!ctrl && key==='h' && this.state.look.solo) return
      if (this.dialog.open || e.isComposing) return
      if (e.target.matches('input,select,textarea,[contenteditable]') &&
        !(ctrl && (['s','o'].includes(key)||e.target.type==='range'))) return
      if (key===' ' && e.target.tagName!=='BUTTON') {e.preventDefault();this.space=true;return}
      const action=ctrl?({s:'save',z:e.shiftKey?'redo':'undo',y:'redo',o:'open'})[key]:
        ({f:'fit',m:'flip','.':'focus','?':'help',tab:'expand',h:'toggle',x:'toggle',g:'toggle'})[key]
      if (key==='escape') {
        this.root.classList.remove('library-open')
        this.$('.fig-views').hidden=true
        if (this.root.classList.contains('fig-full')) this.action('expand')
      }
      if (action && !e.altKey && !(key==='tab' && (e.shiftKey || e.target.tagName!=='CANVAS'))) {
        e.preventDefault()
        if (!e.repeat) this.action(action,({h:'settings.handles',x:'settings.bones',g:'look.grid'})[key])
      }
    })
    listen(window,'keyup',e=>{if (e.key===' ') this.space=false})
    listen(window,'blur',()=>{this.space=false})
    listen(window,'pagehide',()=>this.persist())
    listen(this.$('.fig-canvas'),'webglcontextlost',()=>this.toast('图形设备连接中断，请保存场景并重新打开。'))
    listen(this.$('.fig-canvas'),'webglcontextrestored',()=>this.request())
  }

  dispose() {
    this.aborter.abort()
    this.persist()
    this.observer.disconnect()
    this.interaction.dispose()
    this.stage.dispose()
    this.model.dispose()
    clearTimeout(this.toastTimer)
    if (this.frame!=null) cancelAnimationFrame(this.frame)
  }
}
