// Compare actual displayed skin with and without coupling at the same
// pose, heights and activation. The inspector itself always measures flex 0.
import assert from 'node:assert/strict'
import '../assets/figure/body.js'
import '../assets/figure/anatomy.js'
import {unpack} from '../src/figure/pack.mjs'
import {Atlas} from '../src/figure/atlas.mjs'
import {FigureModel} from '../src/figure/model.mjs'
import {Measurements,tape} from '../src/figure/measure.mjs'
import {massRange,statureShape} from '../src/figure/stature.mjs'
import {fits} from '../src/figure/stature-fit.mjs'

const data=await unpack(globalThis.paintFigure_body)
const reference=new Measurements(data),model=new FigureModel(data)
const atlas=new Atlas(await unpack(globalThis.paintFigure_anatomy))
const midpoints=xs=>xs.slice(1).map((x,i)=>(x+xs[i])/2)
const worst=[0,0,0,0]
let count=0
for (const [group,rows] of fits.entries()) for (const sample of [xs=>xs,midpoints]) {
  for (const height of sample(rows.map(r=>r.height))) for (const kg of sample(massRange(group,height))) {
    const shape=statureShape(group,height,kg)
    reference.measure(shape,({pose,trunk,navel,seat})=>{
      const state={shape,pose,look:{layer:'body'},
        settings:{ground:false,shoulders:true,limits:true,flex:85,coupling:true}}
      const read=()=>[navel,seat].flatMap(y=>{
        const ring=tape(model.geometry,y,trunk)
        return [ring.length,ring.depth]
      })
      model.update(state)
      const before=read()
      atlas.update(model,state)
      assert(model.coupled)
      read().forEach((value,i)=>{worst[i]=Math.max(worst[i],1000*Math.abs(value-before[i]))})
      count++
    })
  }
}
console.log(count,'standing bodies, max coupling changes in mm (waist tape/depth, hip tape/depth)',worst)
assert.equal(count,26)
assert(worst.every(x=>x<1))
atlas.dispose()
model.dispose()
reference.dispose()
