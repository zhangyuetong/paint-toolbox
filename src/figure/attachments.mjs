import {Matrix3,Vector3} from 'three'

// Embed each attached region in its atlas bone. The rig poses each shaft
// and the local basis also captures its shape. The nearest bone vertex carries
// translation, three independent directions carry rotation and scale.
function basis(points,bone) {
  const [o,a,b,c]=bone.basis.map(i=>new Vector3().fromArray(points,3*(bone.start+i)))
  a.sub(o)
  b.sub(o)
  c.sub(o)
  return new Matrix3().set(a.x,b.x,c.x, a.y,b.y,c.y, a.z,b.z,c.z)
}

export function bindSurfaces(data,bones,muscles) {
  const delta=new Vector3(), point=new Vector3()
  const motion=new Float32Array(3*data.muscleVertex.length)
  // Left and right share the same indices in the pack, but have independent
  // offsets, anchors and motion. Work on one part at a time.
  const bindings=muscles.parts.filter(p=>p.field).map(part=>{
    const anchors=part.anchors.map(({bone,start,count})=>{
      const inverse=basis(bones.points,bone).invert(), offsets=new Float32Array(3*count)
      for (let k=start;k<start+count;k++) {
        const i=3*(part.start+data.muscleVertex[k])
        const j=3*(bone.start+data.boneVertex[k])
        delta.fromArray(muscles.points,i).sub(point.fromArray(bones.points,j))
          .applyMatrix3(inverse).toArray(offsets,3*(k-start))
      }
      return {bone,start,count,offsets}
    })
    return {part,anchors}
  })
  return (dst,skeleton=bones.mesh.geometry.attributes.position.array)=>{
    for (const {part,anchors} of bindings) {
      for (const {bone,start,count,offsets} of anchors) {
        const frame=basis(skeleton,bone)
        for (let k=start;k<start+count;k++) {
          const i=3*(part.start+data.muscleVertex[k])
          const j=3*(bone.start+data.boneVertex[k])
          delta.fromArray(offsets,3*(k-start)).applyMatrix3(frame).add(point.fromArray(skeleton,j))
            .sub(point.fromArray(dst,i)).toArray(motion,3*k)
        }
      }
      // Interpolate the displacements, not the bone coordinates. A distant
      // muscle belly does not have the lever arm of a bony attachment.
      const {start,count}=part.field
      for (let k=start;k<start+count;k++) {
        const i=3*(part.start+data.sample[k]), j=3*data.handle[k]
        const w=data.influence[k]/255
        dst[i]+=w*motion[j]
        dst[i+1]+=w*motion[j+1]
        dst[i+2]+=w*motion[j+2]
      }
    }
  }
}
