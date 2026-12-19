import {attachments,taperEnds,StrainLimit,TissueLinks} from './tissue-links.mjs'
import {SkinTension} from './mechanics.mjs'
import {skin,palette,Subdivision} from './skinning.mjs'
import {RestShape,tissueRegions} from './tissue-regions.mjs'
import {SkinLimit} from './tissue-limit.mjs'
import {poseAttachments} from './atlas-bind.mjs'
import {SelfContact} from './self-contact.mjs'
import {MuscleContact} from './muscle-contact.mjs'
import {unitFor} from './muscle-unit.mjs'
import {TissueSurface} from './tissue-surface.mjs'
import {bundles,describe} from './muscle-anatomy.mjs'
import {musclePaths} from './muscle-path.mjs'
import {calibrateVolumes} from './muscle-volume.mjs'
import {AbdominalWall} from './abdominal-wall.mjs'
import {TissueElasticity} from './tissue-elastic.mjs'

function projectRest(layer,matrices) {
  const {indices,weights,stride}=layer.binding
  const out=new Float32Array(layer.base.length)
  skin(layer.base,out,matrices,indices,weights,stride)
  return out
}

// Reference attachments must use neutral bones even if the first frame
// is a deep lunge. Never pose the user's rig or use a previous frame.
function neutral(model,bones,layer) {
  const rig=model.restRig
  const matrices=palette(rig.skinBones)
  const skeleton=projectRest(bones,matrices)
  const muscle=projectRest(layer,matrices)
  poseAttachments(layer,rig,muscle)
  layer.attach(muscle,skeleton)
  return {muscle,rig,matrices,skeleton}
}

// Signed six-volume in m³ and its exact derivative for a closed shell.
// Subtract a local origin before summing to reduce cancellation.
function measure(p,v,f,g) {
  const o=3*p.start
  if (g) g.fill(0,o,o+3*p.count)
  let sum=0
  for (let i=3*p.faceStart;i<3*p.faceEnd;i+=3) {
    const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3
    const u=v[b]-v[a],w=v[b+1]-v[a+1],r=v[b+2]-v[a+2]
    const s=v[c]-v[a],t=v[c+1]-v[a+1],h=v[c+2]-v[a+2]
    const x=w*h-r*t,y=r*s-u*h,z=u*t-w*s
    sum+=(v[a]-v[o])*x+(v[a+1]-v[o+1])*y+(v[a+2]-v[o+2])*z
    if (g) {
      g[a]+=x; g[a+1]+=y; g[a+2]+=z
      g[b]+=x; g[b+1]+=y; g[b+2]+=z
      g[c]+=x; g[c+1]+=y; g[c+2]+=z
    }
  }
  return sum
}

// Locate each footprint once. The pins and the remaining mobility
// together determine the active range on the reshaped mesh.
function pinAttachments(p,free,data,contact,points,bones) {
  const ends=[[],[]]
  const pin=(k,end)=>{
    free[k]=0
    ends[end].push(k)
  }
  if (p.material.span) {
    const low=Math.min(...p.attachment),{footprint}=p.material
    // A broad bony footprint has a yielding rim. Sample its annotated
    // supports in source millimetres, before the arm moves near the chest.
    const surfaces=footprint && p.origin.filter(site=>!site.target.soft).map(({target})=>{
      const {surface}=contact.obstacles.find(o=>o.part===target)
      surface.refit(bones.points)
      return surface
    })
    for (let i=0;i<p.count;i++) {
      const w=p.attachment[i],k=p.start+i
      if (w===255) pin(k,1)
      else if (p.baseWeight[i]===255 || (footprint && w<=low+2)) pin(k,0)
      else if (footprint && w-low<=footprint.fringe*(255-low)) {
        const j=3*k
        if (surfaces.some(s=>s.nearest(points[j],points[j+1],points[j+2]).best<footprint.radius**2)) free[k]=.16
      }
    }
  }
  for (const {bone,start,count} of p.anchors) {
    const end=p.origin.some(site=>site.target===bone) ? 0 : 1
    for (let k=start;k<start+count;k++) pin(p.start+data.muscleVertex[k],end)
  }
  if (p.material.unit) p.ends=ends
}

