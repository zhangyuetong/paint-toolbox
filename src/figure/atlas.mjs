import {
  BufferAttribute, Color, DoubleSide, DynamicDrawUsage, Group, Mesh, MeshBasicMaterial, MeshNormalMaterial,
  MeshStandardMaterial
} from 'three'
import {bindAtlas,poseAttachments} from './atlas-bind.mjs'
import {bindSurfaces} from './attachments.mjs'
import {TissueSolver} from './tissue.mjs'
import {bodyEnvelope} from './envelope.mjs'
import {instantiate,sections} from './anatomy.mjs'
import {shoulderCredit} from './shoulder-fit.mjs'
import {geometry,refresh,skin,splitTwist} from './skinning.mjs'
import {filterShadows} from './shaders.mjs'

const palette = ['#bd5545','#ad4036','#c66953','#a74940','#ce745c','#c15441']
const tendon = new Color('#ead7b8'), warm = new Color('#ffb03c')

const drivesSkin=({settings},draft=false)=>!draft && settings.coupling && settings.flex>0
export const needsAtlas=(state,draft=false)=>state.look.layer!=='body' || drivesSkin(state,draft)
export const bodyOpacity=look=>look.layer==='body'?1:
  look.layer==='overlay'&&!look.solo?look.shell/100:0

function layerData(data,instances,soft) {
  // Keep all pieces of a named structure (e.g. the heads of the biceps)
  // contiguous. Solo mode then needs only a draw range, no duplicate mesh.
  const groups = new Map()
  let vertices=0, indices=0
  for (const part of instances) {
    if (part.soft!==soft) continue
    const {title,from,count}=part
    if (!groups.has(title)) groups.set(title,[])
    for (const field of ['attachment','baseWeight','collar','sheath']) {
      part[field]=data[field].subarray(from,from+count)
    }
    groups.get(title).push(part)
  }
  const parts=Array.from(groups.values()).flat()
  for (const p of parts) {
    p.start=vertices
    p.faceStart=indices/3
    vertices+=p.count
    indices+=p.n
    p.faceEnd=indices/3
  }
  const points = new Float32Array(3*vertices)
  const faces = new Uint32Array(indices)
  for (const {side,start,count,from,faceStart,index,n} of parts) {
    const mirror = side==='r'
    for (let i=0; i<count*3; i++) {
      points[start*3+i] = data.points[from*3+i]*(mirror && i%3===0 ? -1 : 1)
    }
    for (let j=0; j<n; j+=3) {
      faces[faceStart*3+j]   = start+data.faces[index+j]
      faces[faceStart*3+j+1] = start+data.faces[index+j+(mirror?2:1)]
      faces[faceStart*3+j+2] = start+data.faces[index+j+(mirror?1:2)]
    }
  }
  return {groups,parts,points,faces,vertices}
}

