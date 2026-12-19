import {
  Color, DepthTexture, DirectionalLight, DoubleSide, HemisphereLight, Matrix4, Mesh,
  MeshBasicMaterial, MeshNormalMaterial, MeshStandardMaterial, OrthographicCamera,
  PCFShadowMap, PlaneGeometry, Scene, ShaderMaterial, ShadowMaterial, Vector2, Vector3,
  WebGLRenderer, WebGLRenderTarget
} from 'three'
import {CameraRig, direction} from './camera.mjs'
import {bodyOpacity} from './atlas.mjs'
import {quadVertex, composite, filterShadows, floorVertex, floorFragment} from './shaders.mjs'

export const lighting = {
  '柔光': {azimuth:-40, elevation:42, key:255, fill:110, rim:120, softness:5, warmth:14, ao:70},
  '侧光': {azimuth:79, elevation:28, key:335, fill:51, rim:71, softness:2, warmth:4, ao:65},
  '顶光': {azimuth:-15, elevation:78, key:345, fill:72, rim:84, softness:3, warmth:18, ao:65},
  '逆光': {azimuth:-135, elevation:34, key:420, fill:40, rim:145, softness:5, warmth:42, ao:40},
  '底光': {azimuth:30, elevation:-30, key:220, fill:38, rim:57, softness:4, warmth:-24, ao:55}
}
export const finishes = {clay:'塑像', toon:'分级明暗', ink:'线稿', flat:'剪影', normal:'法线'}
export const layers = {body:'体表', muscle:'肌肉', bone:'骨骼', overlay:'叠透'}
export function newLook() {
  return {
    ...lighting['柔光'], follow:true, shadow:true, grid:true, color:'#e5d3ba', background:'#c4cecf',
    finish:'clay', layer:'body', section:'all', outline:0, shell:22, muscleOpacity:65, highlight:true, solo:''
  }
}

function floor(material) {
  const obj = new Mesh(new PlaneGeometry(20,20),material)
  obj.rotation.x=-Math.PI/2
  return obj
}

export class StudioRenderer {
  cameras = new CameraRig()
  scene = new Scene()
  stage = new Scene()
  screen = new OrthographicCamera(-1,1,1,-1,0,1)
  key = new DirectionalLight()
  rim = new DirectionalLight()
  sky = new HemisphereLight(0xf8fcff,0xc4c1c1)
  clay = filterShadows(new MeshStandardMaterial({roughness:.75}))
  normal = new MeshNormalMaterial()
  flat = new MeshBasicMaterial({color:0x202a30})
  shell = new MeshStandardMaterial({
    roughness:.72, transparent:true, depthWrite:false, color:0xfff2df
  })