export class TissueSolver {
  constructor(data,bones,layer) {
    this.bones=bones
    this.parts=layer.parts.filter(p=>p.tissue==='muscle')
    for (const [i,p] of this.parts.entries()) {
      p.material=describe(p)
      p.slot=i
    }
    const bound=new Set(this.parts.map(p=>p.id+p.side))
    for (const {id} of bundles) for (const side of ['l','r']) {
      if (!bound.has(id+side)) throw Error('Missing atlas muscle '+id+' '+side)
    }
    // Passive pieces with a measured attachment field are already carried
    // by its interpolated displacement. Additional blanket smoothing can
    // pull a narrow belly out from beneath its cover. Keep their strain,
    // self-contact, volume and boundary constraints.
    this.relaxed=this.parts.filter(p=>p.material.unit || !p.anchors.length)
    const steps=Math.max(...this.parts.map(p=>p.material.steps))
    this.passes=Array.from({length:steps},(_,pass)=>{
      const parts=this.parts.filter(p=>p.material.steps>pass)
      const elastic=parts.filter(p=>pass<(p.material.strainPasses??p.material.steps-2))
      const moving=parts.filter(p=>pass+1<p.material.steps)
      const unfold=parts.filter(p=>pass+2===p.material.steps)
      return {parts,elastic,moving,unfold,resample:parts.filter(p=>p.material.reach>1)}
    })
    const f=this.faces=layer.faces
    const n=layer.base.length
    this.delta=new Float32Array(n)
    this.contact=new MuscleContact(this.parts,f,bones,layer)
    this.self=new SelfContact(this.parts,f)
    this.fold=new Float32Array(n/3)
    this.pressure=new Float32Array(n)
    this.grad=new Float32Array(n)
    this.profile=new Float32Array(n/3)
    const free=this.free=new Float32Array(n/3)
    const lists=[]
    for (const p of this.parts) {
      for (let k=p.start;k<p.start+p.count;k++) lists[k]=[]
      // Each directed edge occurs once on the closed, oriented mesh.
      for (let i=p.faceStart*3;i<p.faceEnd*3;i+=3) {
        lists[f[i]].push(f[i+1])
        lists[f[i+1]].push(f[i+2])
        lists[f[i+2]].push(f[i])
      }
      free.fill(1,p.start,p.start+p.count)
      pinAttachments(p,free,data,this.contact,layer.points,bones)
      // A shared aponeurosis follows the common skinning field. Moving
      // each lamina independently can force a split sheet through itself.
      if (p.material.sharedSheath) for (let i=0;i<p.count;i++) {
        free[p.start+i]*=Math.max(0,1-p.sheath[i]/128)*(1-p.baseWeight[i]/255)
      }
    }
    this.start=new Uint32Array(n/3+1)
    const adjacent=[]
    for (let k=0;k<n/3;k++) {
      if (lists[k]) adjacent.push(...lists[k])
      this.start[k+1]=adjacent.length
    }
    this.adjacent=Uint32Array.from(adjacent)
    this.sheaths=this.contact.bindSheaths(this.parts,layer.points)
    // "free" controls independent motion in the solver. Even at zero
    // mobility a sheath can follow its driver after the projection passes.
    // Only points fixed to the original mapping can act as rigid supports.
    const fixed=this.fixed=new Uint8Array(free.length)
    for (const p of this.parts) {
      for (let k=p.start;k<p.start+p.count;k++) fixed[k]=free[k]===0
    }
    for (const {layers} of this.sheaths) for (const {links} of layers) {
      for (let i=0;i<links.length;i+=3) fixed[links[i]/3]=0
    }
    // Non-contractile tendons and fascia carry loads too. Keep their
    // measured bone footprints exact, but exclude them from muscle bulk.
    for (const p of layer.parts) if (p.tissue!=='muscle' && p.space!=='wall') {
      free.fill(1,p.start,p.start+p.count)
      for (const {start,count} of p.anchors) for (let j=start;j<start+count;j++) {
        const k=p.start+data.muscleVertex[j]
        free[k]=0
        fixed[k]=1
      }
    }
    this.mobility=free.slice()
    this.elasticity=new TissueElasticity(layer,f,fixed)
    this.links=new TissueLinks(this.parts,layer.points)
    this.skin=new SkinLimit(n)
  }

