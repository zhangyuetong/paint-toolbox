// Capture the editor's own rendered studies for a zero-cost pose picker.
// No network, stock thumbnails or browser download is needed.
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {mkdir,writeFile} from 'node:fs/promises'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
await mkdir('.cache',{recursive:true})
await build({
  define:{'import.meta.surfaceOnly':'true'},
  stdin:{resolveDir:process.cwd(),contents:`
    import {FigureModel} from './src/figure/model.mjs'
    import {unpack} from './src/figure/pack.mjs'
    import {StudioRenderer} from './src/figure/renderer.mjs'
    import {studies,plantFeet} from './src/figure/poses.mjs'
    import {newState} from './src/figure/state.mjs'

    export async function render() {
      const state=newState(), model=new FigureModel(await unpack(globalThis.paintFigure_body))
      const canvas=document.createElement('canvas'), sheet=document.createElement('canvas')
      const stage=new StudioRenderer(canvas,model)
      const w=192,h=210,cols=6
      stage.resize(w,h)
      sheet.width=w*cols
      sheet.height=h*Math.ceil(studies.length/cols)
      const pen=sheet.getContext('2d')
      Object.assign(state.look,{color:'#bbc2bf',warmth:5,azimuth:-56,key:315,fill:78,ao:82})
      for (const [i,study] of studies.entries()) {
        state.pose=study.make()
        model.update(state)
        if (study.plant) plantFeet(model,state)
        ;[state.camera.azimuth,state.camera.elevation]=study.view
        stage.cameras.fit(state.camera,model.posed,1.08)
        stage.draw(state,{transparent:true})
        pen.drawImage(canvas,(i%cols)*w,Math.floor(i/cols)*h)
      }
      stage.dispose()
      model.dispose()
      return sheet.toDataURL('image/webp',.96)
    }
  `},
  bundle:true, outfile:'.cache/thumbnails.js', globalName:'Thumbnails'
})
const file=resolve('.cache/thumbnails.html')
await writeFile(file,'<!doctype html><meta charset="utf-8"><body><script src="../assets/figure/body.js"></script><script src="thumbnails.js"></script>')
const browser=await chromium.launch({
  channel:process.env.BROWSER_CHANNEL||'chrome',headless:true,args:['--enable-unsafe-swiftshader']
})
try {
  const page=await browser.newPage()
  await page.goto(pathToFileURL(file).href)
  const url=await page.evaluate(()=>Thumbnails.render())
  if (!url.startsWith('data:image/webp')) throw Error('WebP export unavailable')
  await writeFile('assets/figure/poses.webp',Buffer.from(url.split(',')[1],'base64'))
} finally {
  await browser.close()
}
