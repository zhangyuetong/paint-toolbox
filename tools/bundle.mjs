import {build} from 'esbuild'
import {mkdir, readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const dir='assets/figure'
await mkdir(dir,{recursive:true})
const license = await readFile('node_modules/three/LICENSE','utf8')
await writeFile(dir+'/THREE-LICENSE.txt',license)
export async function compile(surfaceOnly=false) {
  const result=await build({
    entryPoints:['src/figure/studio.mjs'], bundle:true, target:'es2022',
    write:false, minify:true, charset:'utf8', format:'iife', globalName:'PaintStudio',
    // Resolve the feature flag at each use so the portable body-only
    // edition never ships the atlas binding, credits or UI branches.
    define:{__THREE_MIT__:JSON.stringify(license),'import.meta.surfaceOnly':String(surfaceOnly)},
    banner:{js:'/*! Includes Three.js, MIT. Generated with npm run build. */'}
  })
  return result.outputFiles[0].text
}
await writeFile(dir+'/studio.js',await compile())
