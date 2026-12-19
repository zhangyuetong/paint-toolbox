import {Vector3} from 'three'
import {morph} from './shape.mjs'
import {fitHands,Rig} from './rig.mjs'
import {restPose} from './joints.mjs'
import {bindUnits,muscleUnits} from './muscle-unit.mjs'
import {Subdivision, bindChest, palette, skin, splitTwist} from './skinning.mjs'
import {contract, muscleFields, muscleSignals, SkinTension, support, volumeCenter} from './mechanics.mjs'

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
    fitHands(this.data,positions,anchors)
    this.base = positions
    this.rig = new Rig(this.data,anchors)
    this.restRig = new Rig(this.data,anchors)
    this.restRig.solve(restPose(),{shoulders:true})
    this.muscleLines = bindUnits(this.restRig)
    this.matrices = palette(this.rig.skinBones)
    this.binding = splitTwist(this.rig,positions,this.data.indices,this.data.weights,4)
    bindChest(this.rig,shape,positions,this.binding)
    this.fields = muscleFields(this.rig,this.data,positions,shape)
    this.tension = new SkinTension(this.data,this.surface.edges,this.base,this.rig)
    this.shapeKey = JSON.stringify(shape)
  }

  update({shape,pose,settings}) {
    this.coupled=false
    if (JSON.stringify(shape) !== this.shapeKey) this.reshape(shape)
    const {rig,data,posed,geometry} = this
    this.pinError = rig.solve(pose,settings)
    const snap = settings.ground && !Object.keys(pose.pins).length
    palette(rig.skinBones,this.matrices)
    const {indices,weights,stride} = this.binding
    // Estimate load on the uncontracted body first. No dependence on the
    // previous frame, so scrubbing, loading and undo give the same result.
    skin(this.base,posed,this.matrices,indices,weights,stride)
    const strength=settings.flex/100
    const signals=strength && muscleSignals(rig,support(posed,volumeCenter(posed,data.quads),data,snap).reactions)
    this.units=muscleUnits(this.muscleLines,rig,signals,strength)
    if (strength) {
      contract(this.base,this.flexed,this.fields,this.units)
      skin(this.flexed,posed,this.matrices,indices,weights,stride)
    } else this.flexed.set(this.base)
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

  applyTissue(surface,v,strength) {
    if (surface) {
      this.uncoupled??=new Float32Array(this.posed.length)
      this.uncoupled.set(this.posed)
      surface.apply(this,v,strength)
    } else {
      if (!this.coupled) return
      this.posed.set(this.uncoupled)
    }
    this.coupled=!!surface
    this.surface.update(this.posed)
    this.balance=support(this.posed,volumeCenter(this.posed,this.data.quads),this.data)
  }

  pick(faceIndex) {
    const {indices,quads} = this.data
    const vertex = quads[faceIndex>>1]
    return this.rig.bones[indices[vertex*4]].name
  }

  dispose() { this.geometry.dispose() }
}
