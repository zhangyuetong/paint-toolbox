"""Compare *coarse scales*, not surface accuracy. Coordinates in mm (RAS).
One observation per scan. Paired lengths are bilateral means. A missing or
cropped side excludes that scan only for the measures requiring that side.
"""
import argparse
import csv
import json

import nibabel as nib
import numpy as np
from scipy.ndimage import label
from scipy.optimize import least_squares
from scipy.spatial import ConvexHull
from scipy.spatial.distance import pdist
from skimage.measure import marching_cubes

from ct_archive import ROOT, cohort
from pack import CACHE, ROOT as PROJECT

GLUTEALS = ['gluteus_maximus', 'gluteus_medius', 'gluteus_minimus']
BOTH = ['clavicula', 'scapula', 'hip', *GLUTEALS]
RIBS = [3, 6, 9]
SPINE = ['T1', 'T6', 'T12', 'L1', 'L2', 'L5']
LABELS = ['sternum', 'sacrum'] + ['vertebrae_'+v for v in SPINE] + [
    name+'_'+side for name in BOTH for side in ('left', 'right')] + [
    f'rib_{side}_{i}' for i in RIBS for side in ('left', 'right')]


def mask_geometry(path):
    image = nib.as_closest_canonical(nib.load(path))
    data = np.asarray(image.dataobj)
    order = 'F' if data.flags.f_contiguous else 'C'
    ii = np.flatnonzero(data.ravel(order))
    if not len(ii):
        return
    coord = np.array(np.unravel_index(ii, data.shape, order=order)).T
    low, high = coord.min(0), coord.max(0)
    box = tuple(slice(i, j+1) for i, j in zip(low, high))
    labels, count = label(data[box], np.ones((3, 3, 3), dtype='u1'))
    if count > 1:
        sizes = np.bincount(labels.ravel())[1:]
        # Discard isolated predictions. Do not silently truncate a split bone.
        if sizes.max() < .95*sizes.sum():
            return
        coord = np.array(np.nonzero(labels == 1+sizes.argmax())).T + low
    if (len(coord) < 50 or np.any(np.ptp(coord, axis=0) < 1) or np.any(coord.min(0) < 1) or
            np.any(coord.max(0) >= np.array(data.shape)-1)):
        return
    # The published masks are isotropic. Use the mid-face of the boundary
    # voxels (one half voxel on each side) instead of their centres.
    hull = coord[ConvexHull(coord).vertices]
    pts = (hull[:, None, :] + np.vstack((np.eye(3), -np.eye(3)))*.5).reshape(-1, 3)
    return nib.affines.apply_affine(image.affine, pts), len(coord)*abs(np.linalg.det(image.affine[:3,:3]))/1000


def diameter(p):
    return float(pdist(p[ConvexHull(p).vertices]).max())


def centre(p):
    return (p.max(0)+p.min(0))*.5


def scales(points, volumes):
    values = {}
    for key in ('sternum', 'sacrum'):
        if key in points:
            values[key] = diameter(points[key])
    for key in BOTH:
        left, right = (points.get(key+'_'+side) for side in ('left', 'right'))
        if left is None or right is None:
            continue
        values[key] = (diameter(left)+diameter(right))*.5
        if key == 'hip':
            values['pelvis_width'] = float(np.ptp(np.vstack([left, right])[:, 0]))
        elif key in GLUTEALS:
            values[key+'_volume'] = float(np.mean([volumes[key+'_'+side] for side in ('left','right')]))
    for n in RIBS:
        left, right = (points.get(f'rib_{side}_{n}') for side in ('left', 'right'))
        if left is None or right is None:
            continue
        values[f'rib_{n}_width'] = float(np.ptp(np.vstack([left, right])[:, 0]))
        if n == 6:
            values['rib_6_depth'] = float((np.ptp(left[:, 1])+np.ptp(right[:, 1]))*.5)
    for first, last in [('T1', 'T12'), ('L1', 'L5')]:
        a, b = (points.get('vertebrae_'+v) for v in [first, last])
        if a is not None and b is not None:
            values[first+'_'+last] = float(np.linalg.norm(centre(a)-centre(b)))
    return values


