const {spawn}=require('child_process')
const chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--remote-debugging-pipe','--user-data-dir='+process.env.TEMP+'/paint'+Date.now()],{stdio:['ignore','ignore','ignore','pipe','pipe']})
let id=0,buf='',sessionId
const pending={}
chrome.stdio[4].on('data',chunk=>{
  buf+=chunk
  while(buf.includes('\0')){
    const k=buf.indexOf('\0'),msg=JSON.parse(buf.slice(0,k))
    buf=buf.slice(k+1)
    pending[msg.id]?.(msg.result)
  }
})
function send(method,params={}){
  return new Promise(resolve=>{
    pending[++id]=resolve
    chrome.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0')
  })
}
async function run(){
  const {targetId}=await send('Target.createTarget',{url:require('url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href})
  sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
  await new Promise(resolve=>setTimeout(resolve,800))
  const res=await send('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
    const results=[]
    const canvas=document.querySelector('canvas')
    for(const option of method.options){
      method.value=option.value;method.onchange()
      if(!reset.hidden){
        const box=canvas.getBoundingClientRect()
        for(const f of [.1,.5])canvas.onclick({clientX:box.left+box.width*f,clientY:box.top+box.height*f})
      }
      for(let k=0;k<100&&count.textContent.includes('检测中');k++)await new Promise(r=>setTimeout(r,50))
      results.push([option.value,count.textContent])
    }
    return results
  })()`})
  console.log(JSON.stringify(res))
  if(res.exceptionDetails||res.result?.value?.length!==10)throw Error('Browser check failed')
}
run().finally(()=>chrome.kill())