  bind(model,shape,layer) {
    this.regions=tissueRegions(model,layer)
    this.rest=neutral(model,this.bones,layer)
    const {muscle,rig}=this.rest
    this.rig=model.rig
    const byId=new Map(this.parts.map(p=>[p.side+p.id,p]))
    const bindings=model.muscleLines.map(line=>({part:byId.get(line.side+line.id),line}))
    this.free.set(this.mobility)
    for (const p of this.parts) attachments(p,muscle,this,this.free)
    for (const {part,line} of bindings) {
      if (!part.material.span) taperEnds(part,muscle,line.reference.axis,this.free)
    }
    this.surface=null
    const t=shape.sex*.01
    this.targets=this.parts.map(p=>{
      const rest=measure(p,muscle,this.faces)
      const {ratio:ratios,section}=p.material.reference??{}
      if (ratios) return rest*(.25+.75*((1-t)*ratios[0]+t*ratios[1]))
      if (!section) return rest
      // The whole muscle is usually cropped. Use only the local area
      // shortfall at the femoral head, tapered over a 60 mm effective band.
      const y=rig.byName[section.bone+'_'+p.side].pos.y
      const scale=shape.height/((1-t)*162.4+t*174.9)
      for (let k=p.start;k<p.start+p.count;k++) {
        const s=(muscle[3*k+1]-y)/(.034*scale)
        this.profile[k]=Math.exp(-s*s)
      }
      const gap=(section.delta[0]*(1-t)+section.delta[1]*t)*1e-4
      return rest+Math.sign(rest)*Math.min(Math.abs(rest)*section.limit,6*gap*section.width*section.gain*scale**3)
    })
    calibrateVolumes(this.parts,this.targets)
    // Fit bulk once, before measuring fibres, edge strain and interface gaps.
    // The unmodified mapping remains available for attachment diagnostics.
    const fitted=muscle.slice()
    for (let pass=0;pass<5;pass++) {
      this.relax(this.parts,fitted,.44)
      for (const p of this.parts) this.volume(p,fitted,this.targets[p.slot],pass===0 && p.material.reference?.section)
    }
    this.unfold(this.parts,fitted)
    for (const p of this.parts) this.volume(p,fitted,this.targets[p.slot])
    this.fit=new RestShape(rig,this.regions,muscle,fitted)
    this.wall=new AbdominalWall(layer,rig,this.fixed)
    this.paths=musclePaths(bindings,rig,fitted,this.free)
    this.elasticity.bind(fitted,this.paths)
    this.strain=new StrainLimit(fitted,this)
    this.links.bind(fitted,rig)
    const rest=this.restSurface??=new Subdivision(model.data.count,model.data.quads)
    const skin=projectRest(model,this.rest.matrices)
    new SkinTension(model.data,rest.edges,model.base,rig).project(skin)
    rest.update(skin)
    this.skin.reference(rest.output,fitted,shape.height,this.regions,this.free)
  }

  unfold(parts,v) {
    for (const p of parts) {
      this.fold.fill(0,p.start,p.start+p.count)
      if (!this.self.mark(p,v,this.fold)) continue
      for (let i=0;i<3;i++) this.relax([p],v,.65,this.fold)
    }
  }

  relax(parts,v,gain,fold) {
    const {adjacent,start,free,delta}=this
    for (const p of parts) {
      const end=p.start+p.count
      for (let k=p.start;k<end;k++) {
        if (!free[k] || (fold && !fold[k])) continue
        const i=3*k
        let x=0,y=0,z=0
        for (let j=start[k];j<start[k+1];j++) {
          const a=3*adjacent[j]
          x+=v[a]-v[i];y+=v[a+1]-v[i+1];z+=v[a+2]-v[i+2]
        }
        // A grazing crossing can switch triangles at a joint. Bound its
        // effect in metres even on a very long, narrow triangle.
        let a=gain/(start[k+1]-start[k]||1)
        if (fold) a=fold[k]*Math.min(a,.00045/(Math.sqrt(x*x+y*y+z*z)||1))
        a*=free[k]
        delta[i]=a*x;delta[i+1]=a*y;delta[i+2]=a*z
      }
      for (let k=p.start;k<end;k++) if (free[k] && (!fold || fold[k])) {
        const i=3*k
        v[i]+=delta[i];v[i+1]+=delta[i+1];v[i+2]+=delta[i+2]
      }
    }
  }

