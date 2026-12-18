// Lazy classic-script entry so the original tool stays light and file:// works.
const figure = (() => {
  let library
  function load() {
    if (window.PaintStudio) return Promise.resolve(window.PaintStudio)
    if (!library) {
      library = new Promise((resolve,reject) => {
        const script = document.createElement('script')
        script.src='assets/figure/studio.js'
        script.onload=()=>resolve(window.PaintStudio)
        script.onerror=()=>{
          library=undefined
          reject(Error('无法读取本地人体工具，请检查 assets/figure 目录是否完整。'))
        }
        document.head.append(script)
      })
    }
    return library
  }
  function mount(root) {
    let canceled=false, studio
    root.className='figure-host'
    root.innerHTML='<div class="fig-loading" role="status">正在载入本地人体模型…</div>'
    load().then(async module=>{
      const data=await module.loadBody()
      if (!canceled) studio=module.start(root,data)
    }).catch(error=>{
      if (canceled) return
      console.error(error)
      root.innerHTML='<div class="fig-loading"><h2>无法启动人体参考</h2><p></p><button>重新载入</button></div>'
      root.querySelector('p').textContent=error.message
      root.querySelector('button').onclick=()=>location.reload()
    })
    return ()=>{canceled=true;studio?.dispose()}
  }
  return {name:'人体参考',mount}
})()
