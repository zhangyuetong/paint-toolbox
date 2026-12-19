"""Anatomy catalogue shared by the asset builder and the rig.

An object has one source ID. The display group can contain many objects,
and each lateral object produces two instances. Attachments below refer to
source IDs, never to the display group or an array offset. They are a
partial inventory: missing endpoints mean unknown, not free-floating.
"""
from dataclasses import dataclass


# Anatomical order matters. The archive's file numbers are not sequential.
SERIES = {
    '颈椎': [3176, 3177, 3161, 3164, 3167, 3170, 3172],
    '胸椎': [3158, 3160, 3163, 3166, 3169, 3171, 3173, 3174, 3175, 3154, 3155, 3156],
    '腰椎': [3157, 3159, 3162, 3165, 3168],
    '肋骨': [*range(3228, 3237), 3225, 3226, 3227],
    '肋软骨': [3239, 3242, 3245, 3248, 3251, 3254, 3255],
    '跖骨': [3241, 3244, 3247, 3250, 3253]
}


# (display label, binding, triangle budget per object, mirror, FJ numbers)
# Midline elements are kept once. Left lateral elements are reflected at runtime.
BONES = [
    ('颅骨', 'skull', 3400, False, [3199, 3200, 3309, 3394, 3395]),
    ('颅骨', 'skull', 1900, True, [3263, 3265, 3269, 3272, 3273, 3274, 3281, 3287]),
    ('舌骨', 'trunk', 500, False, [3201]),
    ('下颌骨', 'skull', 2600, False, [3289]),
    ('牙齿', 'skull', 130, True, range(1254, 1268)),
    ('颈椎', 'trunk', 800, False, SERIES['颈椎']),
    ('胸椎', 'trunk', 600, False, SERIES['胸椎']),
    ('腰椎', 'trunk', 750, False, SERIES['腰椎']),
    ('椎间盘', 'trunk', 160, False, range(3202, 3225)),
    ('胸骨', 'chest', 620, False, [3153, 3178, 3290]),
    ('肋骨', 'chest', 680, True, SERIES['肋骨']),
    ('肋软骨', 'chest', 250, True, SERIES['肋软骨']),
    ('骶骨', 'pelvis', 2500, False, [3393]),
    ('髋骨', 'pelvis', 2600, True, [3288]),
    ('锁骨', 'collar', 920, True, [3237]),
    ('肩胛骨', 'scapula', 3100, True, [3279]),
    ('肱骨', 'arm', 2400, True, [3262]),
    ('桡骨', 'fore', 1000, True, [3277]),
    ('尺骨', 'fore', 1200, True, [3286]),
    ('腕骨', 'hand', 300, True, [3257, 3261, 3268, 3276, 3278, 3283, 3284, 3285]),
    ('股骨', 'thigh', 2600, True, [3259]),
    ('髌骨', 'patella', 380, True, [3275]),
    ('胫骨', 'shin', 1800, True, [3282]),
    ('腓骨', 'shin', 1100, True, [3260]),
    ('跗骨', 'foot', 540, True, [3256, 3258, 3264, 3267, 3271, 3280, 3307]),
    ('跖骨', 'foot', 500, True, SERIES['跖骨']),
    ('足籽骨', 'foot', 160, True, [3266, 3270]),
    ('趾骨', 'toe', 180, True, [3179, 3180, 3181, 3182, 3185, 3293, 3294, 3295, 3298,
                              3311, 3312, 3315, 3328, 3329])
]
DIGITS = [[3240, 3318, 3188], [3243, 3313, 3296, 3183], [3246, 3316, 3299, 3186],
          [3249, 3317, 3291, 3187], [3252, 3314, 3297, 3184]]
for digit, row in enumerate(DIGITS):
    for n, part in enumerate(row):
        index = n + (digit == 0)
        title = '掌骨' if not n else ['拇','食','中','无名','小'][digit] + '指骨'
        BONES.append((title, f'digit{digit}{index}', 360, True, [part]))

