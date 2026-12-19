import {rectusSheath} from './anatomy.mjs'

// Mechanical metadata for the atlas. IDs refer to the original (left)
// piece; mirrored instances share a description but never runtime state.
// The editor joint demonstrates the action. It can differ from both
// the frame carrying the muscle and the surface field it influences.
export const motors={
  biceps:{joint:'lowerarm',drive:{elbowCurl:.76,armLoad:.42},slack:1.1,shorten:.46,
    field:{part:'upperarm',size:'elbowFlexor',center:.56,width:.32,facing:1}},
  triceps:{joint:'lowerarm',drive:{bias:.25,elbowCurl:-.24,armLoad:-.61},slack:1,shorten:.22,
    field:{part:'upperarm',size:'triceps',center:.48,width:.34,facing:-1}},
  deltoid:{joint:'upperarm',drive:{armLever:.78,armLift:.54},slack:.5,shorten:.21,
    field:{part:'upperarm',size:'deltoid',center:.15,width:.23,facing:0}},
  quadriceps:{joint:'calf',drive:{bias:.13,kneeBend:.42,legLoad:.26,stance:.16,kneeSupport:1.75},
    slack:1.4,shorten:.19,
    field:{part:'thigh',size:'kneeExtensor',center:.57,width:.4,facing:1}},
  hamstrings:{joint:'calf',drive:{kneeCurl:.76,legLoad:-.27,kneeOpposite:.65},slack:1.5,shorten:.2,
    field:{part:'thigh',size:'hamstrings',center:.5,width:.34,facing:-1}},
  calves:{joint:'foot',drive:{bias:.13,plantar:.8,kneeCurl:-.24,stance:.12,ankleSupport:1.35},
    slack:2.3,shorten:.26,
    field:{part:'calf',size:'gastrocnemius',center:.32,width:.28,facing:-1}},
  pectoral:{joint:'upperarm',drive:{swing:.56,adduction:.32,inward:.2},slack:.65,shorten:.14},
  latissimus:{joint:'upperarm',drive:{swing:-.54,adduction:.4,inward:.2},slack:.72,shorten:.13},
  scapularLift:{joint:'clavicle',drive:{shrug:.7,armLift:.34},slack:.5,shorten:.11},
  retraction:{joint:'clavicle',drive:{protract:-.6},slack:.44,shorten:.12},
  protraction:{joint:'clavicle',drive:{protract:.65,armLift:.46},slack:.55,shorten:.10},
  outwardCuff:{joint:'upperarm',drive:{inward:-.66,armLever:.12},slack:.7,shorten:.13},
  inwardCuff:{joint:'upperarm',drive:{inward:.68,armLever:.10},slack:.6,shorten:.12},
  abduction:{joint:'upperarm',drive:{armLever:.62},slack:.85,shorten:.12},
  abdominals:{joint:'spine_02',drive:{bend:.85},slack:.72,shorten:.15},
  oblique:{joint:'spine_02',drive:{bend:.34,twist:-.52,lean:.48},slack:.64,shorten:.12},
  gluteal:{joint:'thigh',drive:{hip:-.68},slack:.94,shorten:.19},
  hipAbduct:{joint:'thigh',drive:{hipSide:.8,stance:.23},slack:.86,shorten:.14},
  hipFlex:{joint:'thigh',drive:{hip:.50},slack:1.2,shorten:.16},
  hipAdduct:{joint:'thigh',drive:{hipSide:-.86},slack:.8,shorten:.12},
  dorsiflex:{joint:'foot',drive:{ankle:-1},slack:1.5,shorten:.14},
  plantarFlex:{joint:'foot',drive:{plantar:.73,stance:.12,ankleSupport:1.3},slack:2,shorten:.16},
  pronate:{joint:'lowerarm',drive:{pronation:.48},slack:.8,shorten:.13},
  supinate:{joint:'lowerarm',drive:{pronation:-.48},slack:.8,shorten:.13},
  neckFlex:{joint:'neck_01',drive:{neck:.54,neckTurn:.38},slack:.6,shorten:.09}
}

// Neutral landmarks in units of the anchor bone length. X points out
// on either side, Y up and Z forward. The frame carries the landmark,
// which may be located near a different joint. These are drawing-model
// estimates, independent of the optional atlas and its level of detail.
const site=(frame,anchor=frame)=>(x,y,z)=>({frame,anchor,x,y,z})
const arm=site('upperarm'),radius=site('radius','lowerarm'),ulna=site('ulna','lowerarm')
const blade=site('blade','upperarm'),collar=site('collar','upperarm')
const chest=site('spine_03'),lumbar=site('spine_02'),neck=site('neck_01'),head=site('head')
const hip=site('pelvis','thigh'),thigh=site('thigh'),shin=site('calf')
const patella=site('patella','calf'),foot=site('foot')

