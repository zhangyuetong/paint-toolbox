"""Bake only CC0 graphical data from MPFB. No Blender or add-on code is run."""
import gzip
import json
from zipfile import ZipFile

import numpy as np

from pack import CACHE, DEST, Pack, verified
from relief import profiles

REV = '232321450cb8f1090efb30dd70465c6749dc94d6'
ARCHIVE = 'd1f46f86b23b30cbbf7131773d0d849148491aa1a9ab5b09502a4c928aba7f12'
DIR = f'mpfb2-{REV}/src/mpfb/data/'

# Only the visible surface and the eyeballs. No other helper/proxy geometry.
SURFACES = ['body', 'helper-l-eye', 'helper-r-eye']
# MPFB standard game_engine rig. The ground node has no skin weights.
EXTRAS = ['joint-l-eye', 'joint-r-eye', 'joint-head-2', 'joint-spine-1',
          'joint-l-foot-2', 'joint-r-foot-2', 'joint-l-scapula', 'joint-r-scapula']

# Name, paired sculpt(s). "*" gets an independent target for either side.
DETAILS = {
    'shoulders': 'torso/measure-shoulder-dist',
    'chestWidth': 'torso/torso-scale-horiz',
    'chestDepth': 'torso/torso-scale-depth',
    'torso': 'torso/torso-scale-vert',
    'neckLength': 'neck/measure-neck-height',
    'neckWidth': 'neck/measure-neck-circ',
    'pelvis': 'hip/hip-scale-horiz',
    'pelvisDepth': 'hip/hip-scale-depth',
    'upperArm': 'arms/measure-upperarm-length',
    'forearm': 'arms/measure-lowerarm-length',
    'hand': 'hands/*-hand-scale',
    'fingerLength': 'hands/*-hand-fingers-length',
    'thigh': 'legs/upperlegs-height',
    'shin': 'legs/lowerlegs-height',
    'foot': 'feet/*-foot-scale',
    'kneeAngle': 'legs/*-leg-valgus',
    'deltoid': 'arms/*-upperarm-shoulder-muscle',
    'biceps': 'arms/*-upperarm-muscle',
    'forearmMuscle': 'arms/*-lowerarm-muscle',
    'pecs': 'torso/torso-muscle-pectoral',
    'back': 'torso/torso-muscle-dorsi',
    'abs': 'stomach/stomach-tone',
    'glutes': 'pelvis/pelvis-tone',
    'quadriceps': 'legs/*-upperleg-muscle',
    'calves': 'legs/*-lowerleg-muscle',
    'armFat': 'arms/*-upperarm-fat',
    'forearmFat': 'arms/*-lowerarm-fat',
    'thighFat': 'legs/*-upperleg-fat',
    'calfFat': 'legs/*-lowerleg-fat',
    'waist': 'torso/measure-waist-circ',
    'seat': 'buttocks/buttocks-volume',
    'chestFat': 'torso/measure-bust-circ',
    'faceFat': 'head/head-fat',
    'headWidth': 'head/head-scale-horiz',
    'headHeight': 'head/head-scale-vert',
    'jaw': 'chin/chin-width',
    'chin': 'chin/chin-prominent',
    'cheek': 'cheek/*-cheek-bones',
    'eyeSize': 'eyes/*-eye-scale',
    'noseWidth': 'nose/nose-scale-horiz',
    'noseLength': 'nose/nose-scale-depth',
    'mouth': 'mouth/mouth-scale-horiz',
    'lips': 'mouth/mouth-lowerlip-volume mouth/mouth-upperlip-volume',
    'chestShape': 'breast/female-young-averagemuscle-averageweight-{}cup-averagefirmness'
}


def read_mesh(obj):
    vertices, quads = [], []
    group = None
    for line in obj.splitlines():
        if line.startswith('v '):
            vertices.append([float(x) for x in line.split()[1:]])
        elif line.startswith('g '):
            group = line[2:].strip()
        elif group in SURFACES and line.startswith('f '):
            quads.append([int(x.split('/')[0]) - 1 for x in line.split()[1:]])
    return np.array(vertices), np.array(quads)


def read_target(archive, name, vertices):
    src = archive.read(DIR + 'targets/' + name + '.target.gz')
    raw = gzip.decompress(src).decode()
    rows = np.fromstring(raw, sep=' ').reshape(-1, 4)
    delta = np.zeros_like(vertices)
    delta[rows[:, 0].astype(int)] = rows[:, 1:]
    return delta