# Left side is suffixed M for most limb muscle meshes in the archive.
MUSCLES = [
    ('三角肌', 'deltoid', 1300, [1467, 1468, 1513]),
    ('胸大肌', 'pec', 2900, [1446, 1447, 1464]),
    ('胸小肌', 'pecMinor', 1100, [1456]),
    ('锁骨下肌', 'subclavian', 550, [1460]),
    ('前锯肌', 'serratus', 4200, [1459]),
    ('胸横肌', 'chest', 1100, [1461]),
    ('肋间外肌', 'chest', 5200, [1451]),
    ('肋间内肌', 'chest', 4800, [1455]),
    ('肋间最内肌', 'chest', 3700, [1454]),
    ('肋提肌', 'chest', 640, [1462, 1463]),
    ('后锯肌', 'trunk', 1300, [1541, 1542]),
    ('腹外斜肌', 'wall', 6000, [1452]),
    ('斜方肌', 'trap', 1900, [1520, 1521, 1554]),
    ('竖脊肌群', 'trunk', 1150, [1526, 1527, 1528, 1533, 1534, 1535, 1544]),
    ('菱形肌', 'trap', 800, [1536, 1537]),
    ('肩胛提肌', 'trap', 840, [1532]),
    ('冈上肌', 'cuff', 840, [1506]),
    ('冈下肌', 'cuff', 1000, [1500]),
    ('大圆肌', 'cuff', 830, [1507]),
    ('小圆肌', 'cuff', 580, [1508]),
    ('肩胛下肌', 'cuff', 1080, [1504]),
    ('肱二头肌', 'upperArm', 1100, [1478, 1512]),
    ('肱三头肌', 'upperArm', 1200, [1477, 1479, 1480]),
    ('肱肌', 'upperArm', 740, [1486]),
    ('喙肱肌', 'upperArm', 550, [1488]),
    ('肱桡肌', 'forearm', 860, [1487]),
    ('旋前圆肌', 'forearm', 560, [1474, 1516]),
    ('旋前方肌', 'forearm', 600, [1503]),
    ('肘肌', 'forearm', 570, [1485]),
    ('旋后肌', 'forearm', 560, [1505]),
    ('前臂屈肌群', 'forearm', 700, [1473, 1475, 1496, 1497, 1498, 1499, 1502, 1518]),
    ('前臂伸肌群', 'forearm', 680, [1472, 1484, 1489, 1490, 1491, 1492, 1493, 1494, 1495]),
    ('手内在肌', 'hand', 640, [1466, 1470, 1481, 1482, 1483, 1501, 1509, 1510, 1511, 1514, 1515]),
    ('臀大肌', 'hip', 1900, [1418]),
    ('臀中肌', 'hip', 1200, [1419]),
    ('臀小肌', 'hip', 850, [1420]),
    ('梨状肌', 'hip', 800, [1428]),
    ('闭孔内肌', 'hip', 730, [1426]),
    ('闭孔外肌', 'hip', 660, [1425]),
    ('上下孖肌', 'hip', 450, [1416, 1417]),
    ('股方肌', 'hip', 500, [1432]),
    ('髂腰肌', 'hip', 1160, [1422, 1431]),
    ('阔筋膜张肌', 'thighMuscle', 760, [1438]),
    ('髂胫束', 'thighMuscle', 950, [1423]),
    ('内收肌群', 'thighMuscle', 960, [1401, 1402, 1403, 1404, 1421, 1427]),
    ('股直肌', 'thighMuscle', 1230, [1433]),
    ('股内侧肌', 'thighMuscle', 1200, [1443]),
    ('股外侧肌', 'thighMuscle', 1420, [1442]),
    ('股中间肌', 'thighMuscle', 1020, [1441]),
    ('缝匠肌', 'thighMuscle', 1150, [1434]),
    ('股二头肌', 'thighMuscle', 1000, [1395, 1444]),
    ('半腱肌', 'thighMuscle', 920, [1436]),
    ('半膜肌', 'thighMuscle', 920, [1435]),
    ('腓肠肌', 'lowerLeg', 1230, [1394, 1397]),
    ('跖肌', 'lowerLeg', 660, [1429]),
    ('腘肌', 'lowerLeg', 740, [1430]),
    ('比目鱼肌', 'lowerLeg', 1220, [1437]),
    ('胫骨前肌', 'lowerLeg', 960, [1439]),
    ('胫骨后肌', 'lowerLeg', 810, [1440]),
    ('腓骨肌群', 'lowerLeg', 740, [1409, 1410, 1411]),
    ('小腿屈伸肌群', 'lowerLeg', 740, [1406, 1408, 1414, 1415]),
    ('跟腱', 'lowerLeg', 740, [1405]),
    ('足底肌群', 'foot', 430, [1390, 1391, 1393, 1396, 1398, 1399, 1400, 1412, 1413, 1445]),
    ('拇趾短伸肌', 'foot', 650, [1407]),
    ('颈后肌群', 'trunk', 780, [1538, 1539, 1545, 1546]),
    ('半棘肌胸部', 'trunk', 1200, [1540]),
    ('回旋肌群', 'trunk', 1250, [1522, 1524, 1525]),
    ('横突间肌群', 'trunk', 540, [1547, 1548, 1549, 1553]),
    ('棘间肌群', 'trunk', 540, [1550, 1551, 1552])
]