// A shaft carries a local belly. A spanning sheet rotates from the first
// to the last path frame as the atlas attachment weight goes from 0 to 1.
const shaft=(frame,depthShare=.5)=>({frame,depthShare})
const span=(arc=0,depthShare=.5)=>({arc,depthShare})
const profiles=new Map()
function register(value,motor,material,path,overrides) {
  if (!Object.hasOwn(motors,motor)) throw Error('Unknown motor '+motor)
  const parameters={...motors[motor],...overrides,path}
  const route=material.frame ? material : {...material,fixed:path[0].frame,frame:path.at(-1).frame}
  const field=parameters.field?.part===route.frame ? parameters.field : undefined
  const id=typeof value==='number'?'FJ'+value+'M':value
  if (profiles.has(id)) throw Error('Duplicate muscle assignment '+id)
  profiles.set(id,{id,motor,route,parameters,field})
}

const upper=shaft('upperarm'),fore=shaft('lowerarm'),femur=shaft('thigh'),leg=shaft('calf')
const radialTuberosity=radius(.02,-.11,.045),olecranon=ulna(0,0,-.085)
// The two superficial bellies expand mostly towards the front of the arm.
const biceps=shaft('upperarm',.9)
register(1478,'biceps',biceps,[blade(-.055,.05,.06),arm(0,-.5,.11),radialTuberosity])
register(1512,'biceps',biceps,[blade(-.105,.045,.09),arm(-.025,-.5,.11),radialTuberosity])
register(1486,'biceps',upper,[arm(0,-.46,.05),ulna(0,-.08,.04)],{slack:.6})
register(1487,'biceps',fore,[arm(.07,-.77,.04),arm(.09,-.94,.03),radius(.065,-.89,.05)],{slack:1.2})
register(1477,'triceps',upper,[arm(.045,-.34,-.055),olecranon])
register(1480,'triceps',upper,[arm(.01,-.54,-.05),olecranon])
register(1479,'triceps',upper,[blade(-.1,-.04,-.09),arm(0,-.5,-.105),olecranon])
register(1485,'triceps',fore,[arm(.08,-.97,-.04),ulna(.025,-.16,-.06)])
// Only the acromial belly has a neutral and active thickness reference.
const deltoid=arm(.085,-.52,0)
register(1467,'deltoid',{...span(.18,.90),depthFit:.61},
  [blade(.09,.105,0),deltoid],{gain:{forward2:-.4}})
register(1468,'deltoid',span(.18),[collar(-.105,.095,.115),deltoid])
register(1513,'deltoid',span(.18),[blade(-.18,.075,-.135),deltoid],{gain:{forward2:-.55}})

