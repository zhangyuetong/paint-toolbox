const plugins=[{id:'leaks',tool:leaks,retain:true},{id:'figure',tool:figure}]
const host=document.querySelector('main')
let active
function openTool(){
  const next=plugins.find(p=>'#'+p.id===location.hash)??plugins[0]
  if(active===next)return
  if(active&&!active.retain){
    active.dispose()
    active.panel=null
  }
  active=next
  host.dataset.active=next.id
  for(const item of plugins)item.button.setAttribute('aria-pressed',String(item===next))
  // Keep the line drawing, patch selection and scroll position in memory.
  const mounted=!!next.panel
  next.panel??=document.createElement('div')
  host.replaceChildren(next.panel)
  if(mounted)window.dispatchEvent(new Event('resize'))
  else next.dispose=next.tool.mount(next.panel)
}
for(const item of plugins){
  const button=item.button=document.createElement('button')
  button.textContent=item.tool.name
  button.onclick=()=>{if(active!==item)location.hash=item.id}
  document.querySelector('nav').append(button)
}
window.addEventListener('hashchange',openTool)
openTool()