# These files are left-sided but are not suffixed M in the 4.0 archive.
NECK = [
    ('胸锁乳突肌', 1400, [1573]),
    ('斜角肌群', 720, [1570, 1571, 1572]),
    ('颈阔肌', 2450, [1558]),
    ('颈长肌', 750, [1557, 1600, 1601]),
    ('头长肌', 850, [1561]),
    ('头前直肌', 430, [1566]),
    ('头外侧直肌', 420, [1569]),
    ('枕下肌群', 510, [1563, 1564, 1567, 1568]),
    ('二腹肌', 710, [1555, 1560, 1578]),
    ('下颌舌骨肌', 780, [1562]),
    ('颏舌骨肌', 500, [1559]),
    ('茎突舌骨肌', 490, [1576]),
    ('胸骨舌骨肌', 520, [1574]),
    ('肩胛舌骨肌', 980, [1565]),
    ('胸骨甲状肌', 620, [1575]),
    ('甲状舌骨肌', 620, [1577])
]

# 3.0 still contains the actual surfaces of muscles omitted from 4.0.
# Keep the left side, as in the rest of the atlas. All IDs survive packing.
EARLIER = [
    ('腹直肌', 'wall', 4600, [13378]),
    ('腹内斜肌', 'wall', 4600, [13893]),
    ('腹横肌', 'wall', 4400, [22345]),
    ('背阔肌', 'lat', 6200, [13359]),
    ('腰方肌', 'trunk', 1200, [22349]),
    ('多裂肌', 'trunk', 2300, [22879]),
    ('咬肌', 'skull', 900, [49002, 49005]),
    ('颞肌', 'skull', 1850, [49008]),
    ('颊肌', 'skull', 700, [46836]),
    ('额肌', 'skull', 1100, [46760]),
    ('眼轮匝肌', 'skull', 700, [46783, 46786]),
    ('颧大肌', 'skull', 700, [46813]),
    ('颧小肌', 'skull', 520, [46815]),
    ('颏肌', 'skull', 390, [46827]),
    ('枕肌', 'skull', 1020, [46762]),
    ('皱眉肌', 'skull', 430, [46797]),
    ('提上唇鼻翼肌', 'skull', 340, [46804]),
    ('提上唇肌', 'skull', 540, [46807]),
    ('降下唇肌', 'skull', 600, [46818]),
    ('提口角肌', 'skull', 540, [46824]),
    ('降口角肌', 'skull', 600, [46830]),
    ('笑肌', 'skull', 540, [46840]),
    ('鼻肌', 'skull', 680, [55607]),
    ('降鼻中隔肌', 'skull', 430, [55609]),
    ('降眉间肌', 'skull', 500, [55611]),
    ('翼内肌', 'skull', 750, [49013]),
    ('翼外肌', 'skull', 420, [49023, 49025])
]


