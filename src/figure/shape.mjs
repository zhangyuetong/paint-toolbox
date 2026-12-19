import {Vector3} from 'three'

// Sculpt amplitudes are capped where overlapping targets can pinch the surface.
// Hands and feet have paired sculpts but share a single size control.
export const sculptGroups = [
  ['骨架比例', [
    ['head', '头部大小'], ['shoulders', '肩宽', 1.12], ['chestWidth', '胸廓宽', .65],
    ['chestDepth', '胸廓厚', .82], ['torso', '躯干长度', .88],
    ['neckLength', '颈长', .8], ['neckWidth', '颈围'],
    ['pelvis', '骨盆宽', .8], ['pelvisDepth', '骨盆厚', .76],
    ['upperArm', '上臂长度', .73], ['forearm', '前臂长度', .7],
    ['hand', '手掌大小', .85, 'pair'], ['fingerLength', '手指长度', .85, 'pair'],
    ['thigh', '大腿长度', .75], ['shin', '小腿长度', .8], ['foot', '脚掌大小', .8, 'pair'],
    ['kneeAngle', '膝内外翻', .65, 'pair']
  ]],
  ['局部肌肉', [
    ['deltoid', '三角肌', 1, 'side'], ['biceps', '上臂整体', 1, 'side'],
    ['elbowFlexor', '肱二头肌区', 1, 'belly'], ['triceps', '肱三头肌', 1, 'belly'],
    ['forearmMuscle', '前臂', 1, 'side'], ['pecs', '胸肌', .84],
    ['back', '背阔肌'], ['abs', '腹部线条'], ['glutes', '臀部提拉'],
    ['quadriceps', '大腿整体', .96, 'side'], ['kneeExtensor', '股四头肌', 1, 'belly'],
    ['hamstrings', '大腿后群', 1, 'belly'], ['calves', '小腿整体', 1, 'side'],
    ['gastrocnemius', '腓肠肌', 1, 'belly']
  ]],
  ['脂肪与围度', [
    ['faceFat', '面颊'], ['chestFat', '胸围', .7], ['chestShape', '胸部体积', .74],
    ['armFat', '上臂脂肪', .96, 'side'], ['forearmFat', '前臂脂肪', .95, 'side'],
    ['waist', '腰腹围度', 1.15], ['seat', '臀部体积'],
    ['waistBreadth', '腰宽', 1, 'section'], ['waistForm', '腰侧饱满度', 1, 'section'],
    ['hipForm', '臀侧饱满度', 1, 'section'],
    ['thighFat', '大腿脂肪', .86, 'side'], ['calfFat', '小腿脂肪', 1, 'side']
  ]],
  ['面部结构', [
    ['headWidth', '头宽', .8], ['headHeight', '脸长', .62],
    ['jaw', '下颌宽'], ['chin', '下巴前突'], ['cheek', '颧骨', 1, 'pair'],
    ['eyeSize', '眼睛大小', 1, 'pair'], ['noseWidth', '鼻宽'],
    ['noseLength', '鼻部深度'], ['mouth', '嘴宽'], ['lips', '唇厚']
  ]]
]
const details = sculptGroups.flatMap(([,items]) => items)
export const bilateral = mode => mode==='side' || mode==='belly'
export const shapeRanges = {
  height:[140, 215], sex:[0, 100], maturity:[0, 100], muscle:[0, 100], fat:[0, 100],
  african:[0, 100], asian:[0, 100], european:[0, 100]
}
for (const [name,,,mode] of details) {
  for (const side of bilateral(mode) ? ['l','r'] : ['']) shapeRanges[name + side] = [-100, 100]
}

export const bodyPresets = {
  '均衡': {sex:54, height:174, muscle:63, fat:39},
  '修长': {sex:15, height:178, muscle:39, fat:40, thigh:35, shin:42, shoulders:-12, head:-14},
  '健美': {sex:94, height:182, muscle:97, fat:25, shoulders:32, pecs:46, back:37,
    bicepsl:40, bicepsr:40, deltoidl:37, deltoidr:37, abs:66, quadricepsl:24, quadricepsr:24},
  '丰润': {sex:18, height:162, muscle:37, fat:80, pelvis:20, waist:29, seat:20},
  '精瘦': {sex:76, height:171, muscle:56, fat:13, torso:12, neckWidth:-24, abs:32},
  '壮实': {sex:79, height:185, muscle:78, fat:77, chestDepth:30, waist:40, neckWidth:55}
}