def femoral_head(points, side):
    # Fit the medial cap only. The greater trochanter can reach the same
    # height as the head and must not be included in the fitted sphere.
    v = points[points[:, 2] >= points[:, 2].max()-42]
    medial = v[:, 0] * (1 if side == 'left' else -1)
    cap = v[medial >= medial.max()-29]
    if len(cap) < 30:
        return
    def residual(s):
        return np.linalg.norm(cap-s[:3], axis=1) - s[3]
    fit = least_squares(residual, [*centre(cap), 22], loss='soft_l1')
    if fit.success and 15 <= fit.x[3] <= 35 and np.median(np.abs(fit.fun)) <= 2:
        return fit.x


def scan_head(path, side):
    img = nib.as_closest_canonical(nib.load(path))
    a = np.asarray(img.dataobj)
    z = np.flatnonzero(a.any(axis=(0, 1)))
    if not len(z) or z[-1] == a.shape[2]-1 or z[-1]-z[0] < 33:
        return
    lo = z[-1] - 33
    slab = a[:, :, lo:z[-1]+2]
    if slab[[0, -1]].any() or slab[:, [0, -1]].any():
        return
    v = marching_cubes(slab, level=.5)[0]
    return femoral_head(nib.affines.apply_affine(img.affine, v+[0, 0, lo]), side)


def hips(left, right):
    if left is None or right is None:
        return {}
    return {'hip_centres': float(np.linalg.norm(left[:3]-right[:3])),
            'head_diameter': float(left[3]+right[3])}


def hip_muscles(directory):
    # A cropped buttock can still have an intact slice at the hip centre.
    # Measure five adjacent 1.5 mm planes, averaging within side then case.
    areas, volumes = [], []
    for side in ('left', 'right'):
        muscle = mask_geometry(directory/f'iliopsoas_{side}.nii.gz')
        if muscle:
            volumes.append(muscle[1])
        head = scan_head(directory/f'femur_{side}.nii.gz', side)
        if head is None:
            continue
        img = nib.as_closest_canonical(nib.load(directory/f'gluteus_maximus_{side}.nii.gz'))
        z = round(nib.affines.apply_affine(np.linalg.inv(img.affine), head[:3])[2])
        if z < 3 or z >= img.shape[2]-3:
            continue
        slab = np.asarray(img.dataobj)[:, :, z-2:z+3]
        if slab[[0, -1]].any() or slab[:, [0, -1]].any() or not slab.any(axis=(0, 1)).all():
            continue
        areas.append(slab.sum()*np.prod(img.header.get_zooms()[:2])/500)
    return {k: float(np.mean(v)) for k, v in [('iliopsoas_volume', volumes),
            ('gluteus_maximus_area', areas)] if len(v) == 2}


def scan(directory):
    path = directory / 'scales-volume.json'
    if not path.exists():
        parts = {k: g for k in LABELS if (g := mask_geometry(directory/(k+'.nii.gz'))) is not None}
        path.write_text(json.dumps(scales({k: p for k, (p, v) in parts.items()},
                                          {k: v for k, (p, v) in parts.items()})), encoding='ascii')
    values = json.loads(path.read_text(encoding='ascii'))
    path = directory / 'centres.json'
    if not path.exists():
        heads = hips(*(scan_head(directory/f'femur_{s}.nii.gz', s) for s in ('left', 'right')))
        path.write_text(json.dumps(heads), encoding='ascii')
    values.update(json.loads(path.read_text(encoding='ascii')))
    path = directory / 'hip-muscles.json'
    if not path.exists():
        path.write_text(json.dumps(hip_muscles(directory)), encoding='ascii')
    values.update(json.loads(path.read_text(encoding='ascii')))
    return values


