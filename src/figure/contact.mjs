import {Box3, Triangle, Vector3} from 'three'
import {joints, sides} from './joints.mjs'

// Sample the posed surface, including curled fingers. The other arm and the
// same arm are both excluded so a fist or clasped hands can stay intact.
export class HandContacts {
  constructor(data) {
    this.samples={l:[],r:[]}
    this.faces=[]
    const names=data.indices.filter((_,i)=>i%4===0)
    const body=new Uint8Array(data.count)
    for (const [i,j] of names.entries()) {
      const id=data.bones[j][0]
      if (id.startsWith('hand_') || joints[id].region.endsWith('手指')) {
        this.samples[id.at(-1)].push(i)
      } else if (!/arm_|^clavicle_/.test(id)) body[i]=1
    }
    const q=data.quads
    for (let i=0;i<q.length;i+=4) {
      const a=q[i], b=q[i+1], c=q[i+2], d=q[i+3]
      if (body[a] && body[b] && body[c] && body[d]) this.faces.push(a,b,c,a,c,d)
    }
  }

  measure(positions,side) {
    const box=new Box3(), points=[], v=new Vector3()
    const indices=this.samples[side]
    for (let i=0; i<indices.length; i+=5) {
      const p=new Vector3().fromArray(positions,3*indices[i])
      box.expandByPoint(p)
      points.push(p)
    }
    const correction=new Vector3()
    let depth=0
    if (box.min.y<-.001) {
      depth=-box.min.y
      correction.y=depth
    }
    // Cull distant triangles. For each sample use the normal of the
    // closest oriented triangle, ignoring grazing hits on open borders.
    const tris=[], f=this.faces
    box.expandByScalar(.125)
    for (let i=0;i<f.length;i+=3) {
      if (!box.containsPoint(v.fromArray(positions,3*f[i]))) continue
      const tri=new Triangle(v.clone(),new Vector3().fromArray(positions,3*f[i+1]),
        new Vector3().fromArray(positions,3*f[i+2]))
      tris.push({tri,normal:tri.getNormal(new Vector3())})
    }
    const offset=new Vector3()
    let weight=0
    for (const p of points) {
      let closest=.11**2, n, penetration=0
      for (const {tri,normal} of tris) {
        tri.closestPointToPoint(p,v)
        const d=v.distanceToSquared(p)
        if (d<closest) {
          closest=d
          penetration=v.sub(p).dot(normal)
          n=normal
        }
      }
      if (penetration<.001 || penetration*penetration<.4*closest) continue
      depth=Math.max(depth,penetration)
      weight+=penetration
      offset.addScaledVector(n,penetration)
    }
    if (weight) correction.addScaledVector(offset,depth/weight)
    return {depth,correction}
  }

  // Take a bounded IK step and re-test the deformed hand. Never move a
  // pinned wrist, and revert a step that fails to reduce penetration.
  resolve(model,state) {
    const trial={...state,pose:structuredClone(state.pose)}
    let moved=false, remaining=0
    for (const side of sides) {
      const id='hand_'+side
      let hit=this.measure(model.posed,side)
      if (!state.pose.pins[id]) {
        for (let i=0;i<6 && hit.depth>.0015;i++) {
          const rig=model.rig, hand=rig.byName[id]
          const step=hit.correction.clone().multiplyScalar(1.15).clampLength(0,.06)
          const goal=hand.pos.clone().add(step)
          const frame=hand.frame.clone()
          rig.reach(trial.pose,id,goal,trial.settings)
          rig.orientEnd(trial.pose,id,frame,trial.settings.limits)
          model.update(trial)
          const test=this.measure(model.posed,side)
          if (test.depth>=hit.depth-.0001 || model.pinError>.008) {
            trial.pose=structuredClone(state.pose)
            model.update(state)
            break
          }
          hit=test
          state.pose=structuredClone(trial.pose)
          moved=true
        }
      }
      remaining=Math.max(remaining,hit.depth)
    }
    return {moved,remaining}
  }
}
