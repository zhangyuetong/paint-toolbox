"""Reduce an explicit allow-list of BodyParts3D IS-A meshes for the optional atlas."""
import re
from zipfile import ZipFile

import numpy as np
from vtkmodules.util.numpy_support import numpy_to_vtk, numpy_to_vtkIdTypeArray, vtk_to_numpy
from vtkmodules.vtkCommonCore import vtkPoints
from vtkmodules.vtkCommonDataModel import vtkCellArray, vtkPolyData
from vtkmodules.vtkFiltersCore import vtkQuadricDecimation

from pack import CACHE, Pack, verified

SHA256 = 'ac7d9ab0b3d75b4c75445f0f39e3782f309bbb321d2191f449773107ae504793'
NOTICE = ('BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. '
          'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html '
          'https://creativecommons.org/licenses/by/4.0/ '
          'Selected, simplified, mirrored, supplemented and rigged in Paint Toolbox.')

# (display label, binding, triangle budget per object, mirror, FJ numbers)
# Midline elements are kept once. Left lateral elements are reflected at runtime.
BONES = [
    ('颅骨', 'skull', 3400, False, [3199, 3200, 3309, 3394, 3395]),
    ('颅骨', 'skull', 1900, True, [3263, 3265, 3269, 3272, 3273, 3274, 3281, 3287]),
    ('下颌骨', 'skull', 2600, False, [3289]),
    ('牙齿', 'skull', 130, True, range(1254, 1268)),
    ('颈椎', 'trunk', 800, False, [3176, 3177, 3161, 3164, 3167, 3170, 3172]),
    ('胸椎', 'trunk', 600, False, [3158, 3160, 3163, 3166, 3169, 3171, 3173, 3174, 3175, 3154, 3155, 3156]),
    ('腰椎', 'trunk', 750, False, [3157, 3159, 3162, 3165, 3168]),
    ('椎间盘', 'trunk', 160, False, range(3202, 3225)),
    ('胸骨', 'chest', 620, False, [3153, 3178, 3290]),
    ('肋骨', 'chest', 680, True, range(3225, 3237)),
    ('肋软骨', 'chest', 250, True, [3239, 3242, 3245, 3248, 3251, 3254, 3255]),
    ('骶骨', 'pelvis', 2500, False, [3393]),
    ('髋骨', 'pelvis', 2600, True, [3288]),
    ('锁骨', 'collar', 920, True, [3237]),
    ('肩胛骨', 'collar', 3100, True, [3279]),
    ('肱骨', 'arm', 2400, True, [3262]),
    ('桡骨', 'fore', 1000, True, [3277]),
    ('尺骨', 'fore', 1200, True, [3286]),
    ('腕骨', 'hand', 300, True, [3257, 3261, 3268, 3276, 3278, 3283, 3284, 3285]),
    ('股骨', 'thigh', 2600, True, [3259]),
    ('髌骨', 'patella', 380, True, [3275]),
    ('胫骨', 'shin', 1800, True, [3282]),
    ('腓骨', 'shin', 1100, True, [3260]),
    ('跗骨', 'foot', 540, True, [3256, 3258, 3264, 3267, 3271, 3280, 3307]),
    ('跖骨', 'foot', 500, True, [3241, 3244, 3247, 3250, 3253]),
    ('趾骨', 'toe', 180, True, [3179, 3180, 3181, 3182, 3185, 3293, 3294, 3295, 3298,
                              3311, 3312, 3315, 3328, 3329])
]
for digit, row in enumerate([[3240, 3318, 3188], [3243, 3313, 3296, 3183],
                             [3246, 3316, 3299, 3186], [3249, 3317, 3291, 3187],
                             [3252, 3314, 3297, 3184]]):
    for n, part in enumerate(row):
        index = n + (digit == 0)
        title = '掌骨' if not n else ['拇','食','中','无名','小'][digit] + '指骨'
        BONES.append((title, f'digit{digit}{index}', 360, True, [part]))