# Origin -> insertion. Only record targets represented in this atlas.
# A whole bone ID identifies a target, not a measured footprint on that bone.
# Anatomical references and scope are listed in docs/figure-validation.md.
SCAPULA, CLAVICLE, HUMERUS = 'FJ3279', 'FJ3237', 'FJ3262'
RADIUS, ULNA, HIP, FEMUR = 'FJ3277', 'FJ3286', 'FJ3288', 'FJ3259'
TIBIA, FIBULA, SACRUM = 'FJ3282', 'FJ3260', 'FJ3393'
RECTUS, LINEA, ACHILLES = 'FMA13378', 'FJ1448', 'FJ1405M'
CERVICAL, THORACIC, LUMBAR, RIB, CARTILAGE, METATARSAL = (
    [f'FJ{i}' for i in SERIES[label]] for label in ('颈椎', '胸椎', '腰椎', '肋骨', '肋软骨', '跖骨'))


# A landmark describes anatomy. Only ambiguous near-contacts need a
# search interval (x lateral, y superior, mm in this left atlas). These
# intervals estimate where to look, not measured attachment footprints.
@dataclass(frozen=True)
class Site:
    target: str
    landmark: str = ''
    search: tuple[str, float, float] | None = None

    def record(self):
        out = dict(target=self.target, landmark=self.landmark)
        if self.search:
            out['search'] = list(self.search)
        return out


CORACOID = Site(SCAPULA, '喙突')
PECTORAL = Site(HUMERUS, '结节间沟外侧唇')
RADIAL = Site(RADIUS, '桡骨粗隆')
OLECRANON = Site(ULNA, '鹰嘴')
HUMERAL_SHAFT = Site(HUMERUS, '肱骨体', ('y', 1090, 1300))
RADIAL_SHAFT = Site(RADIUS, '桡骨体中段', ('y', 880, 965))
LESSER_TROCHANTER = Site(FEMUR, '小转子', ('y', 720, 775))
FEMORAL_SHAFT = Site(FEMUR, '股骨体', ('y', 465, 790))
ILIAC_CREST = Site(HIP, '髂嵴')
PUBIC_CREST = Site(HIP, '耻骨嵴')
ISCHIAL = Site(HIP, '坐骨结节')