def surface_filter(archive, vertices, faces, reference):
    # A linear smoothing mask is baked into the rest shape AND every morph.
    # This keeps the study cast smooth even at the ends of a blend.
    x, y, z = reference.T
    groin = (np.abs(x) < .34) & (y < .12) & (y > -.72) & (z > .04)
    tip = np.any(read_target(archive, 'breast/nipple-point-decr', vertices), axis=1)
    adjacent = {}
    for face in faces.tolist():
        for i, a in enumerate(face):
            adjacent.setdefault(a, set()).update([face[i-1], face[(i+1) % 4]])
    mask = {}
    for seed, strength in [(groin, .5), (tip, .9)]:
        subset = set(adjacent).intersection(np.flatnonzero(seed))
        for factor in (1, .65, .25):
            ring = set()
            for idx in sorted(subset):
                mask.setdefault(idx, factor * strength)
                ring.update(adjacent[idx])
            subset = ring
    ids = np.array(list(mask))
    weights = np.array(list(mask.values()))[:, None]
    src = np.array(sorted({i for v in ids for i in adjacent[v]} | set(ids)))
    lookup = {v: idx for idx, v in enumerate(src)}
    filt = np.eye(len(src))
    for idx, weight in zip(ids, weights[:, 0]):
        row = lookup[idx]
        filt[row, row] = 1 - weight
        for k in adjacent[idx]:
            filt[row, lookup[k]] = weight / len(adjacent[idx])
    kernel = np.linalg.matrix_power(filt, 12)[[lookup[i] for i in ids]]

    def smooth(coords):
        coords[ids] = kernel @ coords[src]
        return coords
    return smooth


def make_pack(archive):
    def asset(name):
        return archive.read(DIR + name).decode('utf-8-sig')

    vertices, quads = read_mesh(asset('3dobjs/base.obj'))
    groups = json.loads(asset('mesh_metadata/basemesh_vertex_groups.json'))
    rig = json.loads(asset('rigs/standard/rig.game_engine.json'))
    weights = json.loads(asset('rigs/standard/weights.game_engine.json'))
    assert weights['license'] == 'CC0'
    del rig['Root']
    ids, remap = np.unique(quads.ravel(), return_inverse=True)
    assert len(ids) == 13524 and not any(
        np.any((ids >= a) & (ids <= b)) for a, b in groups['helper-genital'])
    joints = list(dict.fromkeys(
        [b[key]['cube_name'] for b in rig.values() for key in ('head', 'tail')] + EXTRAS))
    cubes = np.array([np.arange(a, b+1) for j in joints for a, b in groups[j]])
    pack = Pack()
    pack.header.update({
        'count': len(ids),
        'joints': [name[6:] for name in joints],
        'bones': [[name, b['parent'] if b['parent'] != 'Root' else None,
                   joints.index(b['head']['cube_name']), joints.index(b['tail']['cube_name'])]
                  for name, b in rig.items()]
    })
    pack.put('quads', remap, 'u2')
    by_id = np.zeros((len(vertices), len(rig)))
    for col, name in enumerate(rig):
        for idx, w in weights['weights'][name]:
            by_id[idx, col] = w
    eye = ids > groups['body'][0][-1]
    skin = by_id[ids]
    skin[eye] = 0
    skin[eye, list(rig).index('head')] = 1
    assert np.all(skin.sum(axis=1) > 0)
    # Sorted, normalised 4 strongest influences. Largest absorbs rounding.
    bones = np.argsort(-skin, axis=1, kind='stable')[:, :4]
    top = np.take_along_axis(skin, bones, axis=1)
    top = np.rint(top * (255 / top.sum(axis=1, keepdims=True))).astype(int)
    top[:, 0] += 255 - top.sum(axis=1)
    pack.put('indices', bones, 'u1')
    pack.put('weights', top, 'u1')

    def target(name):
        return read_target(archive, name, vertices)

    sexes = ['female', 'male']
    families = ['african', 'asian', 'caucasian']
    reference = vertices + sum(target(f'macrodetails/{f}-{s}-young')
                               for f in families for s in sexes) / 6
    smooth = surface_filter(archive, vertices, quads, reference)

    def store(name, coords):
        # 0.1 mm quantisation. Centers are measured AFTER every sculpt.
        surface = smooth(coords)[ids]
        centers = coords[cubes].mean(axis=1)
        values = np.rint(np.vstack([surface, centers]) * 1000)
        assert np.abs(values).max() < 32767
        pack.put(name, values, 'i2')

    store('base', vertices.copy())
    markers = dict(zip(pack.header['joints'], reference[cubes].mean(axis=1)))
    for key, values in profiles(reference, quads, markers.__getitem__):
        store('relief-' + key, values)
    for i, sex in enumerate(sexes):
        for j, family in enumerate(families):
            for k, age in enumerate(['young', 'old']):
                store(f'form{i}{j}{k}', target(f'macrodetails/{family}-{sex}-{age}'))
        levels = ['min', 'average', 'max']
        for m, mus in enumerate(levels):
            for w, fat in enumerate(levels):
                if m == w == 1:
                    continue
                store(f'mass{i}{m}{w}', target(
                    f'macrodetails/universal-{sex}-young-{mus}muscle-{fat}weight'))

    for name, paths in DETAILS.items():
        for polarity, limit in [('-', 'decr'), ('+', 'incr')]:
            for side in ('lr' if '*' in paths else ('',)):
                def resolve(path):
                    path = path.replace('*', side)
                    if '{}' in path:
                        return path.format('min' if polarity == '-' else 'max')
                    return path + '-' + limit
                store(name + side + polarity, sum(target(resolve(p)) for p in paths.split()))
    return pack


if __name__ == '__main__':
    with ZipFile(verified(CACHE / 'mpfb2.zip', ARCHIVE)) as source:
        make_pack(source).save('body', f'MakeHuman Team / MPFB {REV}, CC0 1.0. Adapted by tools/body.py.')
        (DEST / 'CC0.md').write_bytes(source.read(f'mpfb2-{REV}/LICENSE.ASSETS.md'))