# Optional, *predicted* labels. These do not occur in the 117 v3 masks.
SECTIONS = {'pectoralis_major': ('T6', 1), 'latissimus_dorsi': ('T6', 7),
            'rectus_abdominis': ('L2', 3), 'quadratus_lumborum': ('L2', 21)}


def predicted(directory):
    out = {}
    for name, (level, right) in SECTIONS.items():
        path = directory / f'section-{level}.npz'
        if not path.exists():
            continue
        with np.load(path) as data:
            mask = data['mask']
        pair = [mask == i for i in (right, right+1)]
        if all(m.any() and not (m[[0, -1]].any() or m[:, [0, -1]].any()) for m in pair):
            out[name] = float(np.mean([m.sum() for m in pair])) * 1.5**2 / 100
    return out


def section_area(meshes, z, step=.5):
    """Axial union in cm². Cut triangles at Z, then apply the even/odd
    rule to scan lines. Count superimposed muscle heads only once.
    """
    pixels = set()
    for v, f in meshes:
        t = v[f]
        t = t[(t[:, :, 2].min(1) <= z) & (t[:, :, 2].max(1) > z)]
        if not len(t):
            continue
        q = np.roll(t, 1, axis=1)
        crosses = (t[:, :, 2] > z) != (q[:, :, 2] > z)
        a, b = t[crosses], q[crosses]
        ab = a+(b-a)*((z-a[:, 2])/(b[:, 2]-a[:, 2]))[:, None]
        start, end = ab[0::2, :2]/step, ab[1::2, :2]/step
        for i in range(int(np.floor(ab[:, 0].min()/step)), int(np.ceil(ab[:, 0].max()/step))):
            both = (start[:, 0] > i+.5) != (end[:, 0] > i+.5)
            a, d = start[both], end[both]-start[both]
            y = np.sort(a[:, 1]+d[:, 1]*(i+.5-a[:, 0])/d[:, 0])
            for lo, hi in np.ceil(y-.5).astype(int).reshape(-1, 2):
                pixels.update((i, j) for j in range(lo, hi))
    return len(pixels)*step**2/100


def geometry(name, directory):
    meshes = {}
    for p in json.loads((directory/(name+'.json')).read_text(encoding='utf8')):
        v, f = (np.array(p[k]).reshape(-1, 3) for k in ['vertices', 'indices'])
        meshes.setdefault(p['name'], []).append((v, f))
    return meshes


def pectorals(name):
    """Separate comparison at mid-T4 with arms lowered. Bilateral total."""
    meshes = geometry(name, CACHE/'ct-arms-down')
    z = centre(meshes['vertebrae_T4'][0][0])[2]
    return section_area([mesh for side in ('left', 'right') for part in ('major', 'minor')
                         for mesh in meshes['pectoralis_'+part+'_'+side]], z)


def character(name, directory=CACHE/'ct-geometry'):
    meshes = geometry(name, directory)
    vertices = {k: np.vstack([v for v, f in meshes[k]]) for k in LABELS}
    volumes = {}
    for label in [*GLUTEALS, 'iliopsoas']:
        for side in ('left','right'):
            key = label+'_'+side
            volumes[key] = 0.
            for v, f in meshes[key]:
                a, b, c = v[f.T]
                volumes[key] += abs(np.einsum('ij,ij->', a, np.cross(b,c)))/6000
    values = scales(vertices, volumes)
    heads = {s: femoral_head(meshes['femur_'+s][0][0], s) for s in ('left','right')}
    values.update(hips(*heads.values()))
    values['iliopsoas_volume'] = np.mean([volumes['iliopsoas_'+s] for s in heads])
    values['gluteus_maximus_area'] = np.mean([
        section_area(meshes['gluteus_maximus_'+s], head[2]+dz*1.5)
        for s, head in heads.items() for dz in range(-2, 3)])
    for key, (level, _) in SECTIONS.items():
        z = centre(vertices['vertebrae_'+level])[2]
        values[key] = float(np.mean([section_area(meshes[key+'_'+s], z) for s in ('left', 'right')]))
    return values