# Left side is suffixed M for most limb muscle meshes in the archive.
MUSCLES = [
    ('三角肌', 'deltoid', 1300, [1467, 1468, 1513]),
    ('胸大肌', 'pec', 1800, [1446, 1447, 1464]),
    ('胸小肌', 'pec', 780, [1456]),
    ('前锯肌', 'chest', 3200, [1459]),
    ('腹外斜肌', 'trunk', 4300, [1452]),
    ('斜方肌', 'trap', 1900, [1520, 1521, 1554]),
    ('竖脊肌群', 'trunk', 1150, [1526, 1527, 1528, 1533, 1534, 1535, 1544]),
    ('菱形肌', 'trap', 800, [1536, 1537]),
    ('肩胛提肌', 'trap', 760, [1532]),
    ('冈上肌', 'cuff', 840, [1506]),
    ('冈下肌', 'cuff', 1000, [1500]),
    ('大圆肌', 'cuff', 830, [1507]),
    ('小圆肌', 'cuff', 580, [1508]),
    ('肩胛下肌', 'cuff', 1080, [1504]),
    ('肱二头肌', 'biceps', 1100, [1478, 1512]),
    ('肱三头肌', 'biceps', 1200, [1477, 1479, 1480]),
    ('肱肌', 'biceps', 740, [1486]),
    ('喙肱肌', 'biceps', 550, [1488]),
    ('肱桡肌', 'forearm', 860, [1487]),
    ('旋前圆肌', 'forearm', 560, [1474, 1516]),
    ('旋后肌', 'forearm', 560, [1505]),
    ('前臂屈肌群', 'forearm', 700, [1473, 1496, 1499, 1502, 1518]),
    ('前臂伸肌群', 'forearm', 680, [1472, 1484, 1489, 1490, 1491, 1494]),
    ('手内在肌', 'hand', 640, [1466, 1470, 1481, 1482, 1483, 1501, 1509, 1511, 1514, 1515]),
    ('臀大肌', 'glute', 1900, [1418]),
    ('臀中肌', 'glute', 1200, [1419]),
    ('臀小肌', 'glute', 850, [1420]),
    ('髂腰肌', 'glute', 1160, [1422, 1431]),
    ('阔筋膜张肌', 'hip', 760, [1438]),
    ('髂胫束', 'hip', 950, [1423]),
    ('内收肌群', 'hip', 960, [1401, 1402, 1403, 1404, 1421, 1427]),
    ('股直肌', 'hip', 1230, [1433]),
    ('股内侧肌', 'hip', 1200, [1443]),
    ('股外侧肌', 'hip', 1420, [1442]),
    ('股中间肌', 'hip', 1020, [1441]),
    ('缝匠肌', 'hip', 1150, [1434]),
    ('股二头肌', 'hip', 1000, [1395, 1444]),
    ('半腱肌', 'hip', 920, [1436]),
    ('半膜肌', 'hip', 920, [1435]),
    ('腓肠肌', 'leg', 1230, [1394, 1397]),
    ('比目鱼肌', 'leg', 1220, [1437]),
    ('胫骨前肌', 'leg', 960, [1439]),
    ('胫骨后肌', 'leg', 810, [1440]),
    ('腓骨肌群', 'leg', 740, [1409, 1410, 1411]),
    ('小腿屈伸肌群', 'leg', 740, [1406, 1408, 1414, 1415]),
    ('跟腱', 'leg', 740, [1405]),
    ('足底肌群', 'foot', 430, [1390, 1391, 1393, 1396, 1398, 1400, 1412, 1413]),
    ('颈后肌群', 'trunk', 780, [1538, 1539, 1545, 1546])
]


def mesh(archive, file_id):
    text = archive.read('isa_BP3D_4.0_obj_99/FJ'+file_id+'.obj').decode()
    assert 'dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html' in text
    # Wavefront v and f lines only. Change Z-up to Y-up, keeping orientation.
    rows = '\n'.join(re.findall(r'^v (.*)$', text, re.M))
    verts = np.fromstring(rows, sep=' ').reshape(-1,3)
    lines = '\n'.join(re.findall(r'^f (.*)$', text, re.M))
    faces = np.fromstring(re.sub(r'//\d+', '', lines), sep=' ', dtype='i8').reshape(-1,3) - 1
    assert faces.min() >= 0 and faces.max() < len(verts)
    return verts[:, [0,2,1]] * [1,1,-1], faces