class AnatomicalLayer {
  constructor(data,instances,soft) {
    const {groups,parts,points,faces,vertices} = layerData(data,instances,soft)
    this.groups=groups
    this.soft=soft
    this.parts=parts
    this.points=points
    this.digits=data.digits
    this.profile=data.profile
    this.eye=data.eye
    this.base=new Float32Array(points.length)
    this.indices=new Uint8Array(2*vertices)
    this.weights=new Float32Array(2*vertices)
    // The solver, normals and downloads use the same uncut topology.
    // Only the muscle draw buffer changes when a layer is peeled away.
    this.faces=faces
    const geom = geometry(new Float32Array(points.length),soft?faces.slice():faces)
    geom.setAttribute('color',new BufferAttribute(new Float32Array(points.length),3).setUsage(DynamicDrawUsage))
    this.clay=filterShadows(new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.76}))
    this.flat=new MeshBasicMaterial({color:0x202a30,side:DoubleSide})
    this.normal=new MeshNormalMaterial({side:DoubleSide})
    this.mesh=new Mesh(geom,this.clay)
    this.mesh.receiveShadow = this.mesh.castShadow = true
    this.mesh.renderOrder=soft?3:0
    this.mesh.userData.layer=this
  }

  update(model,state,envelope,draft=false) {
    if (this.rig!==model.rig) {
      bindAtlas(this,model,state.shape,envelope)
      this.rig=model.rig
      this.binding=this.soft ? splitTwist(this.rig,this.base,this.indices,this.weights,2) :
        {indices:this.indices,weights:this.weights,stride:2}
      if (this.soft) this.tissue.bind(model,state.shape,this)
    }
    const geom=this.mesh.geometry
    const {indices,weights,stride}=this.binding
    const dst=geom.attributes.position.array
    skin(this.base,dst,model.matrices,indices,weights,stride)
    if (this.soft) {
      poseAttachments(this,this.rig,dst)
      this.attach(dst)
      this.tissue.raw?.set(dst)
      this.tissue.solve(dst,model.geometry,model.units,draft)
    }
    refresh(geom,this.faces)
  }

  // Colour belongs to the rest shape. A selection is a temporary tint,
  // so it must never become part of a downloaded mesh.
  get colors() {
    if (this.baseColors) return this.baseColors
    const colors=this.baseColors=new Float32Array(this.points.length)
    const color=new Color()
    for (const p of this.parts) {
      const boneColor = ['cartilage','disc'].includes(p.tissue)?'#a9c3bd':'#f8e5c0'
      const flesh = palette[p.label.codePointAt(0)%palette.length]
      const tone = new Color(this.soft?flesh:boneColor)
      if (p.tissue==='tendon'||p.tissue==='fascia') tone.copy(tendon)
      let min=Infinity, max=-Infinity
      for (let i=p.start; i<p.start+p.count; i++) {
        const h = this.points[i*3+1]
        min=Math.min(min,h)
        max=Math.max(max,h)
      }
      for (let i=p.start; i<p.start+p.count; i++) {
        color.copy(tone)
        if (p.material?.field && !p.material.span) {
          const s=(this.points[i*3+1]-min)/(max-min)
          color.lerp(tendon,Math.pow(Math.abs(s*2-1),5)*.88)
        }
        if (p.sheath[i-p.start]) color.lerp(tendon,.88*p.sheath[i-p.start]/255)
        color.toArray(colors,3*i)
      }
    }
    return colors
  }
  material(finish,title) {
    const mat = this.mesh.material = finish==='flat'||finish==='ink' ? this.flat :
      finish==='normal' ? this.normal : this.clay
    if (!this.groups.has(title)) title=''
    if (mat!==this.clay || title===this.tinted) return
    const attr=this.mesh.geometry.attributes.color
    if (this.tinted===undefined) attr.array.set(this.colors)
    for (const p of this.groups.get(this.tinted)??[]) {
      const from=3*p.start
      attr.array.set(this.colors.subarray(from,from+3*p.count),from)
    }
    const color=new Color()
    for (const p of this.groups.get(title)??[]) {
      for (let i=p.start;i<p.start+p.count;i++) {
        color.fromArray(this.colors,3*i).lerp(warm,.84).toArray(attr.array,3*i)
      }
    }
    this.tinted=title
    attr.needsUpdate=true
  }
  pick(i) { return this.parts.find(p=>i>=p.faceStart&&i<p.faceEnd) }
  section(key='all') {
    if ((this.visibleSection??'all')===key) return
    this.visibleSection=key
    const index=this.mesh.geometry.index
    index.array.set(this.faces)
    // Keep the face numbers stable for picking and solo mode. Degenerate
    // triangles are invisible to the colour, depth, ray and shadow passes.
    for (const p of this.parts) if (this.hidden(p)) index.array.fill(p.start,3*p.faceStart,3*p.faceEnd)
    index.needsUpdate=true
  }
  hidden(part) {
    return this.soft && sections[this.visibleSection??'all'].hide.includes(part.label)
  }
  restrict(title) {
    const group=this.groups.get(title)
    const first=group?.[0].faceStart??0, last=group?.at(-1).faceEnd??Infinity
    this.mesh.geometry.setDrawRange(3*first,3*(last-first))
    this.mesh.visible=!title || !!group
  }
  dispose() {
    this.tissue?.restSurface?.geom.dispose()
    this.mesh.geometry.dispose()
    for (const mat of [this.clay,this.flat,this.normal]) mat.dispose()
  }
}

export class Atlas {
  root = new Group()
  constructor(data,{captureRaw=false}={}) {
    const instances=instantiate(data.parts)
    this.bones = new AnatomicalLayer(data,instances,false)
    this.muscles = new AnatomicalLayer(data,instances,true)
    this.muscles.attach=bindSurfaces(data,this.bones,this.muscles)
    this.muscles.tissue=new TissueSolver(data,this.bones,this.muscles)
    if (captureRaw) this.muscles.tissue.raw=new Float32Array(this.muscles.base.length)
    // For an X-ray view, composite only the nearest muscle surface over
    // the bones. Stacking all the far-side triangles makes the figure opaque.
    this.depth = new Mesh(this.muscles.mesh.geometry,new MeshBasicMaterial({colorWrite:false,side:DoubleSide}))
    this.depth.renderOrder=2
    this.root.add(this.bones.mesh,this.muscles.mesh,this.depth)
    this.credit=data.credit+'\n'+shoulderCredit
  }