// Rebuild with tools/fit-survey.mjs. Slider positions have no physiological
// units. After fitting hand pivots, recalibrate span with the same shared
// upper-arm, forearm and hand control, holding other measurements fixed.
export const surveyPresets = {
  '女组参照': {height:162.4,sex:0,muscle:50,fat:78.2,shoulders:23.4,hand:33.8,forearm:33.8,upperArm:33.8,
    chestWidth:30.9,chestDepth:16.1,chestFat:28.9,waist:30,pelvis:-18.6,pelvisDepth:23.1,seat:-.8,
    torso:2.4,glutes:-11.6,waistBreadth:22.5,waistForm:73,hipForm:94.9,calvesr:24.9,calvesl:24.9,foot:54.5},
  '男组参照': {height:174.9,sex:100,muscle:50,fat:94.4,shoulders:15.6,hand:1.8,forearm:1.8,upperArm:1.8,
    chestWidth:34.2,chestDepth:26.4,chestFat:53,waist:11.3,pelvis:-6.9,pelvisDepth:48.3,seat:4.1,
    torso:21,glutes:-55.2,waistBreadth:55.2,waistForm:43.7,hipForm:48,calvesr:25.3,calvesl:25.3,foot:25.5}
}

export function newShape(preset = '均衡') {
  const shape = Object.fromEntries(Object.keys(shapeRanges).map(name => [name, 0]))
  return Object.assign(shape, {african:33, asian:34, european:33}, bodyPresets[preset]??surveyPresets[preset])
}

// Normalize three independent artist-sculpted references. They never change
// the material, muscle level, or user-defined proportions.
export function blendWeights(s) {
  const mix = [s.african, s.asian, s.european]
  const total = mix.reduce((a, b) => a + b)
  return total ? mix.map(value => value / total) : [1/3, 1/3, 1/3]
}

// Midline loop on the MPFB mesh. Subdivision retains the vertex numbers.
export function navelLevel(v) {
  return (v[3*4120+1]+v[3*4121+1])*.5
}

// Smooth the level of a projecting patch so it does not jump by a whole
// edge as neighbouring vertices exchange places at the extremum.
export function projectionLevel(band,tip,size) {
  let h=0,total=0
  for (const [y,z] of band) {
    const w=Math.max(0,1-Math.abs(z-tip)/(.003*size))**2
    h+=w*y
    total+=w
  }
  return h/total
}

// Fill out the flanks between the two caliper axes. On a normalized
// section u -> u + a*u*(1-u²) fixes the centre and the two extrema.
// The fade is continuous from the lower ribs to the upper thighs.
function shapeSections(data,v,anchors,shape) {
  const waist=navelLevel(v)
  const hip=anchors['r-upper-leg'].y
  const scale=shape.height/174
  let back=Infinity
  const vertices=[],lower=[]
  for (let i=0;i<data.count;i++) {
    const k=i*3,y=v[k+1]
    if (y<hip-.26*scale || y>waist+.15*scale) continue
    if (!/^(pelvis|spine|thigh)/.test(data.bones[data.indices[4*i]][0])) continue
    vertices.push(k)
    if (v[k]<0 && Math.abs(y-hip)<.09*scale) {
      lower.push([y,v[k+2]])
      back=Math.min(back,v[k+2])
    }
  }
  const seat=projectionLevel(lower,back,shape.height/100)
  const span=waist-seat
  function section(h,above,below,control,breadth=0) {
    if (!control && !breadth) return
    let left=0,near=Infinity,far=-Infinity
    for (const i of vertices) {
      // Penalize distance to the plane instead of switching samples
      // abruptly when a row of vertices crosses a hard cutoff.
      const cost=(v[i+1]-h)**2/(.06*scale)
      left=Math.max(left,Math.abs(v[i])-cost)
      near=Math.min(near,v[i+2]+cost)
      far=Math.max(far,v[i+2]-cost)
    }
    const center=(near+far)/2, depth=(far-near)/2
    for (const i of vertices) {
      const dy=v[i+1]-h
      const t=Math.abs(dy)/(dy>0?above:below)
      if (t>=1) continue
      const fade=1-t*t*(3-2*t)
      const w=.0022*control*fade
      const x=v[i],z=v[i+2]-center
      v[i]+=x*(w*Math.max(-.25,1-(x/left)**2)+.001*breadth*fade)
      v[i+2]+=w*z*Math.max(-.25,1-(z/depth)**2)
    }
  }
  section(waist,.14*scale,span,shape.waistForm,shape.waistBreadth)
  section(seat,span,.17*scale,shape.hipForm)
}

