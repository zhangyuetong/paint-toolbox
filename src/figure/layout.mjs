import {icon} from './icons.mjs'
import {layers} from './renderer.mjs'
import {studies} from './poses.mjs'

export function action(key,title,symbol='',text='',arg='',cls='') {
  return `<button type="button" data-do="${key}" data-arg="${arg}" title="${title}" aria-label="${title}" class="${cls}${text?'':' fig-icon-only'}">${symbol?icon(symbol):''}${text}</button>`
}
const btn=action
export function choices(key,entries) {
  return Object.entries(entries).map(([value,label])=>btn(key,label,'',label,value)).join('')
}
export function optionList(map) {
  return Object.entries(map).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')
}

export function layout() {
  return `<div class="fig-actions">
    <div class="fig-left-actions">
      ${btn('library','展开或收起姿势库','library','<span>姿势库</span>')}
      <i></i>${btn('undo','撤销 (Ctrl+Z)','undo')}${btn('redo','重做 (Ctrl+Shift+Z)','redo')}
      <i></i>${btn('flip','镜像整个姿势 (M)','mirror','<span>镜像</span>')}
      ${btn('resetPose','恢复自然站姿','reset','<span>还原姿势</span>')}
    </div>
    <div class="fig-files">
      ${btn('help','使用说明与素材许可 (?)','help')}
      ${btn('open','打开场景文件','open','<span>打开</span>')}
      <input type="file" accept=".json,application/json" hidden data-file>
      ${btn('save','保存场景文件 (Ctrl+S)','save','<span>保存</span>')}
      ${btn('export','导出图片或模型','download','导出','', 'fig-primary')}
    </div>
  </div>
  <div class="fig-work">
    <div class="fig-library fig-dock">
      <div class="fig-title-bar">
        <h2>姿势库</h2>
        <div>${btn('favorite','我的姿势','bookmark')}${btn('storePose','收藏当前姿势','add')}</div>
      </div>
      <div class="fig-filters">${choices('filter',{all:'全部',站立:'站立',动态:'动态',坐卧:'坐卧'})}</div>
      <div class="fig-poses fig-scroll">
        ${studies.map(({title,group},i)=>`<button class="fig-study" data-do="study" data-arg="${i}" data-group="${group}" aria-label="${title}">
          <span class="fig-preview" style="background-position:${(i%6)*20}% ${Math.floor(i/6)*50}%"></span>
          <span>${title}</span>${icon('check',12)}</button>`).join('')}
      </div>
      <div class="fig-saved fig-scroll" hidden></div>
      <div class="fig-lib-foot"><label><input type="checkbox" data-hold> 切换姿势时保留视角</label></div>
    </div>
    <div class="fig-viewport" aria-label="三维画室">
      <div class="fig-frame">
      <canvas class="fig-canvas" aria-label="三维人体。拖动关节点摆姿势，拖动背景旋转，滚轮缩放，右键平移。" tabindex="0"></canvas>
      <svg class="fig-guides" aria-hidden="true"></svg>
      <div class="fig-float-label" hidden></div>
      ${!import.meta.surfaceOnly ? `<div class="fig-modes fig-glass">${choices('layer',layers)}</div>` : ''}
      <div class="fig-camera fig-glass">
        ${btn('projection','切换正交 / 透视投影','camera','<span></span>')}
        ${btn('views','标准视角','chevron')}
      </div>
      <div class="fig-views fig-glass" hidden>${choices('view',{front:'正面',back:'背面',left:'左侧',right:'右侧',top:'俯视',bottom:'仰视'})}</div>
      <div class="fig-quick fig-glass">
        ${btn('toggle','关节控制点 (H)','points','','settings.handles')}
        ${btn('toggle','骨架连线 (X)','pose','','settings.bones')}
        ${btn('toggle','八等分辅助线','ruler','','settings.ruler')}
        ${btn('toggle','地面网格 (G)','grid','','look.grid')}
        <i></i>
        ${btn('fit','全身入画 (F)','frame')}
        ${btn('focus','聚焦所选关节 (.)','focus')}
        ${btn('expand','专注画面 (Tab)','expand')}
      </div>
      <div class="fig-toast" role="status" aria-live="polite" hidden></div>
      ${!import.meta.surfaceOnly?'<div class="fig-attribution" hidden>解剖图层 · BodyParts3D · CC BY 4.0</div>':''}
      </div>
      ${!import.meta.surfaceOnly?`<div class="fig-anatomy fig-glass" hidden>
        <div class="fig-part-actions">
          <select aria-label="选择解剖部位" data-part></select>
          ${btn('focusPart','聚焦选中部位','focus')}
          ${btn('isolate','单独显示选中部位','eye')}
        </div>
        <div class="fig-part"></div>
        <div class="fig-opacity" hidden>
          <label>体表<input type="range" min="0" max="85" data-key="look.shell" aria-label="体表不透明度"></label>
          <label>肌肉<input type="range" min="0" max="100" data-key="look.muscleOpacity" aria-label="肌肉不透明度"></label>
        </div>
      </div>`:''}
    </div>
    <div class="fig-inspector fig-dock">
      <div class="fig-tabs">
        ${btn('tab','姿势','pose','姿势','pose')}
        ${btn('tab','体型','body','体型','shape')}
        ${btn('tab','画面与灯光','light','画面','look')}
      </div>
      <div class="fig-controls fig-scroll"></div>
    </div>
  </div>
  <div class="fig-status">
    <span class="fig-hint"></span>
    <span class="fig-note" hidden></span>
    <span class="fig-metrics"></span>
  </div><dialog class="fig-dialog"></dialog>`
}