ATTACHMENTS = {
    'FJ1446M': ([Site('FJ1452M', '腱膜')], [PECTORAL]),
    'FJ1447M': ([Site(CLAVICLE, '内侧半')], [PECTORAL]),
    'FJ1464M': ([Site('FJ3290', '胸骨柄'), Site('FJ3178', '胸骨体'), *CARTILAGE[:6]], [PECTORAL]),
    'FJ1456M': (RIB[2:5], [CORACOID]),
    'FJ1459M': (RIB[:8], [Site(SCAPULA, '内侧缘肋面')]),
    'FJ1460M': ([RIB[0], CARTILAGE[0]], [Site(CLAVICLE, '下表面')]),
    RECTUS: ([Site(HIP, '耻骨及耻骨联合处')], [Site('FJ3153', '剑突'), *CARTILAGE[4:]]),
    'FJ1452M': (RIB[4:], [LINEA, Site(HIP, '髂嵴与耻骨区')]),
    'FMA13893': ([ILIAC_CREST], [LINEA, PUBIC_CREST, *RIB[9:]]),
    'FMA22345': ([ILIAC_CREST, CARTILAGE[6], 'BP24'], [LINEA, PUBIC_CREST]),
    'FMA22349': ([ILIAC_CREST], [RIB[11], *LUMBAR[:4]]),
    'FMA13359': ([ILIAC_CREST, *RIB[8:]], [Site(HUMERUS, '结节间沟底')]),
    'FJ1468M': ([Site(CLAVICLE, '外侧段')], [Site(HUMERUS, '三角肌粗隆')]),
    'FJ1467M': ([Site(SCAPULA, '肩峰')], [Site(HUMERUS, '三角肌粗隆')]),
    'FJ1513M': ([Site(SCAPULA, '肩胛冈')], [Site(HUMERUS, '三角肌粗隆')]),
    'FJ1506M': ([Site(SCAPULA, '冈上窝')], [Site(HUMERUS, '大结节')]),
    'FJ1500M': ([Site(SCAPULA, '冈下窝')], [Site(HUMERUS, '大结节')]),
    'FJ1507M': ([Site(SCAPULA, '下角背面')], [Site(HUMERUS, '小结节嵴')]),
    'FJ1508M': ([Site(SCAPULA, '外侧缘')], [Site(HUMERUS, '大结节')]),
    'FJ1504M': ([Site(SCAPULA, '肩胛下窝')], [Site(HUMERUS, '小结节')]),
    'FJ1488M': ([CORACOID], [Site(HUMERUS, '骨干中段内侧')]),
    'FJ1478M': ([Site(SCAPULA, '盂上结节')], [RADIAL]),
    'FJ1512M': ([CORACOID], [RADIAL]),
    'FJ1479M': ([Site(SCAPULA, '盂下结节')], [OLECRANON]),
    'FJ1477M': ([HUMERAL_SHAFT], [OLECRANON]),
    'FJ1480M': ([HUMERAL_SHAFT], [OLECRANON]),
    'FJ1486M': ([HUMERAL_SHAFT], [Site(ULNA, '冠突区')]),
    'FJ1487M': ([HUMERUS], [Site(RADIUS, '桡骨茎突基底', ('y', 800, 855))]),
    'FJ1474M': ([HUMERUS], [RADIAL_SHAFT]),
    'FJ1516M': ([ULNA], [RADIAL_SHAFT]),
    'FJ1503M': ([ULNA], [RADIUS]),
    'FJ1485M': ([HUMERUS], [ULNA]),
    'FJ1505M': ([HUMERUS, ULNA], [RADIUS]),
    'FJ1565': ([SCAPULA], ['FJ3201']),
    'FJ1573': ([CLAVICLE, Site('FJ3290', '胸骨柄')], ['FJ3281', 'FJ3309']),
    'FJ1521M': ([], [CLAVICLE]),
    'FJ1532M': (CERVICAL[:4], [Site(SCAPULA, '内侧缘上部')]),
    'FJ1536M': (THORACIC[1:5], [Site(SCAPULA, '内侧缘')]),
    'FJ1537M': ([CERVICAL[6], THORACIC[0]], [Site(SCAPULA, '内侧缘')]),
    'FJ1418M': ([HIP, SACRUM], [Site(FEMUR, '臀肌粗隆'), 'FJ1423M']),
    'FJ1422M': ([Site(HIP, '髂窝与髂嵴'), SACRUM], [LESSER_TROCHANTER]),
    'FJ1431M': ([THORACIC[-1], *LUMBAR], [LESSER_TROCHANTER]),
    'FJ1428M': ([SACRUM], [Site(FEMUR, '大转子')]),
    'FJ1416M': ([ISCHIAL], [Site('FJ1426M', '肌腱')]),
    'FJ1417M': ([Site(HIP, '坐骨棘')], [Site('FJ1426M', '肌腱')]),
    'FJ1432M': ([ISCHIAL], [Site(FEMUR, '转子间嵴下方', ('x', 110, 130))]),
    'FJ1433M': ([Site(HIP, '髂前下棘及髋臼上方')], ['FJ3275']),
    'FJ1438M': ([HIP], ['FJ1423M']),
    'FJ1423M': ([HIP], [TIBIA]),
    'FJ1395M': ([ISCHIAL], [Site(FIBULA, '腓骨头')]),
    'FJ1444M': ([FEMUR], [Site(FIBULA, '腓骨头')]),
    'FJ1430M': ([FEMUR], [TIBIA]),
    'FJ1437M': ([TIBIA, FIBULA], [ACHILLES]),
    'FJ1439M': ([TIBIA], [Site('FJ3271', '内侧楔骨'), METATARSAL[0]]),
    'FJ1440M': ([TIBIA, FIBULA], [Site('FJ3307', '足舟骨'), Site('FJ3271', '内侧楔骨'), *METATARSAL[1:4]]),
    'FJ1409M': ([FIBULA], [METATARSAL[4]]),
    'FJ1410M': ([FIBULA], [Site('FJ3271', '内侧楔骨'), METATARSAL[0]]),
    'FJ1411M': ([FIBULA], [METATARSAL[4]]),
    'FJ1421M': ([HIP], [TIBIA]),
    'FJ1434M': ([Site(HIP, '髂前上棘')], [TIBIA]),
    ACHILLES: ([], [Site('FJ3256', '跟骨')]),
}
for number in [1520, 1554]:
    ATTACHMENTS[f'FJ{number}M'] = ([], [SCAPULA])