def distribution(values, key):
    valid = [r[key] for r in values if key in r]
    return [len(valid), *(np.percentile(valid, [10, 50, 90]) if valid else ['', '', ''])]


def compare(include_predictions=False, development=False):
    people = cohort()
    # The first 39, chosen before computing distributions, are for
    # calibration. Report the remainder separately. No scan IDs exported.
    samples = {'f': [[], []], 'm': [[], []]}
    for i, person in enumerate(people[:39] if development else people):
        path = ROOT / person['image_id']
        values = scan(path)
        if include_predictions and i < 16:
            values.update(predicted(path))
        samples[person['gender']][int(i >= 39)].append(values)
    models = {n: character(n) for n in ['BP3D', '女组参照', '男组参照', '均衡', '精瘦', '健美', '丰润', '修长', '壮实']}
    rows = [['指标','单位','来源','分组','对应预设值','校准组n','校准组P10','校准组中位数','校准组P90',
             '留出组n','留出组P10','留出组中位数','留出组P90',*models]]
    for key in models['BP3D']:
        extra = key in SECTIONS
        if extra and not include_predictions:
            continue
        source = '952预测 '+SECTIONS[key][0] if extra else 'CT v3'
        for gender, group in [('f', '女组参照'), ('m', '男组参照')]:
            unit = 'cm²' if extra or key.endswith('_area') else 'cm³' if key.endswith('_volume') else 'mm'
            row = [key, unit, source, gender, models[group][key],
                   *distribution(samples[gender][0], key), *distribution(samples[gender][1], key),
                   *[v[key] for v in models.values()]]
            rows.append([round(float(v), 2) if isinstance(v, (float, np.floating)) else v for v in row])
    return rows


def tissue_changes(rows):
    """Compare identical poses against the published (rounded) group medians."""
    old = {g: character(name, CACHE/'ct-before-tissue')
           for g, name in [('f', '女组参照'), ('m', '男组参照')]}
    for metrics in [('gluteus_medius_volume', 'gluteus_minimus_volume', 'iliopsoas_volume'),
                    ('gluteus_maximus_area',)]:
        errors = []
        for row in rows[1:]:
            key, gender, current, n, median = row[0], row[3], row[4], row[9], row[11]
            if key not in metrics or n < 5 or not median:
                continue
            before = round(float(old[gender][key]), 2)
            print(key, gender, before, '->', current, 'median', median, 'n', n)
            errors.append(100*np.abs(np.array([before, current])/median-1))
        if errors:
            print('Mean absolute relative error (%) over', len(errors), 'group measures',
                  np.round(np.mean(errors, axis=0), 2))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--predictions', action='store_true')
    parser.add_argument('--write', action='store_true')
    parser.add_argument('--development', action='store_true')
    parser.add_argument('--tissue', action='store_true', help='compare with ct-atlas.mjs --before-tissue')
    parser.add_argument('--thorax', action='store_true', help='also check the arms-down T4 slice')
    args = parser.parse_args()
    if args.development and args.tissue:
        parser.error('--tissue requires the held-out group')
    rows = compare(args.predictions, args.development)
    for row in rows:
        print(*row[:13])
    if args.tissue:
        tissue_changes(rows)
    if args.thorax:
        for name in ('BP3D', '女组参照', '男组参照'):
            print('T4 bilateral pectoral area (cm²)', name, round(pectorals(name), 2))
    if args.write:
        assert not args.development
        with open(PROJECT / 'docs/figure-ct.csv', 'w', encoding='utf-8-sig', newline='') as stream:
            csv.writer(stream, lineterminator='\n').writerows(rows)