export function morph(data, shape) {
  const out = Float32Array.from(data.base)
  function apply(name, weight) {
    if (weight === 0) return
    const src = data[name]
    for (let i = 0; i < out.length; i++) out[i] += src[i] * weight
  }
  const mix = blendWeights(shape)
  const sex = shape.sex / 100, age = shape.maturity / 100
  // Piecewise-linear interpolation on the 3 x 3 muscle/weight grid.
  const axis = v => [Math.max(0, 1-v/50), 1-Math.abs(v/50-1), Math.max(0, v/50-1)]
  const muscle = axis(shape.muscle), fat = axis(shape.fat)
  for (let i = 0; i < 2; i++) {
    const factor = i ? sex : 1-sex
    for (let j = 0; j < 3; j++) {
      apply('form'+i+j+0, factor*mix[j]*(1-age))
      apply('form'+i+j+1, factor*mix[j]*age)
    }
    for (let m = 0; m < 3; m++) {
      for (let w = 0; w < 3; w++) {
        if (m !== 1 || w !== 1) apply('mass'+i+m+w, factor*muscle[m]*fat[w])
      }
    }
  }
  for (const [name, , strength=1, mode] of details) {
    if (name === 'head' || mode==='section') continue
    for (const side of mode ? ['l','r'] : ['']) {
      const v = shape[name + (bilateral(mode) ? side : '')]
      if (mode==='belly') {
        apply('relief-'+name+side,v*(v>0?.01:.006)*(1-.003*shape.fat))
        continue
      }
      const scale = name === 'chestShape' ? 1 - .88*sex : 1
      apply(name + side + (v > 0 ? '+' : '-'), Math.abs(v)*.01*strength*scale)
    }
  }

  // Secondary relief is independent from bulk. Subcutaneous volume softens
  // landmarks, even on a figure with high total muscle mass.
  const visible = (1-.009*shape.fat)*(1-.2*age)
  const tone = (key, gain=1) =>
    visible * Math.max(0, (shape.muscle-24)/76+shape[key]*.005)*gain
  apply('relief-ridge',(.92+.004*shape.muscle)*visible)
  apply('relief-breastplate',tone('pecs')*(.12+.88*sex))
  apply('relief-rectus',tone('abs',1.18))
  apply('relief-dorsal',tone('back'))
  for (const s of ['l','r']) {
    apply('relief-cap'+s,tone('deltoid'+s))
    apply('relief-upper'+s,tone('biceps'+s))
    apply('relief-lower'+s,tone('forearmMuscle'+s))
    apply('relief-quad'+s,tone('quadriceps'+s))
    apply('relief-shin'+s,tone('calves'+s))
  }

  function anchor(name) {
    return new Vector3().fromArray(out, (data.count + data.joints.indexOf(name))*3)
  }
  if (shape.head) {
    const head = anchor('head'), neck = anchor('neck')
    for (let i = 0; i < out.length; i += 3) {
      if (out[i+1] <= neck.y) continue
      const t = Math.min(1, (out[i+1]-neck.y) / (head.y-neck.y))
      const f = .002*shape.head*t*t*(3-2*t)
      out[i] += (out[i] - head.x)*f
      out[i+1] += (out[i+1] - neck.y)*f
      out[i+2] += (out[i+2] - head.z)*f
    }
  }
  let lo = Infinity, hi = -Infinity
  for (let i = 1; i < data.count*3; i += 3) {
    lo = Math.min(lo, out[i])
    hi = Math.max(hi, out[i])
  }
  const scale = shape.height / (100*(hi-lo))
  const center = anchor('pelvis')
  for (let i = 0; i < out.length; i += 3) {
    out[i] = (out[i] - center.x)*scale
    out[i+1] = (out[i+1] - lo)*scale
    out[i+2] = (out[i+2] - center.z)*scale
  }
  const anchors=Object.fromEntries(data.joints.map(name=>[name,anchor(name)]))
  if (shape.waistForm || shape.hipForm || shape.waistBreadth) shapeSections(data,out,anchors,shape)
  // MPFB's leg controls are lateral to the femoral head centres. Relocate
  // the pivot once for both skin and bones. Rounded ratios for the two
  // survey presets: 172/182 and 180/215 mm (see figure-validation.md).
  const hipScale=.94-.10*sex
  for (const side of ['l','r']) anchors[side+'-upper-leg'].x*=hipScale
  return {positions:out.subarray(0, data.count*3),anchors}
}
