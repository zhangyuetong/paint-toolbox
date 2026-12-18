const leaks={name:'线稿查漏',mount(root){
  root.innerHTML=`
  <h1>线稿查漏</h1><p>找出填色时可能漏出去的地方。点击圆圈，选择要封住的开口。</p>
  <section><article>
  <div class="row bar"><small id="info"></small><select id="zoom" aria-label="缩放"><option value="0">适应窗口</option><option value="1">100%</option><option value="2">200%</option><option value="4">400%</option></select></div>
  <div class="stage"><canvas></canvas></div>
  <footer><span><em>● 待确认</em>　<b>● 已封口</b></span><span id="count" role="status"></span></footer>
  </article><aside>
  <input hidden type="file" accept="image/png,image/jpeg,image/webp" id="file">
  <button class="primary" id="load">＋ 打开线稿</button>
  <p>支持 PNG、JPG、WebP，可直接拖入。适合白底或透明底深色线稿。</p><hr>
  <label class="row">开口尺度 <b id="scale"></b></label>
  <input type="range" min="2" max="60" step="2" value="18" id="gap" aria-label="开口尺度">
  <label class="row">灰度阈值 <b id="level"></b></label>
  <input type="range" min="1" max="255" value="180" id="threshold" aria-label="灰度阈值">
  <small>调高阈值可识别浅线。调整参数后会重新检测并清空选择。</small>
  <button id="all">全部封口</button><button id="clear">撤销全部</button>
  <hr><h2>导出 PNG</h2>
  <button class="primary" id="merged">保存修补后线稿</button>
  <button id="patch">只保存透明补丁</button>
  <p>补线为 1 像素黑线。标记不会写入图片。</p>
  </aside></section>`
  const $=s=>root.querySelector(s), stage=$('.stage'), view=$('canvas')
  const original=document.createElement('canvas'), pen=original.getContext('2d',{willReadFrequently:true})
  const ctx=view.getContext('2d')
  let w,h,sites=[],factor,request=0
  function render(){
    factor=Number($('#zoom').value)||Math.min((stage.clientWidth-42)/w,(stage.clientHeight-42)/h)
    factor=Math.max(.01,factor)
    view.style.width=w*factor+'px'
    view.style.height=h*factor+'px'
    ctx.clearRect(0,0,w,h)
    ctx.drawImage(original,0,0)
    for(const s of sites){
      ctx.strokeStyle=s.on?'#00866e':'#ed5036'
      ctx.fillStyle=ctx.strokeStyle+'20'
      ctx.lineWidth=2/factor
      ctx.beginPath()
      ctx.arc(s.x,s.y,s.r=s.size*.65+10/factor,0,7)
      ctx.fill();ctx.stroke()
    }
    repair(ctx)
    const total=sites.filter(s=>s.on).length
    $('#count').textContent=sites.length?sites.length+' 处候选 · 已封口 '+total:'当前参数下未发现开口'
    for(const id of ['#merged','#patch','#clear'])$(id).disabled=!total
    $('#all').disabled=total===sites.length
  }
  function repair(c){
    c.fillStyle='black'
    for(const s of sites)if(s.on)for(const i of s.pixels)c.fillRect(i%w,Math.floor(i/w),1,1)
  }
  function scan(){
    const data=pen.getImageData(0,0,w,h).data, ink=new Uint8Array(w*h)
    const threshold=+$('#threshold').value
    for(let i=0,j=0;i<ink.length;i++,j+=4){
      const gray=.299*data[j]+.587*data[j+1]+.114*data[j+2]
      ink[i]=255-(255-gray)*data[j+3]/255<threshold
    }
    sites=detect(ink,w,h,+$('#gap').value)
    render()
  }
  function init(width,height,name){
    view.width=original.width=w=width
    view.height=original.height=h=height
    $('#info').textContent=name+' · '+w+' × '+h
    $('#zoom').value='0'
  }
  async function load(file){
    if(!file)return
    const key=++request
    try{
      const img=await createImageBitmap(file)
      if(key!==request){img.close();return}
      if(img.width*img.height>12000000||Math.max(img.width,img.height)>8192){
        img.close();return alert('请使用 1200 万像素以内、单边不超过 8192 像素的图片。')
      }
      init(img.width,img.height,file.name)
      pen.drawImage(img,0,0);img.close()
      scan()
    }catch{alert('读取或分析失败，请尝试较小的 PNG 图片。')}
  }
  $('#load').onclick=()=>$('#file').click()
  $('#file').onchange=e=>{load(e.target.files[0]);e.target.value=''}
  stage.ondragover=e=>e.preventDefault()
  stage.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])}
  $('#zoom').onchange=render
  for(const [slider,out] of [['#gap','#scale'],['#threshold','#level']]){
    $(slider).oninput=()=>$(out).textContent=$(slider).value+(slider==='#gap'?' px':'')
    $(slider).oninput()
    $(slider).onchange=scan
  }
  view.onclick=e=>{
    const box=view.getBoundingClientRect()
    let best,near=Infinity
    for(const s of sites){
      const d=Math.hypot((e.clientX-box.left)*w/box.width-s.x,(e.clientY-box.top)*h/box.height-s.y)
      if(d<=s.r&&d<near){best=s;near=d}
    }
    if(best){best.on=!best.on;render()}
  }
  for(const on of [true,false])$(on?'#all':'#clear').onclick=()=>{
    sites.forEach(s=>s.on=on);render()
  }
  for(const mode of ['merged','patch'])$('#'+mode).onclick=()=>{
    const out=document.createElement('canvas')
    out.width=w;out.height=h
    const c=out.getContext('2d')
    if(mode==='merged')c.drawImage(original,0,0)
    repair(c)
    out.toBlob(blob=>{
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob);a.download=mode+'.png';a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),30000)
    })
  }
  init(900,600,'示例 · 小猫')
  pen.lineWidth=6;pen.lineCap='round';pen.strokeStyle='#222d30'
  pen.stroke(new Path2D('M 250 280 L 259 105 Q 260 85 277 96 L 390 174 Q 450 162 510 174 L 623 96 Q 640 85 641 105 L 650 280 Q 691 330 680 387 M 675 405 C 630 565 270 565 225 405 M 220 387 Q 209 330 250 280 M 328 322 Q 350 286 372 322 M 528 322 Q 550 286 572 322 M 410 374 Q 429 399 450 368 Q 471 399 490 374 M 450 368 L 440 357 L 460 357 Z M 297 380 L 152 358 M 294 404 L 151 432 M 603 380 L 748 358 M 606 404 L 749 432'))
  scan()
  window.addEventListener('resize',render)
  return ()=>{request++;window.removeEventListener('resize',render)}
}}
