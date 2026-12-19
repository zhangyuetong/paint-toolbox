// Structures have stable atlas IDs. A label is a display group (possibly
// several origins of the same muscle). Each instance resolves its own side.
// Only documented targets are listed. Empty endpoints mean "not recorded".
export function instantiate(structures) {
  const instances=[], byId=new Map()
  for (const structure of structures) {
    for (const side of structure.paired ? ['l','r'] : ['']) {
      const title=({l:'左',r:'右'})[side]??''
      const part={...structure,side,title:title+structure.label}
      byId.set(part.id+side,part)
      instances.push(part)
    }
  }
  for (const part of instances) {
    const resolve=site=>{
      const target=byId.get(site.target+part.side)??byId.get(site.target)
      if (!target) throw Error('图谱关联缺失 '+part.id)
      return {...site,target}
    }
    part.origin=part.origin.map(resolve)
    part.insertion=part.insertion.map(resolve)
    const sites=[...part.origin,...part.insertion]
    part.anchors=(part.anchors??[]).map(({id,start,count})=>{
      const bone=sites.find(site=>site.target.id===id)?.target
      if (!bone?.basis) throw Error('无效骨面绑定 '+id)
      return {bone,start,count}
    })
  }
  return instances
}

// Sectional relationships, superficial to deep. A label here denotes the
// relevant part of a sheet, not that the entire muscle occupies this plane.
// Above the arcuate line the internal oblique contributes to both walls.
// https://www.ncbi.nlm.nih.gov/books/NBK537153/
export const rectusSheath={
  above:{anterior:['腹外斜肌','腹内斜肌'],posterior:['腹内斜肌','腹横肌']},
  below:{anterior:['腹外斜肌','腹内斜肌','腹横肌'],posterior:[]},
  contains:'腹直肌',midline:'腹白线'
}
const {above,below,contains,midline}=rectusSheath
export const abdominalWall=new Set([contains,midline,...above.anterior,...above.posterior,...below.anterior])

// Dissection removes whole groups, including both laminae of a split
// aponeurosis. It does not reconstruct an unmodelled fascial boundary.
const expose=(target,hide)=>({name:'显露'+target,target,hide})
export const sections={
  all:{name:'全部层次',hide:[]},
  minor:expose('胸小肌',['胸大肌']),
  rectus:expose(contains,above.anterior),
  internal:expose('腹内斜肌',['腹外斜肌']),
  transverse:expose('腹横肌',[...above.anterior,contains]),
  neck:expose('胸锁乳突肌',['颈阔肌']),
  dorsal:expose('菱形肌',['斜方肌','背阔肌'])
}
