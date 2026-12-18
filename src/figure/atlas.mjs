import {
  BufferAttribute, Color, DoubleSide, DynamicDrawUsage, Group, Mesh, MeshBasicMaterial, MeshNormalMaterial,
  MeshStandardMaterial
} from 'three'
import {bindAtlas,poseForearm} from './atlas-bind.mjs'
import {geometry,refresh,skin,splitTwist} from './skinning.mjs'
import {filterShadows} from './shaders.mjs'

const palette = ['#bd5545','#ad4036','#c66953','#a74940','#ce745c','#c15441']
const tendon = new Color('#ead7b8'), warm = new Color('#ffb03c')

function layerData(data,soft) {
  // Keep all pieces of a named structure (e.g. the heads of the biceps)
  // contiguous. Solo mode then needs only a draw range, no duplicate mesh.
  const groups = new Map()
  let vertices=0, indices=0
  for (const [label,space,both,isMuscle,id,from,count,index,n] of data.parts) {
    if (isMuscle!==soft) continue
    for (const side of both ? ['l','r'] : ['']) {
      const title = (side==='l'?'左':side==='r'?'右':'')+label
      if (!groups.has(title)) groups.set(title,[])
      groups.get(title).push({label,space,side,title,id,from,index,n,count,soft})
    }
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
      points[start*3+i] = data.points[from*3+i]*(mirror && i%3===0 ? -.1 : .1)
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
  constructor(data,soft) {
    const {groups,parts,points,faces,vertices} = layerData(data,soft)
    this.groups=groups
    this.soft=soft
    this.parts=parts
    this.points=points
    this.base=new Float32Array(points.length)
    this.flexed=new Float32Array(points.length)
    this.indices=new Uint8Array(2*vertices)
    this.weights=new Float32Array(2*vertices)
    const geom = geometry(new Float32Array(points.length),faces)
    geom.setAttribute('color',new BufferAttribute(new Float32Array(points.length),3).setUsage(DynamicDrawUsage))
    this.clay=filterShadows(new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.76}))
    this.flat=new MeshBasicMaterial({color:0x202a30,side:DoubleSide})
    this.normal=new MeshNormalMaterial({side:DoubleSide})
    this.mesh=new Mesh(geom,this.clay)
    this.mesh.receiveShadow = this.mesh.castShadow = true
    this.mesh.renderOrder=soft?3:0
    this.mesh.userData.layer=this
  }

  update(model,state) {
    if (this.rig!==model.rig) {
      bindAtlas(this,model,state.shape)
      this.rig=model.rig
      this.binding=this.soft ? splitTwist(this.rig,this.base,this.indices,this.weights,2) :
        {indices:this.indices,weights:this.weights,stride:2}
    }
    this.flexed.set(this.base)
    if (this.soft) {
      for (const p of this.parts) {
        if (!p.activity) continue
        const t = model.active[p.side][p.activity]*state.settings.flex/100
        for (let k=0; k<p.forces.length; k++) this.flexed[3*p.start+k] += t*p.forces[k]
      }
    }
    const geom=this.mesh.geometry
    const {indices,weights,stride}=this.binding
    const dst=geom.attributes.position.array
    skin(this.flexed,dst,model.matrices,indices,weights,stride)
    if (!this.soft) for (const p of this.parts) {
      if (p.forearm) poseForearm(p,this.base,dst)
    }
    refresh(geom)
  }

  material(finish,title) {
    const mat = this.mesh.material = finish==='flat'||finish==='ink' ? this.flat :
      finish==='normal' ? this.normal : this.clay
    if (mat!==this.clay) return
    if (title === this.tinted) return
    this.tinted=title
    const attr=this.mesh.geometry.attributes.color
    const color=new Color()
    for (const p of this.parts) {
      const boneColor = ['肋软骨','椎间盘'].includes(p.label)?'#a9c3bd':'#f8e5c0'
      const flesh = palette[p.label.codePointAt(0)%palette.length]
      const tone = new Color(this.soft?flesh:boneColor)
      if (['跟腱','髂胫束','腹白线'].includes(p.label)) tone.copy(tendon)
      let min=Infinity, max=-Infinity
      for (let i=p.start; i<p.start+p.count; i++) {
        const h = this.points[i*3+1]
        min=Math.min(min,h)
        max=Math.max(max,h)
      }
      for (let i=p.start; i<p.start+p.count; i++) {
        color.copy(tone)
        if (p.activity && p.label!=='三角肌') {
          const s=(this.points[i*3+1]-min)/(max-min)
          color.lerp(tendon,Math.pow(Math.abs(s*2-1),5)*.88)
        }
        if (title===p.title) color.lerp(warm,.84)
        color.toArray(attr.array,3*i)
      }
    }
    attr.needsUpdate=true
  }
  pick(i) { return this.parts.find(p=>i>=p.faceStart&&i<p.faceEnd) }
  restrict(title) {
    const group=this.groups.get(title)
    const first=group?.[0].faceStart??0, last=group?.at(-1).faceEnd??Infinity
    this.mesh.geometry.setDrawRange(3*first,3*(last-first))
    this.mesh.visible=!title || !!group
  }
  dispose() {
    this.mesh.geometry.dispose()
    for (const mat of [this.clay,this.flat,this.normal]) mat.dispose()
  }
}

export class Atlas {
  root = new Group()
  constructor(data) {
    this.bones = new AnatomicalLayer(data,false)
    this.muscles = new AnatomicalLayer(data,true)
    // For an X-ray view, composite only the nearest muscle surface over
    // the bones. Stacking all the far-side triangles makes the figure opaque.
    this.depth = new Mesh(this.muscles.mesh.geometry,new MeshBasicMaterial({colorWrite:false,side:DoubleSide}))
    this.depth.renderOrder=2
    this.root.add(this.bones.mesh,this.muscles.mesh,this.depth)
    this.credit=data.credit
  }

  update(model,state) {
    this.bones.update(model,state)
    if (state.look.layer!=='bone') this.muscles.update(model,state)
    if (state.look.solo) {
      const part=this.find(state.look.solo)
      if (!part || (part.soft && state.look.layer==='bone')) state.look.solo=''
      else this.selection=part
    }
  }

  find(title) {
    return (this.muscles.groups.get(title) || this.bones.groups.get(title))?.[0]
  }

  positions(title) {
    const layer=this.muscles.groups.has(title)?this.muscles:this.bones
    const group=layer.groups.get(title)
    if (!group) return
    const last=group.at(-1)
    return layer.mesh.geometry.attributes.position.array.subarray(
      group[0].start*3,(last.start+last.count)*3)
  }

  show({look}) {
    this.root.visible = look.layer!=='body'
    if (!this.root.visible) return
    const overlay = look.layer==='overlay'&&!look.solo
    const muscle = this.muscles.mesh
    this.bones.restrict(look.solo)
    this.muscles.restrict(look.solo)
    if (!look.solo) muscle.visible=look.layer==='muscle'||(overlay&&look.muscleOpacity>0)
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
