export const cases=[
  ['外展','三角肌',{upperarm_l:[0,90,0]},25,.47],
  ['屈肘','肱二头肌',{upperarm_l:[0,18,0],lowerarm_l:[125,0]},38,.45],
  ['前举','胸大肌',{upperarm_l:[64,24,-18]},-12,.54],
  ['后伸','背阔肌',{upperarm_l:[-42,36,5]},155,.68],
  ['屈躯','腹直肌',{spine_01:[21,0,0],spine_02:[16,0,0],upperarm_l:[0,52,0]},22,.54,'rectus'],
  ['伸髋','臀大肌',{thigh_l:[-32,10,0],calf_l:[25,0],upperarm_l:[0,56,0]},145,.54],
  ['屈膝','股直肌',{thigh_l:[55,9,0],calf_l:[102,0],upperarm_l:[0,58,0]},36,.55],
  ['绷脚','腓肠肌',{thigh_l:[-12,8,0],calf_l:[14,0],foot_l:[40,0,0]},151,.52],
  ['旋前','旋前圆肌',{upperarm_l:[0,34,0],lowerarm_l:[52,-73]},-20,.34],
  ['屈颈','胸锁乳突肌',{neck_01:[32,-29,0]},39,.32]
]

// Component of the editor's joint control to advance by 0.1 degrees.
export const probes={
  外展:['upperarm_l',1],屈肘:['lowerarm_l',0],前举:['upperarm_l',0],
  后伸:['upperarm_l',0],屈躯:['spine_01',0],伸髋:['thigh_l',0],
  屈膝:['calf_l',0],绷脚:['foot_l',0],旋前:['lowerarm_l',1],屈颈:['neck_01',0]
}
