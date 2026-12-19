import {action as btn, choices, optionList} from './layout.mjs'
import {icon} from './icons.mjs'
import {clamp, chains, handPoses, isHand, joints, rangeFor} from './joints.mjs'
import {bilateral, blendWeights, bodyPresets, sculptGroups, shapeRanges, surveyPresets} from './shape.mjs'
import {crossChecks,profiles,survey,surveyURL} from './measure.mjs'
import {massRange,statureRanges} from './stature.mjs'
import {finishes, lighting} from './renderer.mjs'
import {cameraRanges, lightRanges} from './state.mjs'
import {perspective} from './camera.mjs'
import {sourceInfo,sections} from './atlas-guide.mjs'

function fold(label,key,contents,open=false) {
  return `<details data-fold="${key}" ${open?'open':''}><summary>${label}${icon('chevron',14)}</summary>
    <div class="fig-fold">${contents}</div></details>`
}
function slider(label,key,range,unit='',step=1) {
  const [lo,hi]=range
  const attributes=`min="${lo}" max="${hi}" step="${step}" data-key="${key}"`
  return `<div class="fig-slider">
    <div><label for="f-${key}">${label}</label>
      <label class="fig-number"><input type="number" aria-label="${label}数值" ${attributes}>${unit}</label>
    </div><input id="f-${key}" type="range" aria-label="${label}" ${attributes} title="双击还原"></div>`
}
function toggle(label,key) {
  return `<label class="fig-setting">${label}<input type="checkbox" role="switch" data-key="${key}" aria-label="${label}"></label>`
}
function palette(name,key,colors) {
  return `<div class="fig-swatches"><span>${name}</span>${colors.map(c=>
    `<button class="fig-swatch" style="--swatch:${c}" title="${name} ${c}" aria-label="${name} ${c}" data-do="${key}" data-arg="${c}"></button>`
  ).join('')}<input type="color" data-key="look.${key}" aria-label="自定义${name}"></div>`
}

function provenance(editor,part) {
  const {version,url,side,note,group,active}=sourceInfo(editor.stage.atlas,part)
  const {layer,section,solo}=editor.state.look
  const hidden=layer==='bone'||solo?[]:sections[section].hide
  const ids=group.length<=3?group.map(p=>p.id).join(' · '):group.length+' 个原件'
  function siteName({target,landmark}) {
    const {title,level,label}=target
    if (level) return title.slice(0,-label.length)+'第'+level+label
    return landmark?title+'（'+landmark+'）':title
  }
  const targets=(caption,sites)=>sites.length?`<div>${caption}　${sites.map(siteName).join('、')}</div>`:''
  const originals=group.map(p=>`<div><code>${p.id}${p.id===p.concept?'':' · '+p.concept}</code>
    <br><span lang="en">${p.name}</span>
    ${targets('起点',p.origin)}${targets('止点',p.insertion)}</div>`).join('')
  const annotated=group.some(p=>p.origin.length||p.insertion.length)
  return fold(part.title+' · 图谱依据','source',`<div class="fig-source">
    <div><a href="${url}" target="_blank" rel="noopener">BodyParts3D ${version}</a>　${side}</div>
    <details data-fold="originals"><summary title="展开查看图谱原件与已记录的起止关系"><code>${ids}</code>${icon('chevron',12)}</summary>
      <div class="fig-source-list">${originals}</div>
      ${annotated?'<p>起止关系由本项目另行标注，仅列部分关联结构，可能经过肌腱。具体附着范围按几何估算。</p>':''}</details>
    <p>${note}</p>
    ${active.length?`<details data-fold="mechanics"><summary>肌肉力学估算${icon('chevron',12)}</summary>
      ${active.length<group.length?`<p>共 ${group.length} 个分件，以下 ${active.length} 个参与主动收缩。</p>`:''}
      <div class="fig-source-list" data-units></div>
      <p>路径长比以当前体型的中性位为 1，纤维长比以模型设定的最适长度为 1。响应表示同一姿势下发力带来的额外缩短程度。张力以各束最大等长主动力为 1，无法换算成个人肌力。</p>
    </details>`:''}
    ${hidden.length?'暂时隐藏双侧'+hidden.join('、')+'。':''}
  </div>`,true)
}