  update(model,state,draft=false) {
    const coupled=drivesSkin(state,draft)
    if (model.coupled && !coupled) model.applyTissue(null)
    if (!needsAtlas(state,draft)) return
    // FigureModel produces a new unit set for every pose/shape solve.
    // Changing visibility alone must not replay the tissue simulation.
    if (this.units!==model.units || this.draft!==draft) {
      if (this.bones.rig!==model.rig) this.envelope=bodyEnvelope(model)
      this.bones.update(model,state,this.envelope)
      this.units=model.units
      this.draft=draft
      this.pending={model,state,draft}
    }
    if (state.look.solo) {
      const part=this.find(state.look.solo)
      if (!part || (part.soft && state.look.layer==='bone')) state.look.solo=''
      else this.selection=part
    }
    if (this.musclesVisible(state.look) || coupled) this.ensureMuscles()
    if (coupled && !model.coupled) {
      this.muscles.tissue.couple(model,this.muscles.mesh.geometry.attributes.position.array,state.settings.flex/100)
    }
  }

  musclesVisible({layer,solo,muscleOpacity}) {
    if (solo) return this.muscles.groups.has(solo)
    return layer==='muscle' || (layer==='overlay' && muscleOpacity>0)
  }

  // Opacity and isolation can change without another pose update.
  ensureMuscles() {
    if (!this.pending) return
    const {model,state,draft}=this.pending
    this.muscles.update(model,state,this.envelope,draft)
    this.pending=null
  }

  find(title) {
    return (this.muscles.groups.get(title) || this.bones.groups.get(title))?.[0]
  }

  // Selection, isolation and the inspector all refer to the whole title.
  // A ray can hit a passive piece of a partly contractile group.
  activeParts(part) {
    return part.soft ? this.muscles.groups.get(part.title).filter(p=>p.material?.unit) : []
  }

  positions(title) {
    const layer=this.muscles.groups.has(title)?this.muscles:this.bones
    const group=layer.groups.get(title)
    if (!group) return
    if (layer.soft) this.ensureMuscles()
    const last=group.at(-1)
    return layer.mesh.geometry.attributes.position.array.subarray(
      group[0].start*3,(last.start+last.count)*3)
  }

  show({look}) {
    this.root.visible = look.layer!=='body'
    if (!this.root.visible) return
    const overlay = look.layer==='overlay'&&!look.solo
    const muscle = this.muscles.mesh
    this.muscles.section(look.solo?'all':look.section)
    this.bones.restrict(look.solo)
    this.muscles.restrict(look.solo)
    muscle.visible=this.musclesVisible(look)
    if (muscle.visible) this.ensureMuscles()
    muscle.castShadow = !overlay
    const title=!look.solo && look.highlight && this.selection?.title || ''
    this.bones.material(look.finish,title)
    if (muscle.visible) this.muscles.material(look.finish,title)
    const mat=muscle.material
    mat.opacity=overlay ? look.muscleOpacity/100 : 1
    mat.transparent=mat.opacity<1
    mat.depthWrite=!mat.transparent
    this.depth.visible = muscle.visible && mat.transparent
    mat.forceSinglePass=true
  }

  // Each named group is contiguous in both buffers. Return only its own
  // vertices and rebase the indices, excluding every hidden structure.
  *visibleMeshes(state) {
    this.show(state)
    for (const layer of [this.bones,this.muscles]) {
      if (!layer.mesh.visible) continue
      const {geometry,material}=layer.mesh
      for (const [name,parts] of layer.groups) {
        const first=parts[0],last=parts.at(-1)
        if (layer.hidden(first) || (state.look.solo && state.look.solo!==name)) continue
        const slice=array=>array.subarray(first.start*3,(last.start+last.count)*3)
        const faces=layer.faces.subarray(first.faceStart*3,last.faceEnd*3)
        yield {name,opacity:material.opacity,colors:slice(layer.colors),
          positions:slice(geometry.attributes.position.array), normals:slice(geometry.attributes.normal.array),
          indices:faces.map(i=>i-first.start)}
      }
    }
  }

  pick(raycaster) {
    const {bones,muscles}=this
    const list=[bones.mesh,muscles.mesh].filter(mesh=>mesh.visible)
    const [hit] = raycaster.intersectObjects(list,false)
    return hit?.object.userData.layer.pick(hit.faceIndex)
  }

  dispose() {
    this.depth.material.dispose()
    this.bones.dispose()
    this.muscles.dispose()
  }
}