  constructor(canvas,model) {
    const renderer = this.renderer = new WebGLRenderer({canvas,alpha:true,antialias:false})
    renderer.setClearColor(0x000000,0)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFShadowMap
    this.target = new WebGLRenderTarget(1,1,{
      samples:Math.min(4,renderer.capabilities.maxSamples), depthTexture:new DepthTexture(1,1)
    })
    const key = this.key
    key.castShadow = true
    key.shadow.mapSize.set(1536,1536)
    key.shadow.normalBias = .002
    key.shadow.bias = -.00014
    Object.assign(key.shadow.camera,{near:.5,far:10,left:-1.3,right:1.3,top:1.3,bottom:-1.3})
    key.shadow.camera.updateProjectionMatrix()
    const body = this.body = new Mesh(model.geometry,this.clay)
    body.receiveShadow = body.castShadow = true
    const ground = this.shadow = floor(filterShadows(new ShadowMaterial({
      color:0x182736, opacity:.27, depthWrite:false
    })))
    ground.receiveShadow = true
    this.grid = floor(new ShaderMaterial({
      uniforms:{tint:{value:new Color(0x576e71)},opacity:{value:.22}},
      vertexShader:floorVertex, fragmentShader:floorFragment, transparent:true,
      depthWrite:false, side:DoubleSide
    }))
    this.grid.renderOrder = 1
    this.scene.add(body,key,key.target,this.rim,this.rim.target,this.sky,ground,this.grid)
    this.uniforms = {
      picture:{value:this.target.texture}, distances:{value:this.target.depthTexture},
      pixel:{value:new Vector2()}, unproject:{value:new Matrix4()}, ao:{value:0},
      ink:{value:0}, mode:{value:0}, transparentOutput:{value:false},
      lineScale:{value:1}, backdrop:{value:new Color()}
    }
    this.quad = new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
      uniforms:this.uniforms, vertexShader:quadVertex, fragmentShader:composite,
      depthTest:false,depthWrite:false
    }))
    this.quad.frustumCulled=false
    this.stage.add(this.quad)
    this.model = model
  }

  resize(width,height) {
    width = Math.max(1,Math.round(width))
    height = Math.max(1,Math.round(height))
    this.cameras.aspect = width/height
    this.renderer.setSize(width,height,false)
    this.target.setSize(width,height)
    this.uniforms.pixel.value.set(1/width,1/height)
    this.uniforms.lineScale.value = Math.max(1.05,height/680)
  }

  addAtlas(atlas) {
    this.atlas = atlas
    this.scene.add(atlas.root)
  }

  subject({look}) {
    return look.solo && this.atlas?.positions(look.solo) || this.model.posed
  }

  draw(state, {transparent=false, clean=false, draft=false}={}) {
    const {look, camera:view} = state
    const {renderer,body,uniforms:u,clay,shadow,grid,key,sky,rim} = this
    const cam = this.cameras.sync(view)
    const center = body.geometry.boundingBox.getCenter(new Vector3())
    const az = look.azimuth + (look.follow ? view.azimuth : 0)
    key.position.copy(direction(az,look.elevation)).multiplyScalar(4.5).add(center)
    key.target.position.copy(center)
    key.color.set(0xffffff).lerp(new Color(look.warmth>0?0xffbf82:0x99bcff), Math.abs(look.warmth)/100)
    key.intensity = look.key/100
    key.shadow.radius = look.softness
    sky.intensity = look.fill/100
    rim.color.set(0xcde6ff)
    rim.position.copy(direction(az+158,30)).multiplyScalar(4).add(center)
    rim.target.position.copy(center)
    rim.intensity = look.rim/100
    const layer = this.atlas ? look.layer : 'body'
    const cast = layer === 'body'
    const ink = look.finish === 'ink', flat = look.finish === 'flat', normal = look.finish === 'normal'
    clay.color.set(look.color)
    body.visible = cast || bodyOpacity(look)>0
    body.material = cast ? flat || ink ? this.flat : normal ? this.normal : clay : this.shell
    body.renderOrder = cast ? 0 : 4
    body.castShadow = cast
    this.shell.opacity = bodyOpacity(look)
    this.atlas?.show(state)
    key.castShadow = !flat && !normal && !ink && look.key>0
    shadow.visible = !transparent && !clean && look.shadow && !ink && !flat && !normal && look.elevation>0
    grid.visible = !transparent && !clean && look.grid && !ink
    grid.material.uniforms.tint.value.set(look.background).multiplyScalar(.35)
    grid.material.uniforms.opacity.value = .23
    u.ao.value = normal || ink || flat || draft ? 0 : look.ao/100
    u.mode.value = ink ? 2 : look.finish==='toon' ? 1 : 0
    u.ink.value = look.outline/100
    u.transparentOutput.value = transparent
    u.backdrop.value.set(look.background)
    u.unproject.value.copy(cam.projectionMatrixInverse)
    renderer.setRenderTarget(this.target)
    renderer.render(this.scene,cam)
    renderer.setRenderTarget(null)
    renderer.render(this.stage,this.screen)
  }

  dispose() {
    this.atlas?.dispose()
    for (const obj of [this.shadow,this.grid,this.quad]) {
      obj.geometry.dispose()
      obj.material.dispose()
    }
    for (const m of [this.clay,this.flat,this.normal,this.shell]) m.dispose()
    this.key.shadow.dispose()
    this.target.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}