export function poseControls(editor) {
  const id = editor.selected, {pose,settings}=editor.state
  const {axes}=joints[id]
  const part=editor.stage.atlas?.selection
  const shared={pecs:'胸大肌',abs:'腹壁',back:'背阔肌',glutes:'臀部提拉'}[part?.size]
  const muscle=part?.size ? slider(shared?shared+' · 双侧造型':part.title+' · 体积',
    'shape.'+part.size,shapeRanges[part.size]) : ''
  const groups={}
  for (const [key,{title,region}] of Object.entries(joints)) {
    ;(groups[region]??={})[key]=title
  }
  const options=Object.entries(groups).map(([label,items])=>
    `<optgroup label="${label}">${optionList(items)}</optgroup>`).join('')
  const pinned=Object.keys(pose.pins)
  const end = Object.keys(chains).find(k=>[k,chains[k].mid,chains[k].top].includes(id))
  const lock = end && pose.pins[end]
  const angles=axes.map(({label},i)=>slider(label,'pose.angles.'+id+'.'+i,rangeFor(id,i,settings.limits),'°')).join('')
  const position=id==='pelvis'?`<div class="fig-spacer"></div>${['水平位置','离地高度','前后位置'].map((l,i)=>
    slider(l,'root.'+i,[-300,300],'cm',.5)).join('')}`:''
  const target=lock ? fold(joints[end].title+'固定点','target',
    ['水平位置','离地高度','前后位置'].map((l,i)=>
      slider(l,'pin.'+end+'.'+i,[-350,350],'cm',.1)).join('')+
    '<p>以地面中心为原点。移动固定点时保持末端朝向，受关节限位约束。</p>') : ''
  return `${!import.meta.surfaceOnly && part?provenance(editor,part):''}<div class="fig-block">
    <div class="fig-group-label">当前关节
      <div>${end ? btn('pin','固定或解锁'+joints[end].title,'pin','',end) : ''}${btn('focus','聚焦当前关节','focus')}${btn('resetJoint','关节归零','reset')}</div>
    </div>
    <select aria-label="当前关节" data-joints>${options}</select>
    ${lock?`<button data-do="pin" data-arg="${end}" class="fig-release">${icon('pin',14)}已固定${joints[end].title} · 点击解锁</button>`:''}
    ${angles}${position}${muscle}
    ${toggle('左右联动','settings.mirror')}
  </div>
  ${target}
  ${fold('固定手脚','pins',`
    <div class="fig-pin-list">${Object.keys(chains).sort().map(k=>btn('pin',joints[k].title,'pin',joints[k].title,k)).join('')}</div>
    <div class="fig-inline-actions">
      ${btn('feet','固定双脚','','固定双脚')}
      ${btn('unlock','解除所有固定','','全部解除')}
    </div>
    <p>固定后拖骨盆，肘膝会自动弯曲。按住 Shift 拖手脚可调远近，横拖肘膝可调弯曲方向。选中相应关节可输入固定点坐标。</p>`,pinned.length>0)}
  ${fold('手势','hands',`
    <div class="fig-segments">${choices('handSide',{l:'左手',r:'右手',both:'双手'})}</div>
    <div class="fig-hand-options">${Object.keys(handPoses).map(n=>btn('hand',n,'',n,n)).join('')}</div>
    <p>从关节列表选择每节手指，或聚焦手腕后直接拖动指节。</p>
    <div class="fig-inline-actions">${btn('contacts','检查手部穿插并向外移动未固定的手腕','','检查并推开穿插的手')}</div>
    <p>检查双手与头、躯干、下肢和地面的重叠。保持已固定的手腕。</p>`, isHand(id))}
  ${fold('动作辅助','physics',`
    ${toggle('关节限位','settings.limits')}
    ${toggle('肩带联动','settings.shoulders')}
    ${toggle('自动贴地','settings.ground')}
    ${toggle('重心与支撑区','settings.balance')}
    <div class="fig-inline-actions">
      ${btn('balance','重心移向模特左脚','','偏左脚',.85)}
      ${btn('balance','重心移到支撑区域中心','','平衡站姿',.5)}
      ${btn('balance','重心移向模特右脚','','偏右脚',.15)}
    </div>
    <p>调整骨盆使重心落在支撑区上方。站稳时，箭头越长表示该脚承重越多。单脚着地可选「平衡站姿」。</p>
    ${slider('肌肉响应','settings.flex',[0,100],'%')}
    ${import.meta.surfaceOnly?'':toggle('肌肉驱动体表','settings.coupling')+
      '<p>载入本地解剖图层。肩部、髋部和四肢的肌腹会随动作推移体表，松手后更新。响应调到 0 可查看原始体表。</p>'}
    <p>肩带联动按抬臂实测趋势带动肩胛骨和锁骨。肌腹随屈伸、重力力矩和脚底承重变化。固定的手脚优先接近目标点。</p>`,true)}`
}