def simplify(v, f, budget):
    if len(f) <= budget:
        return v, f
    pts, cells = vtkPoints(), vtkCellArray()
    pts.SetData(numpy_to_vtk(np.ascontiguousarray(v, dtype='f4'), deep=True))
    cells.SetData(3, numpy_to_vtkIdTypeArray(f.ravel(), deep=True))
    poly = vtkPolyData()
    poly.SetPoints(pts)
    poly.SetPolys(cells)
    filt = vtkQuadricDecimation()
    filt.SetInputData(poly)
    filt.SetTargetReduction(1 - budget / len(f))
    filt.VolumePreservationOn()
    filt.Update()
    res = filt.GetOutput()
    return (vtk_to_numpy(res.GetPoints().GetData()).copy(),
            vtk_to_numpy(res.GetPolys().GetConnectivityArray()).reshape(-1,3).copy())


def loft(levels, count=20):
    # A tapered elliptical cross section. Used only for original studies of
    # two superficial sheets missing from the selected archive.
    points, faces = [], []
    for i, (x, y, z, rx, rz, slant) in enumerate(levels):
        for j, a in enumerate(np.arange(count) * (2*np.pi/count)):
            dx = np.cos(a)
            points.append([x+rx*dx, y, z+rz*np.sin(a)+slant*dx])
            if i:
                u = (i-1)*count+j
                w = (i-1)*count+(j+1)%count
                faces.extend([[u, u+count, w], [w, u+count, w+count]])
    last = (len(levels)-1)*count
    for k in range(1,count-1):
        faces.extend([[0,k,k+1], [last,last+k+1,last+k]])
    return np.array(points), np.array(faces)


def pack_atlas(archive):
    parts, vertices, indices = [], [], []
    n, m = 0, 0

    def add(label, binding, both, soft, number, v, f):
        nonlocal n, m
        parts.append([label, binding, both, soft, number, n, len(v), m, f.size])
        assert len(v) < 65535
        vertices.append(v)
        indices.append(f)
        n += len(v)
        m += f.size

    for label, binding, budget, both, numbers in BONES:
        for i in numbers:
            add(label, binding, both, False, str(i), *simplify(*mesh(archive, str(i)), budget))
    for label, binding, budget, numbers in MUSCLES:
        for i in numbers:
            add(label, binding, True, True, str(i)+'M', *simplify(*mesh(archive, str(i)+'M'), budget))
    for i in (1570, 1571, 1572, 1573):
        add('胸锁乳突肌' if i==1573 else '斜角肌群', 'trunk', True, True, str(i),
            *simplify(*mesh(archive,str(i)), 1300 if i==1573 else 610))
    add('腹白线', 'trunk', False, True, '1448', *simplify(*mesh(archive,'1448'),650))

    add('背阔肌', 'lat', True, True, '', *loft([
        [62,894,7,34,3,-2], [58,957,1,49,7,-4], [60,1024,-7,56,10,-1],
        [68,1092,-12,64,12,4], [79,1160,-12,64,12,14], [110,1210,0,43,10,19],
        [153,1250,44,26,7,26], [177,1260,77,8,5,7]]))
    for lo,hi,z0,z1,rx in [(794,970,143,205,32), (971,1040,205,214,36),
                           (1041,1110,214,218,37), (1111,1185,218,210,36)]:
        levels = []
        for t in np.linspace(0,1,9):
            f = np.sin(t*np.pi)
            w = rx*(.9+.1*f)*(.46+.54*t if lo==794 else 1)
            levels.append([w+1.8, lo+t*(hi-lo), z0+t*(z1-z0)+3*f, w, 5+6*f, -1])
        add('腹直肌', 'trunk', True, True, '', *loft(levels))
    pack = Pack()
    pack.header.update(parts=parts, credit=NOTICE)
    packed = np.rint(np.concatenate(vertices)*10)
    assert np.isfinite(packed).all() and np.abs(packed).max()<32767
    pack.put('points', packed, 'i2')
    pack.put('faces', np.concatenate(indices), 'u2')
    print(len(parts), 'source parts,', n, 'vertices,', m//3, 'triangles')
    return pack


if __name__ == '__main__':
    with ZipFile(verified(CACHE / 'bp3d' / 'atlas.zip', SHA256)) as source:
        pack_atlas(source).save('anatomy', NOTICE)
