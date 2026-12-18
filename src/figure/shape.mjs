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
    ['back', '背阔肌'], ['abs', '腹部线条'], ['glutes', '臀肌'],
    ['quadriceps', '大腿整体', .96, 'side'], ['kneeExtensor', '股四头肌', 1, 'belly'],
    ['hamstrings', '大腿后群', 1, 'belly'], ['calves', '小腿整体', 1, 'side'],
    ['gastrocnemius', '腓肠肌', 1, 'belly']
  ]],
  ['脂肪与围度', [
    ['faceFat', '面颊'], ['chestFat', '胸围', .7], ['chestShape', '胸部体积', .74],
    ['armFat', '上臂脂肪', .96, 'side'], ['forearmFat', '前臂脂肪', .95, 'side'],
    ['waist', '腰腹围度', 1.15], ['seat', '臀部体积'],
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

export function newShape(preset = '均衡') {
  const shape = Object.fromEntries(Object.keys(shapeRanges).map(name => [name, 0]))
  return Object.assign(shape, {african:33, asian:34, european:33}, bodyPresets[preset])
}

// Normalize three independent artist-sculpted references. They never change
// the material, muscle level, or user-defined proportions.
export function blendWeights(s) {
  const mix = [s.african, s.asian, s.european]
  const total = mix.reduce((a, b) => a + b)
  return total ? mix.map(value => value / total) : [1/3, 1/3, 1/3]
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
    if (name === 'head') continue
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
  return {positions:out.subarray(0, data.count*3), anchors:Object.fromEntries(
    data.joints.map(name => [name, anchor(name)]))}
}