function sampleTable() {
  const table=(items,caption)=>`<table class="fig-survey" aria-label="${caption}，模型估测值与样本各项中位数，单位厘米">
    <thead><tr><th>厘米</th><th>当前</th><th>女组</th><th>男组</th></tr></thead>
    <tbody>${Object.entries(items).map(([key,[id,label,a,b]])=>
      `<tr><th scope="row" title="ANSUR II · 第 ${id} 项">${label}</th><td data-measure="${key}">…</td><td>${a.toFixed(1)}</td><td>${b.toFixed(1)}</td></tr>`).join('')}</tbody>
  </table>`
  return fold('实测尺寸参照','survey',`
    ${table(survey,'拟合尺寸')}
    <p>当前列按标准姿势估测，围度用截面近似。<a href="${surveyURL}" target="_blank" rel="noopener noreferrer">ANSUR II</a> 美国陆军样本（含国民警卫队和预备役），女组 1,986 人，男组 4,082 人。</p>
    <p>参照体型按上面九项及下方四项腰臀尺寸拟合。套用将替换体型，可撤销。</p>
    <div class="fig-inline-actions">${Object.keys(surveyPresets).map(n=>btn('body','套用'+n,'','套用'+n,n)).join('')}</div>
    <details data-fold="checkDims"><summary>腰臀截面和其他尺寸${icon('chevron',14)}</summary>
      ${table(profiles,'腰臀拟合尺寸')}
      <p>腰厚、臀厚按水平截面最大前后径估计。臀围和臀厚取右臀最突处附近。与真人测径器读数会有差异。</p>
      <p>下列四项仅供对照，未参与拟合。</p>
      ${table(crossChecks,'未参与拟合的尺寸')}
      <p>胸厚按胸点高度的最大前后径估计。</p>
    </details>`)
}

export function shapeControls(editor) {
  const global = (label,key,unit='')=>slider(label,'shape.'+key,shapeRanges[key],unit,key==='height'?.1:1)
  const groupControls=sculptGroups.map(([title,items],index)=>{
    const paired=items.some(([, , ,mode])=>bilateral(mode))
    const head=paired?`<div class="fig-segments">${choices('side',{both:'双侧',l:'左侧',r:'右侧'})}</div>`:''
    const rows=items.map(([k,label, ,mode])=>{
      const side=bilateral(mode) ? (editor.sculptSide==='r'?'r':'l') : ''
      return global(label,k+side)
    }).join('')
    return fold(title,'sculpt'+index,head+rows)
  }).join('')
  return `<div class="fig-block">
    <div class="fig-group-label">体型预设${btn('resetShape','恢复默认体型','reset')}</div>
    <div class="fig-body-presets">${Object.keys(bodyPresets).map(n=>btn('body',n,'',n,n)).join('')}</div>
    ${global('身高','height','cm')}
    <div class="fig-slider"><div>
      <label for="f-kg">体重（选填）</label>
      <label class="fig-number"><input id="f-kg" data-mass type="number" step="0.1" min="0" placeholder="—" value="${editor.estimateKg??''}">kg</label>
    </div></div>
    <div class="fig-inline-actions">${statureRanges.map(([lo,hi],i)=>{
      const group=i?'男组':'女组'
      return btn('stature',group+'估算体型（'+lo+'–'+hi+' cm）','',group+'估算体型',i)
    }).join('')}</div>
    <p data-mass-range></p>
    <p>按 ANSUR II 样本估算，替换体型并保留姿势，可撤销。体重留空时只看身高。</p>
    ${global('体型倾向','sex')}
    <div class="fig-poles"><span>女性</span><span>男性</span></div>
    ${global('成熟度','maturity')}
    <div class="fig-poles"><span>青年</span><span>老年</span></div>
    ${global('总体肌肉','muscle')}
    ${global('总体脂肪','fat')}
    <p>肌肉和脂肪控制造型强度，数值不代表体脂率或肌肉比例。身高按展开的基础模型计算。</p>
  </div>
  ${sampleTable()}
  ${fold('外形参考混合','ancestry',`
    <div class="fig-mix"></div>
    ${global('非洲参考','african')}${global('东亚参考','asian')}${global('欧洲参考','european')}
    <p>三组 MakeHuman 雕刻形态按相对权重混合。仅用于造型，不代表真实人群的分类或比例。颜色在画面页独立调整。</p>`)}
  ${groupControls}`
}