const kneecap=patella(0,.02,.115)
register(1441,'quadriceps',femur,[thigh(.04,-.29,.05),kneecap])
register(1442,'quadriceps',femur,[thigh(.08,-.23,.02),patella(.05,.02,.11)])
register(1443,'quadriceps',femur,[thigh(-.035,-.37,.05),patella(-.03,.02,.11)])
register(1433,'quadriceps',femur,[hip(0,.1,.08),thigh(0,-.48,.12),kneecap])
// A common proximal route branches to opposite sides of the knee.
const posterior=[hip(-.055,-.055,-.105),thigh(0,-.48,-.12)]
register(1395,'hamstrings',femur,[...posterior,shin(.09,-.11,-.024)])
register(1435,'hamstrings',femur,[...posterior,shin(-.058,-.113,.036)])
register(1436,'hamstrings',femur,[...posterior,thigh(-.085,-.86,-.065),shin(-.029,-.21,.037)])
register(1444,'hamstrings',femur,[thigh(.02,-.42,-.055),shin(.055,-.07,-.055)],{slack:1})
const heel=foot(0,-.30,-.33)
register(1394,'calves',leg,[thigh(.05,-.936,-.07),shin(.035,-.42,-.105),heel])
register(1397,'calves',leg,[thigh(-.05,-.936,-.07),shin(-.035,-.42,-.105),heel])
register(1437,'plantarFlex',leg,[shin(0,-.14,-.045),heel])
register(1439,'dorsiflex',leg,[shin(.04,-.16,.065),foot(0,-.12,.48)])
register(1418,'gluteal',shaft('pelvis',.66),[hip(-.08,.14,-.17),thigh(.08,-.23,-.07)])
register(1419,'hipAbduct',shaft('pelvis'),[hip(.04,.26,-.03),thigh(.12,-.04,-.04)])
register(1420,'hipAbduct',shaft('pelvis'),[hip(.015,.21,.01),thigh(.11,-.025,-.025)])
// The iliacus and psoas share the passage over the pelvis and insertion,
// but only the psoas origin travels with the lumbar spine.
const iliopsoas=[hip(-.07,.065,.055),thigh(0,-.15,-.025)]
register(1422,'hipFlex',shaft('pelvis'),[hip(.04,.26,.06),...iliopsoas])
register(1431,'hipFlex',shaft('pelvis'),[lumbar(.35,.38,.52),...iliopsoas])
register(1401,'hipAdduct',femur,[hip(-.16,-.05,.10),thigh(-.035,-.42,.03)])
register(1402,'hipAdduct',femur,[hip(-.17,-.04,.13),thigh(-.025,-.54,.05)])
// The long adductor footprint runs from the upper shaft to the knee.
// Follow the distal fibres to include the full length of the belly.
register(1403,'hipAdduct',femur,[hip(-.16,-.11,.01),thigh(-.055,-.86,.025)])
const pronator=radius(.052,-.45,.045)
register(1474,'pronate',fore,[arm(-.07,-.96,.01),pronator])
register(1516,'pronate',fore,[ulna(-.035,-.1,-.012),pronator])
// Follow the radial border before reaching the measured attachment.
register(1503,'pronate',fore,[ulna(-.02,-.805,-.025),radius(.025,-.85,.02),radius(-.015,-.88,.038)])
register(1505,'supinate',fore,[arm(.055,-.99,-.05),ulna(0,-.06,-.02),radius(.06,-.14,-.04),radius(.055,-.165,.015)])

const humerus=arm(.025,-.18,.065)
register(1447,'pectoral',span(.055,.74),[collar(-.42,.085,.17),humerus])
register(1446,'pectoral',span(.045,.74),[chest(.42,.42,.82),humerus])
register(1464,'pectoral',span(.045,.74),[chest(.22,.96,.82),humerus])
register('FMA13359','latissimus',span(.03,.7),[lumbar(.52,.31,-.67),arm(-.03,-.16,-.05)])
register(1500,'outwardCuff',span(.085),[blade(-.41,-.06,-.2),arm(.09,-.055,-.075)])
register(1508,'outwardCuff',span(.085),[blade(-.27,-.2,-.18),arm(.085,-.09,-.065)])
register(1504,'inwardCuff',span(.085),[blade(-.36,-.18,-.12),arm(-.015,-.08,.085)])
register(1507,'inwardCuff',span(.085),[blade(-.29,-.41,-.245),blade(-.11,-.19,-.125),arm(-.02,-.16,0)])
register(1506,'abduction',span(.085),[blade(-.34,.06,-.14),arm(.102,-.015,0)])
register(1456,'protraction',span(0,.72),[chest(.61,.96,.62),blade(-.15,0,.05)])
register(1459,'protraction',span(0,.72),[chest(.84,.6,.38),blade(-.34,-.22,-.2)])
register(1520,'scapularLift',span(),[chest(.06,.78,-.19),blade(-.2,.03,-.2)])
register(1554,'scapularLift',span(),[chest(.04,1.8,-.2),blade(-.09,.1,-.1)])
register(1532,'scapularLift',span(),[neck(.28,.36,.13),blade(-.42,.04,-.18)])
register(1521,'scapularLift',span(),[head(.08,-.28,-.32),collar(-.24,.11,0)])
register(1536,'retraction',span(),[chest(.04,1.65,-.18),blade(-.43,-.25,-.24)])
register(1537,'retraction',span(),[neck(.04,.02,-.18),blade(-.43,-.12,-.21)])
register('FMA13378','abdominals',shaft('spine_02',.68),
  [hip(-.14,-.03,.2),lumbar(.49,.47,1.58),chest(.25,.92,.88)])
register(1452,'oblique',shaft('spine_02',.68),[hip(-.1,.06,.2),chest(.86,.71,.39)])
register('FMA13893','oblique',shaft('spine_02',.68),[hip(.055,.08,.04),chest(.4,.66,.72)],
  {drive:{bend:.34,twist:.52,lean:.48}})