  volume(p,v,target,local,plane,pressure) {
    const {faces,grad:g,delta:d,free,adjacent,start,profile}=this
    const error=target-measure(p,v,faces,g)
    if (Math.abs(error)<Math.abs(target)*1e-7) return
    let slope=0
    for (let k=p.start;k<p.start+p.count;k++) {
      if (!free[k]) continue
      const i=k*3
      let x=0,y=0,z=0
      for (let j=start[k];j<start[k+1];j++) {
        const a=adjacent[j]*3
        x+=g[a]; y+=g[a+1]; z+=g[a+2]
      }
      const w=1/(start[k+1]-start[k]||1)
      x=g[i]+w*x; y=g[i+1]+w*y; z=g[i+2]+w*z
      // Suppress ill-defined normals on collapsed triangles and thin ends.
      const norm=Math.sqrt(x*x+y*y+z*z+.000035**2)
      let s=free[k]*(local ? .08+.92*profile[k] : 1)/norm
      // Expand preferentially on the free side. Otherwise the next volume
      // projection immediately pushes a separated pair back together.
      if (pressure) {
        const opposed=-Math.sign(error)*(x*pressure[i]+y*pressure[i+1]+z*pressure[i+2])
        if (opposed>0) s*=1-.94*Math.min(1,opposed/(norm*.00015))
      }
      const j=4*k
      if (plane) {
        // A grazing volume correction can change sign with a tiny joint
        // rotation. Only block the fraction directed towards the skin.
        const outward=Math.sign(error)*(x*plane[j]+y*plane[j+1]+z*plane[j+2])
        if (outward>0) {
          const room=plane[j+3]-v[i]*plane[j]-v[i+1]*plane[j+1]-v[i+2]*plane[j+2]
          s*=1-Math.min(1,outward/(.2*norm))*Math.min(1,Math.max(0,1-room/.006))
        }
      }
      d[i]=s*x; d[i+1]=s*y; d[i+2]=s*z
      slope+=g[i]*d[i]+g[i+1]*d[i+1]+g[i+2]*d[i+2]
    }
    if (slope<1e-10) return
    const step=Math.max(-.004,Math.min(.004,error/slope))
    for (let k=p.start;k<p.start+p.count;k++) {
      if (!free[k]) continue
      const i=3*k
      v[i]+=d[i]*step; v[i+1]+=d[i+1]*step; v[i+2]+=d[i+2]*step
    }
  }

  separate(v,skeleton,pass) {
    const {pressure:d,free,start,adjacent}=this
    const parts=this.passes[pass].moving
    for (const p of parts) d.fill(0,3*p.start,3*(p.start+p.count))
    this.contact.project(v,free,d,skeleton,parts,pass===1)
    // At two competing exits the nearest face can switch sides. Soften
    // a large, isolated correction before distributing it. A coherent
    // patch retains its full motion. Use only this pose (no frame history).
    const scale=this.delta
    for (const p of parts) {
      // Ordinarily ease off damping on the last pass to close residual
      // gaps. On the rolling shoulder cap the nearest exit can still
      // flip sides, so keep damping isolated corrections to the end.
      const last=pass+2===p.material.steps
      const damping=p.material.damping*(last && p.material.rolling!=='cap' ? .5 : 1)
      for (let k=p.start;k<p.start+p.count;k++) {
        const i=k*3
        const depth=Math.sqrt(d[i]**2+d[i+1]**2+d[i+2]**2)
        if (!depth) {scale[k]=0;continue}
        let x=0,y=0,z=0
        for (let j=start[k];j<start[k+1];j++) {
          const a=3*adjacent[j]
          x+=d[a];y+=d[a+1];z+=d[a+2]
        }
        const f=1/(start[k+1]-start[k]||1)
        const deviation=Math.sqrt((x*f-d[i])**2+(y*f-d[i+1])**2+(z*f-d[i+2])**2)
        scale[k]=1-damping*Math.min(1,deviation/.0023)*Math.min(1,depth/.0023)
      }
      for (let k=p.start;k<p.start+p.count;k++) {
        const i=k*3
        d[i]*=scale[k];d[i+1]*=scale[k];d[i+2]*=scale[k]
      }
    }
    for (const p of parts) for (let k=p.start;k<p.start+p.count;k++) {
      if (!free[k]) continue
      const i=3*k
      let x=0,y=0,z=0
      for (let j=start[k];j<start[k+1];j++) {
        const a=3*adjacent[j]
        x+=d[a]; y+=d[a+1]; z+=d[a+2]
      }
      // Spread early corrections through the sheet. Late contact passes
      // resolve the remaining penetrations closer to the local normal.
      const refine=pass+3>=p.material.steps
      const w=(refine ? .13 : .45)/(start[k+1]-start[k]||1)
      const direct=refine ? 1.06 : .68
      // The compliant footprint resists stretching, but should still
      // slide out of the bone. The pinned endpoints are skipped above.
      const gain=Math.sqrt(free[k])
      v[i]+=gain*(direct*d[i]+w*x)
      v[i+1]+=gain*(direct*d[i+1]+w*y)
      v[i+2]+=gain*(direct*d[i+2]+w*z)
    }
  }