export function lookControls() {
  const light=(label,key,unit='')=>slider(label,'look.'+key,lightRanges[key],unit)
  const camera=(label,key,unit='°')=>slider(label,'camera.'+key,cameraRanges[key],unit)
  return `<div class="fig-block">
    <div class="fig-group-label">材质与背景${btn('resetLook','还原画面设置','reset')}</div>
    <select data-key="look.finish" aria-label="表现方式">${optionList(finishes)}</select>
    ${palette('塑像','color',['#ecebe5','#e5d3ba','#c29c77','#855741','#513830','#778b91'])}
    ${palette('背景','background',['#ffffff','#ebe7dc','#c4cecf','#979ea9','#555e63','#272e33'])}
    ${light('轮廓线','outline','%')}
  </div>
  ${fold('光源','lights',`
    <div class="fig-light-options">${Object.keys(lighting).map(n=>btn('light',n,'',n,n)).join('')}</div>
    <div class="fig-light-vector">
      <canvas aria-label="拖动改变光源方向" class="fig-sphere" width="176" height="176" title="拖动球体改变主光方向"></canvas>
      <div>${light('方位','azimuth','°')}${light('仰角','elevation','°')}</div>
    </div>
    ${light('主光','key','%')}${light('环境补光','fill','%')}${light('轮廓光','rim','%')}
    ${light('冷暖','warmth')}${light('阴影柔度','softness')}${light('环境遮蔽','ao','%')}
    ${toggle('灯光跟随视角','look.follow')}${toggle('地面投影','look.shadow')}`,true)}
  ${fold('相机与构图','camera',`
    ${toggle('正交投影','camera.ortho')}
    ${camera('等效焦距','focal','mm')}${camera('环绕','azimuth')}${camera('俯仰','elevation')}${camera('画面旋转','roll')}
    ${toggle('地面网格','look.grid')}${toggle('八等分辅助线','settings.ruler')}
    <div class="fig-inline-actions">${btn('fit','全身入画','frame','全身入画')}${btn('resetCamera','重置镜头','reset','重置镜头')}</div>`)}
  ${!import.meta.surfaceOnly?fold('解剖图层','layers',`
    ${toggle('高亮选中部位','look.highlight')}
    ${light('叠透 · 体表','shell','%')}${light('叠透 · 肌肉','muscleOpacity','%')}
    <p>选择肌肉或骨骼图层，点击组织查看名称。叠透可比较关节和体表的位置。</p>`):''}`
}

export function displayValue(state,key) {
  if (key==='perspective') return perspective(state.camera)
  const keys=key.split('.')
  if (keys[0]==='root') return state.pose.root[keys[1]]*100
  if (keys[0]==='pin') return state.pose.pins[keys[1]].point[keys[2]]*100
  return keys.reduce((obj,k)=>obj[k],state)
}

export function refreshInputs(root,state) {
  const hint=root.querySelector('[data-mass-range]')
  if (hint) hint.textContent=statureRanges.map((range,i)=>{
    const kg=massRange(i,state.shape.height)
    const group=i?'男组':'女组'
    return group+(kg?' '+Math.ceil(10*kg[0])/10+'–'+Math.floor(10*kg[2])/10+' kg':'需身高 '+range.join('–')+' cm')
  }).join('，')
  for (const input of root.querySelectorAll('[data-key]')) {
    const key=input.dataset.key
    const v=displayValue(state,key)
    if (input.type==='checkbox') input.checked=v
    else if (input.type==='range') {
      const t=clamp((v-input.min)/(input.max-input.min),0,1)
      input.style.setProperty('--fill',t*100+'%')
      input.value=v
    } else if (input.type==='number') {
      if (input!==document.activeElement) input.value=Number(v.toFixed(1))
    } else input.value=v
    if (key==='camera.focal') input.disabled=state.camera.ortho
    if (key==='settings.ground') input.disabled=!!Object.keys(state.pose.pins).length
  }
  const mix=root.querySelector('.fig-mix')
  if (mix) {
    const [a,b]=blendWeights(state.shape).map(v=>v*100)
    mix.style.background=`linear-gradient(to right,#077666 ${a}%,#64b6a1 ${a}% ${a+b}%,#b8ddd1 ${a+b}%)`
  }
  const sphere=root.querySelector('.fig-sphere')
  if (sphere) drawLight(sphere,state.look)
}

function drawLight(canvas,look) {
  const key=[look.azimuth,look.elevation,look.key,look.fill].join()
  if (canvas.dataset.value===key) return
  canvas.dataset.value=key
  const g=canvas.getContext('2d')
  const w=canvas.width,h=canvas.height,pixels=g.createImageData(w,h)
  const a=look.azimuth*Math.PI/180,b=look.elevation*Math.PI/180
  const lx=Math.sin(a)*Math.cos(b),ly=Math.sin(b),lz=Math.cos(a)*Math.cos(b)
  for (let j=0,k=0;j<h;j++) {
    for (let i=0;i<w;i++,k+=4) {
      const x=(2*i+1)/w-1, y=1-(2*j+1)/h, r=x*x+y*y
      if (r>1) continue
      const z=Math.sqrt(1-r)
      const light=Math.max(0,x*lx+y*ly+z*lz)
      const l=Math.sqrt(look.key/370*light+look.fill/550*(.8+y*.2))
      pixels.data.set([l*250,l*243,l*230,255],k)
    }
  }
  g.putImageData(pixels,0,0)
}
