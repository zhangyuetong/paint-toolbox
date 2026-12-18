const plugins=[leaks]
const host=document.querySelector('main')
let dispose
function openTool(tool){
  dispose?.()
  host.replaceChildren()
  dispose=tool.mount(host)
}
for(const tool of plugins){
  const button=document.createElement('button')
  button.textContent=tool.name
  button.onclick=()=>{if(host.dataset.active!==tool.name){openTool(tool);host.dataset.active=tool.name}}
  document.querySelector('nav').append(button)
}
document.querySelector('nav button').click()