register('FJ1573','neckFlex',span(),[head(.31,.02,-.06),collar(-.54,.11,.22)])

export const bundles=[...profiles.values()]

// Neighbour sets refine persistent contacts after whole-body discovery.
// The named covering layer yields to its deeper support.
const compartment=peers=>({peers,steps:8,strainPasses:4})
// A large slide under the skin requires a wider search and refreshed
// tangent planes as contact and volume projections move the belly.
const slidingSurface={steps:9,reach:2}
const region={
  hip:{...compartment('pelvic'),bones:['髋骨','股骨','骶骨']},
  thighMuscle:{...compartment('pelvic'),bones:['股骨','髌骨']},
  lowerLeg:{...compartment('crural'),bones:['胫骨','腓骨']},
  upperArm:{...compartment('arm'),bones:['肱骨']},
  forearm:{...compartment('arm'),bones:['尺骨','桡骨']},
  deltoid:{...slidingSurface,peers:'cap',against:['upperArm','cuff','pec'],bones:['肱骨','肩胛骨','锁骨'],
    clearance:.00065,rolling:'cap',footprint:{radius:2.5,fringe:.1}},
  pec:{reach:2,peers:'pectoral',against:['pecMinor'],bones:['肱骨'],rolling:'pectoral'},
  cuff:{peers:'cuff',bones:['肱骨']},trap:{bones:['肩胛骨']},
  wall:{peers:'abdomen',sharedSheath:rectusSheath.contains}
}
// Proximity on the source anatomy restricts these relations to actual
// interfaces. Sheet pairs allow tangential slip. Seams allow slack before
// the neighbouring heads begin to pull on one another.
export const interfaces=[
  {cover:'deltoid',deep:'cuff',frame:'blade'},
  {cover:'deltoid',deep:'upperArm',frame:'upperarm'},
  {cover:'pec',deep:'pecMinor',frame:'spine_03'},
  {cover:'trap',deep:'cuff',frame:'blade'},
  {cover:'lat',deep:'serratus',frame:'spine_03'},
  {cover:'臀大肌',deep:'臀中肌',frame:'pelvis'},
  {cover:'股直肌',deep:'股中间肌',frame:'thigh'},
  {cover:'腓肠肌',deep:'比目鱼肌',frame:'calf'},
  {cover:'deltoid',deep:'pec',slack:.009},
  {cover:'deltoid',deep:'deltoid',slack:.005},
  {cover:'pec',deep:'pec',slack:.005},
  {cover:'肱二头肌',deep:'肱二头肌',slack:.004},
  {cover:'腓肠肌',deep:'腓肠肌',slack:.005}
]
export const layerOrder=[
  {frame:'spine_03',cover:['斜方肌'],deep:['菱形肌','颈后肌群','竖脊肌群']}
]

// Scaled from the CT calibration cohort. Use a local section shortfall
// rather than extrapolating total volume for a commonly cropped part.
const reference={
  臀中肌:{ratio:[194.50/154.18,289.16/158.49]},
  臀小肌:{ratio:[49.32/84.55,75.83/93.32]},
  髂腰肌:{ratio:[1,366.67/288.18]},
  臀大肌:{section:{bone:'thigh',delta:[31.47-21.60,44.03-19.41],width:.06,gain:.60,limit:.28}}
}

// Auxiliary via-point at the posterior axillary fold. Distances are in
// shaft lengths. The source mesh uses millimetres for the lateral taper.
const fold={frame:'spine_03',shaft:'upperarm',direction:[-.048,.06,.01],range:[-.1,.62]}
const pieceSettings={
  // The slender coracobrachialis runs under the deltoid. Resist sliding
  // away from its coracoid-to-humerus attachment field during elevation.
  FJ1488M:{support:.35},
  FJ1573:slidingSurface,
  FMA13359:{fan:true,fold:{...fold,taper:[95,138]}},
  FJ1507M:{fold},
  FJ1446M:{fan:true},FJ1447M:{fan:true},FJ1464M:{fan:true}
}

export function describe(p) {
  const unit=profiles.get(p.id)
  const preset=region[p.space]
  const span=p.attachment.includes(255) && p.attachment.some(w=>w<255)
  // Passive pieces have no measured contractile path. Keep their strain
  // correction compliant so long triangles cannot pull a sheet off a joint.
  return {steps:5,reach:1,clearance:.00035,elasticity:unit?1:.3,
    ...preset,...pieceSettings[p.id],
    unit,span,field:unit?.field,reference:reference[p.label],damping:unit?.route.arc ? .78 : .025}
}
