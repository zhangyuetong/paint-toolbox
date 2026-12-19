import {Box3,BufferAttribute,BufferGeometry,DoubleSide,Mesh,MeshStandardMaterial} from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {bodyOpacity,needsAtlas} from './atlas.mjs'
import {shoulderCredit} from './shoulder-fit.mjs'

export function download(blob,name) {
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

export function sceneFile(state) {
  return new Blob([JSON.stringify(state,null,2)],{type:'application/json'})
}

function* modelMeshes({model,atlas},state) {
  const {look}=state,opacity=bodyOpacity(look)
  if (opacity) {
    const {attributes,index}=model.geometry
    yield {name:'Figure',opacity,color:look.layer==='body'?look.color:'#fff2df',
      positions:attributes.position.array,normals:attributes.normal.array,indices:index.array}
  }
  if (!import.meta.surfaceOnly && look.layer!=='body') yield* atlas.visibleMeshes(state)
}

function writeOBJ(meshes,credit) {
  // Flush bounded batches rather than retaining millions of JS strings.
  const chunks=[]
  let lines=[],offset=1
  function flush() {
    chunks.push(lines.join('\n')+'\n')
    lines=[]
  }
  lines.push('# Paint Toolbox / meters / Y up')
  for (const {name,positions,normals,indices} of meshes) {
    lines.push('o '+name)
    if (offset===1) lines.push(...credit.split(/\r?\n/).map(line=>'# '+line))
    for (const [type,data] of [['v',positions],['vn',normals]]) {
      for (let i=0;i<data.length;i+=3) {
        lines.push(`${type} ${data[i].toFixed(6)} ${data[i+1].toFixed(6)} ${data[i+2].toFixed(6)}`)
        if (lines.length>=8192) flush()
      }
    }
    for (let i=0;i<indices.length;i+=3) {
      const a=indices[i]+offset,b=indices[i+1]+offset,c=indices[i+2]+offset
      lines.push(`f ${a}//${a} ${b}//${b} ${c}//${c}`)
      if (lines.length>=8192) flush()
    }
    offset+=positions.length/3
  }
  if (lines.length) flush()
  return new Blob(chunks,{type:'model/obj'})
}

async function writeGLB(meshes,credit) {
  const materials=new Map(),objects=[]
  for (const {name,positions,normals,indices,colors,color,opacity} of meshes) {
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new BufferAttribute(positions,3))
    geometry.setAttribute('normal',new BufferAttribute(normals,3))
    if (colors) geometry.setAttribute('color',new BufferAttribute(colors,3))
    geometry.setIndex(new BufferAttribute(indices,1))
    const key=(color??'atlas')+opacity
    if (!materials.has(key)) materials.set(key,new MeshStandardMaterial({
      color:color??0xffffff,vertexColors:!!colors,opacity,transparent:opacity<1,side:DoubleSide
    }))
    const mesh=new Mesh(geometry,materials.get(key))
    mesh.name=name
    objects.push(mesh)
  }
  const buffer=await new GLTFExporter().parseAsync(objects,{binary:true,copyright:credit})
  return new Blob([buffer],{type:'model/gltf-binary'})
}

export function modelFile(stage,state,format) {
  const credit=needsAtlas(state)?stage.atlas.credit:shoulderCredit
  const meshes=modelMeshes(stage,state)
  return format==='glb'?writeGLB(meshes,credit):writeOBJ(meshes,credit)
}

// Standard uncompressed PNG iTXt chunk immediately before IEND. Keep atlas
// provenance in the file without drawing lettering across a transparent pose.
function creditPNG(png,text) {
  const bytes=new TextEncoder().encode('iTXtCopyright\0\0\0\0\0'+text)
  let crc=0xffffffff
  for (const b of bytes) {
    crc^=b
    for (let k=0;k<8;k++) crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  const chunk=new Uint8Array(bytes.length+8), view=new DataView(chunk.buffer)
  view.setUint32(0,bytes.length-4)
  chunk.set(bytes,4)
  view.setUint32(bytes.length+4,crc^0xffffffff)
  return new Blob([png.slice(0,-12),chunk,png.slice(-12)],{type:'image/png'})
}

function png(canvas) {
  return new Promise((resolve,reject)=>canvas.toBlob(
    blob=>blob ? resolve(blob) : reject(Error('导出失败，请减小尺寸。')),'image/png'))
}

function fourViews(stage,state,size,transparent) {
  const sheet=document.createElement('canvas')
  const view=state.camera, positions=stage.subject(state)
  const {max,min}=new Box3().setFromArray(positions)
  const wide=Math.max(max.x-min.x,max.z-min.z)>(max.y-min.y)*.78
  const cols=wide?2:4, w=Math.floor(size/cols), h=wide?Math.round(w*.8):Math.round(w*1.9)
  sheet.width=w*cols
  sheet.height=h*(4/cols)
  const ctx=sheet.getContext('2d')
  stage.resize(w,h)
  Object.assign(view,{ortho:true,elevation:0,roll:0})
  const sides=[0,90,180,-90].map(azimuth=>{
    const v={...view,azimuth}
    stage.cameras.fit(v,positions,1.1)
    return v
  })
  const span=Math.max(...sides.map(v=>v.span))
  for (const [i,v] of sides.entries()) {
    state.camera={...v,span}
    stage.draw(state,{transparent,clean:true})
    ctx.drawImage(stage.renderer.domElement,i%cols*w,Math.floor(i/cols)*h)
  }
  return sheet
}

export async function renderPNG(stage,source,{size,transparent,sheet}) {
  const canvas=stage.renderer.domElement
  const width=canvas.width, height=canvas.height
  const state=structuredClone(source)
  state.look.highlight=false
  const max=stage.renderer.capabilities.maxTextureSize
  if (size>max) throw Error('当前设备不支持此分辨率，请减小尺寸。')
  let image
  try {
    if (sheet) image=fourViews(stage,state,size,transparent)
    else {
      const scale=size/Math.max(width,height)
      stage.resize(width*scale,height*scale)
      stage.draw(state,{transparent})
      image=canvas
    }
    const encoded=await png(image)
    if (stage.renderer.getContext().isContextLost()) throw Error('图形设备内存不足，请减小尺寸。')
    return needsAtlas(state) ? creditPNG(encoded,stage.atlas.credit) : encoded
  } finally {
    stage.resize(width,height)
    stage.draw(source)
  }
}
