// Standing D27 (cm). Intersect the manubrium with the sagittal plane so
// neither the raised lateral corners nor the mesh density set the height.
export function chestSpan(atlas) {
  const {mesh,parts}=atlas.bones
  const {attributes,index}=mesh.geometry
  const {position:v}=attributes
  const notch=parts.find(p=>p.id==='FJ3290')
  const rib=parts.find(p=>p.label==='肋骨' && p.level===10 && p.side==='r')
  let top=-Infinity,bottom=Infinity
  for (let k=3*notch.faceStart;k<3*notch.faceEnd;k+=3) {
    for (let i=0;i<3;i++) {
      const a=index.array[k+i],b=index.array[k+(i+1)%3]
      const x=v.getX(a),z=v.getX(b)
      if (x<=0 && z>0) top=Math.max(top,v.getY(a)-x*(v.getY(b)-v.getY(a))/(z-x))
    }
  }
  for (let i=rib.start;i<rib.start+rib.count;i++) bottom=Math.min(bottom,v.getY(i))
  if (!(top>bottom)) throw Error('胸廓标志点无效')
  return (top-bottom)*100
}
