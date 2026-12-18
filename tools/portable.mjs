// Package the exact same two tools into a single offline document. Reuse the
// normal entry page so the two editions cannot diverge in script order.
import {compile} from './bundle.mjs'
import {mkdir, readFile, writeFile} from 'node:fs/promises'

const text=path=>readFile(path,'utf8')
const script=js=>'<script>'+js.replaceAll(/<\/script/gi,'<\\/script')+'\n</script>'
let html=await text('index.html')
const sheet=await readFile('assets/figure/poses.webp','base64')
for (const [tag,path] of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)) {
  const css=(await text(path)).replace('../assets/figure/poses.webp','data:image/webp;base64,'+sheet)
  html=html.replace(tag,()=>'<style>\n'+css+'</style>')
}
for (const [tag,path] of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
  const source=await text(path)
  html=html.replace(tag,()=>script(source))
}
const body=await text('assets/figure/body.js')
const start=script("if (!location.hash) history.replaceState(null,'','#figure')")
if (/<(?:link rel="stylesheet"|script src=)/.test(html)) throw Error('External resources remain')
await mkdir('dist',{recursive:true})
async function save(name,assets) {
  const doc=html.replace('<main></main>',()=>'<main></main>\n'+start+'\n'+assets.map(script).join('\n'))
  const path='dist/'+name+'.html'
  await writeFile(path,doc)
  console.log(path,Buffer.byteLength(doc),'bytes')
}
if (!process.argv.includes('--surface-only')) {
  const [anatomy,studio]=await Promise.all(['anatomy','studio'].map(name=>text('assets/figure/'+name+'.js')))
  await save('人体参考',[body,anatomy,studio])
}
await save('人体参考-仅体表',[body,await compile(true)])