for number in [1419, 1420]:
    ATTACHMENTS[f'FJ{number}M'] = ([Site(HIP, '髂骨外面')], [Site(FEMUR, '大转子')])
for number in [1425, 1426, 1401, 1402, 1403, 1404, 1427]:
    ATTACHMENTS[f'FJ{number}M'] = ([HIP], [FEMUR])
for number in [1435, 1436]:
    ATTACHMENTS[f'FJ{number}M'] = ([ISCHIAL], [TIBIA])
for number in [1443, 1442, 1441]:
    ATTACHMENTS[f'FJ{number}M'] = ([FEMORAL_SHAFT], ['FJ3275'])
for number in [1394, 1397]:
    ATTACHMENTS[f'FJ{number}M'] = ([FEMUR], [ACHILLES])


def sites(key):
    return tuple([p if isinstance(p, Site) else Site(p) for p in row]
                 for row in ATTACHMENTS.get(key, ([], [])))


def targets(key):
    return tuple([s.target for s in row] for row in sites(key))


TISSUES = {
    '牙齿': 'tooth', '椎间盘': 'disc', '肋软骨': 'cartilage', '肋弓软骨': 'cartilage',
    '腹白线': 'fascia', '髂胫束': 'fascia', '跟腱': 'tendon'
}


@dataclass(frozen=True)
class Structure:
    label: str
    space: str
    budget: int
    paired: bool
    soft: bool
    id: str
    level: int | None = None

    @property
    def tissue(self):
        return TISSUES.get(self.label, 'muscle' if self.soft else 'bone')

    @property
    def endpoints(self):
        return tuple([s.record() for s in row] for row in sites(self.id))


def catalogue():
    for label, frame, budget, paired, numbers in BONES:
        for level, n in enumerate(numbers, 1):
            yield Structure(label, frame, budget, paired, False, f'FJ{n}', level if label in SERIES else None)
    for rows, pattern in [(MUSCLES, 'FJ{}M'), (EARLIER, 'FMA{}')]:
        for label, frame, budget, numbers in rows:
            for n in numbers:
                yield Structure(label, frame, budget, True, True, pattern.format(n))
    for label, budget, numbers in NECK:
        for n in numbers:
            yield Structure(label, 'neck', budget, True, True, f'FJ{n}')
    yield Structure('肋弓软骨', 'chest', 2600, True, False, 'BP24')
    yield Structure('腹白线', 'wall', 650, False, True, LINEA)
    yield Structure('膈肌', 'trunk', 4200, False, True, 'FJ3131')
    yield Structure('口轮匝肌', 'skull', 1200, False, True, 'FMA46841')