  couple(model,v,strength) {
    if (!this.surface) {
      const {muscle}=this.rest,rest=this.restSurface
      this.solve(muscle,rest.geom,null,false,this.rest)
      this.surface=new TissueSurface(model,rest,this.parts,muscle,this.fixed,this.regions)
      this.rest=null
    }
    model.applyTissue(this.surface,v,strength)
  }

  solve(v,geometry,units,draft=false,rest=null) {
    const rig=rest?.rig??this.rig
    const skeleton=rest?.skeleton??this.bones.mesh.geometry.attributes.position.array
    this.fit.apply(rig,v)
    // Balance the common sheet before snapshotting rectus motion so
    // the aponeuroses inherit this displacement exactly once.
    this.wall.apply(rig,v,units)
    for (const {driver,base} of this.sheaths) {
      base.set(v.subarray(driver.start*3,(driver.start+driver.count)*3))
    }
    for (const path of this.paths) {
      path.apply(rig,v,this.free,units ? unitFor(units,path.part) : null)
    }
    // Associate skin planes with the posed field first. At a fold, the
    // elastic displacement itself must not select a different skin layer.
    if (!draft) this.skin.bind(this.parts,v,geometry)
    this.elasticity.solve(v,this.free,units,draft)
    const n=draft?Math.min(5,this.passes.length):this.passes.length
    for (let pass=0;pass<n;pass++) {
      const {parts,elastic,unfold,resample}=this.passes[pass]
      if (!draft && pass>0 && pass%3===0) this.skin.sample(resample,v,geometry)
      if (!draft && pass<3) this.links.project(v,this.free,rig)
      if (!draft && elastic.length) this.strain.project(elastic,v,this,pass<4 ? .74 : .48)
      if (!draft && pass<4) this.relax(this.relaxed,v,.44)
      // Restore the deep/superficial order after the large displacements,
      // while volume and the skin still have a chance to respond.
      if (!draft && pass===3) this.contact.orderSheets(rig,v,this.delta,this.free)
      if (!draft && unfold.length) this.unfold(unfold,v)
      for (const p of parts) {
        this.volume(p,v,this.targets[p.slot],false,
          draft ? null : this.skin.plane,pass && !draft ? this.pressure : null)
      }
      if (pass+1<n && !draft) this.separate(v,skeleton,pass)
      if (!draft) this.skin.project(parts,v,this.free)
    }
    for (const {driver,base,layers} of this.sheaths) for (const {part,links} of layers) {
      for (let i=0;i<links.length;i+=3) {
        const a=links[i],b=links[i+1],w=links[i+2]
        const j=driver.start*3+b
        v[a]+=w*(v[j]-base[b])
        v[a+1]+=w*(v[j+1]-base[b+1])
        v[a+2]+=w*(v[j+2]-base[b+2])
      }
      // Redistribute the residual over the compliant part of the sheet.
      for (let pass=0;pass<3;pass++) {
        this.volume(part,v,this.targets[part.slot],false,draft?null:this.skin.plane,null)
      }
    }
  }
}
