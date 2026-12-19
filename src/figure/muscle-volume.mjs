// One-sided MRI volumes (cm³), matched to BodyParts3D. Each row gives
// atlas ids, reference mean and the mapped, uncorrected balanced template.
// Last column is *not* recomputed from the user's body: doing that would
// erase sculpting, laterality and between-body variation.
// Lower limb: Charles, Suntaxi & Anderst (2019), doi:10.1371/journal.pone.0223531.t003.
// Upper limb: Holzbaur et al. (2007), doi:10.1016/j.jbiomech.2006.11.011.
// Aggregate heads before fitting when the study reports a whole muscle.
export const volumeRegions=[
  {name:'大腿',rows:[
    [[1403],567,454.72],[[1402],159,130.94],[[1401],93,45.80],[[1421],91,95.37],
    [[1435],244,289.53],[[1436],186,113.08],[[1395],194,418.85],[[1444],92,61.27],
    [[1434],143,55.49],[[1433],249,300.84],[[1442],606,352.68],[[1443],415,250.94],
    [[1441],521,228.00]
  ]},
  {name:'小腿',rows:[
    [[1430],15,26.08],[[1439],129,82.65],[[1406],76,38.63],[[1408],21,7.20],
    [[1397],230,249.90],[[1394],128,215.03],[[1437],461,300.44]
  ]},
  {name:'肩和上臂',rows:[
    [[1467,1468,1513],380.5,249.87],[[1478,1512],143.7,138.94],
    [[1477,1479,1480],372.1,218.31],[[1486],143.7,61.09],[[1488],25.2,17.66]
  ]},
  {name:'前臂',rows:[
    [[1487],65.1,44.76],[[1485],10.8,3.93],[[1505],19.7,5.12],
    [[1474,1516],38.4,14.91],[[1503],11.2,5.24]
  ]}
]

// Redistribute within each region. Blend in log-ratio space, and limit
// changes in overall bulk: the scans and the neutral template differ in
// stature, adiposity and lean mass. These gains are engineering choices.
export function calibrateVolumes(parts,targets) {
  for (const side of ['l','r']) {
    const index=new Map()
    parts.forEach((p,i)=>{if (p.side===side) index.set(p.id,i)})
    for (const {rows} of volumeRegions) {
      const indices=[]
      let base=0,reference=0,total=0,adjusted=0
      for (const [ids,mean,template] of rows) {
        base+=template
        reference+=mean
        const ratio=(mean/template)**.86
        for (const id of ids) {
          const i=index.get('FJ'+id+'M')
          if (i===undefined) throw Error('Missing calibrated muscle '+id)
          indices.push(i)
          total+=Math.abs(targets[i])
          targets[i]*=ratio
          adjusted+=Math.abs(targets[i])
        }
      }
      const bulk=Math.max(.90,Math.min(1.10,(reference/base)**.30))
      for (const i of indices) targets[i]*=bulk*total/adjusted
    }
  }
}
