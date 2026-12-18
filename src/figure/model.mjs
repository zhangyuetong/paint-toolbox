import {Vector3} from 'three'
import {morph} from './shape.mjs'
import {Rig} from './rig.mjs'
import {Subdivision, palette, skin, splitTwist} from './skinning.mjs'
import {activation, contract, muscleFields, SkinTension, support, volumeCenter} from './mechanics.mjs'

export class FigureModel {
  constructor(data) {
    this.data = data
    this.surface = new Subdivision(data.count,data.quads)
    this.geometry = this.surface.geom
    this.flexed = new Float32Array(data.count*3)
    this.posed = new Float32Array(this.flexed.length)
  }

  reshape(shape) {
    const {positions,anchors} = morph(this.data,shape)
    this.base = positions
    this.rig = new Rig(this.data,anchors)
    this.matrices = new Float32Array(this.rig.skinBones.length*8)
    this.binding = splitTwist(this.rig,positions,this.data.indices,this.data.weights,4)
    this.fields = muscleFields(this.rig,this.data,positions,shape)
    this.tension = new SkinTension(this.data,this.surface.edges,this.base)
    this.shapeKey = JSON.stringify(shape)
  }

  update({shape,pose,settings}) {
    if (JSON.stringify(shape) !== this.shapeKey) this.reshape(shape)
    const {rig,data,posed,geometry} = this
    this.pinError = rig.solve(pose,settings)
    const snap = settings.ground && !Object.keys(pose.pins).length
    palette(rig.skinBones,this.matrices)
    const {indices,weights,stride} = this.binding
    // Estimate load on the uncontracted body first. No dependence on the
    // previous frame, so scrubbing, loading and undo give the same result.
    skin(this.base,posed,this.matrices,indices,weights,stride)
    const {reactions}=support(posed,volumeCenter(posed,data.quads),data,snap)
    this.active = activation(rig,pose,reactions)
    contract(this.base,this.flexed,this.fields,this.active,settings.flex)
    skin(this.flexed,posed,this.matrices,indices,weights,stride)
    this.tension.project(posed)
    this.surface.update(posed)
    if (snap) {
      const lift = -geometry.boundingBox.min.y
      const delta = new Vector3(0,lift,0)
      pose.root[1] += lift
      rig.translate(delta)
      palette(rig.skinBones,this.matrices)
      geometry.boundingBox.translate(delta)
      geometry.boundingSphere.translate(delta)
      for (const v of [posed, this.surface.output]) {
        for (let i=1; i<v.length; i+=3) v[i]+=lift
      }
    }
    this.balance = support(posed,volumeCenter(posed,data.quads),data)
  }

  pick(faceIndex) {
    const {indices,quads} = this.data
    const vertex = quads[faceIndex>>1]
    return this.rig.bones[indices[vertex*4]].name
  }

  dispose() { this.geometry.dispose() }
}