export function dialogFrame(title,content,submit='') {
  return `<form>
    <div class="fig-title-bar"><h2>${title}</h2>${btn('close','关闭','close')}</div>
    <div class="fig-dialog-inner">${content}</div>
    ${submit?`<div class="fig-dialog-foot">${btn('close','取消','','取消')}<button class="fig-primary" type="submit">${submit}</button></div>`:''}
    <div class="fig-error" role="alert"></div>
  </form>`
}

export const exportForm = `
  <label>导出内容<select name="format">
    <option value="png">当前画面 · PNG</option>
    <option value="sheet">正侧背四视图 · PNG</option>
    <option value="obj">当前姿势的体表网格 · OBJ</option>
  </select></label>
  <div class="fig-png-options">
    <label>长边尺寸<select name="size">
      <option value="1280">1280 px</option><option value="2048" selected>2048 px</option>
      <option value="3072">3072 px</option><option value="4096">4096 px</option>
    </select></label>
    <label class="fig-export-check"><input type="checkbox" name="transparent" checked> 透明背景，隐藏地面和投影</label>
    <p>自动隐藏关节点、辅助线和选择高亮。四视图使用统一比例的正交相机。</p>
    ${!import.meta.surfaceOnly?`<div class="fig-credit-note" hidden>
      <p>图中使用了 BodyParts3D。PNG 会写入来源和许可信息，发布平台可能移除这些信息。分享时请把署名一并放进图注。</p>
      <button type="button" data-credit>复制署名与许可</button>
      <textarea hidden rows="6" aria-label="解剖图层署名与许可" readonly></textarea>
    </div>`:''}
  </div>
  <p class="fig-obj-note" hidden>仅保存已摆姿的体表，单位为米，Y 轴向上。包含三角网格和法线。如需继续编辑，请另存场景文件。</p>`

export const help = `
  <h3>从一个姿势开始</h3>
  <p>左侧选择动作，点人体或关节点选中部位。青色手腕和脚踝可直接拖动，肘和膝会跟随弯曲。按住 Shift 拖动手脚可改变远近。拖骨盆移动全身，先固定双脚可练习下蹲。固定的手脚会尽量保持在目标位置。</p>
  <p>关节滑杆能微调角度。双击滑杆恢复默认值，点数字可直接输入。左右按模特自身区分。体型页能单独修改两侧肌肉和脂肪。</p>
  <p>按住 Shift 横拖肘膝，改变弯曲方向。选中已固定的手脚可直接输入目标坐标，改动相应关节角度会解除固定。站立时用「平衡站姿」移动骨盆，让重心投影靠近脚掌中心。「重心与支撑区」里的向上箭头表示脚底支撑力的相对大小。跑跳、坐卧等动作可保留原来的重心。</p>
  <h3>看清轮廓</h3>
  ${!import.meta.surfaceOnly?'<p>切换到肌肉、骨骼或叠透，点选组织，或在左上角列表中按名称选择。点聚焦图标放大，点眼睛可以单独显示和导出选中的结构。再点眼睛回到全身。响应百分比是当前动作的造型强度。</p>':'<p>当前为仅体表版。可显示控制骨架连线，调节肌肉起伏。独立的解剖图层随完整版提供。</p>'}
  <p>拖背景环绕，滚轮缩放，右键或空格拖动平移。双击部位放大，双击背景让全身入画。触屏支持双指平移和缩放。画面页可调整焦段、灯光和材质。</p>
  <p><kbd>F</kbd> 全身入画　<kbd>H</kbd> 控制点　<kbd>X</kbd> 骨架线　<kbd>M</kbd> 镜像　<kbd>G</kbd> 网格　<kbd>Tab</kbd> 画布内切换专注画面　<kbd>Ctrl Z</kbd> 撤销　<kbd>Ctrl S</kbd> 保存</p>
  <h3>保存与精度</h3>
  <p>场景 JSON 包含体型、姿势、约束、相机和灯光。个人姿势与自动恢复依赖当前浏览器的本地存储，重要场景请保存文件。图片、场景和操作不会上传。</p>
  <p>人体为无性器官的成人塑像。肌肉变化、关节范围和均匀密度重心均为绘画近似。极端动作可能穿插，动态姿势的重心可以落在支撑区外。${!import.meta.surfaceOnly?'解剖层为配准示意，未覆盖全部组织。':''}本工具不能用于医学判断。</p>
  <h3>素材和署名</h3>
  <p>体表、形变与绑定源自 <a target="_blank" rel="noopener" href="https://static.makehumancommunity.org/about/license.html">MakeHuman / MPFB</a> 核心素材，CC0 1.0。渲染采用 Three.js。</p>
  <details><summary>Three.js · MIT 许可全文</summary><pre>${typeof __THREE_MIT__==='string'?__THREE_MIT__:''}</pre></details>
  ${!import.meta.surfaceOnly?`<p><a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC Attribution 4.0 International</a>. 模型经筛选、简化、镜像和重新绑定。腹直肌、背阔肌为另行构造的简化示意。发布含该图层的图片时，请保留来源、许可与修改说明。</p>`:''}`
