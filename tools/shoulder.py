"""Fit scapulothoracic rotation and humeral-head travel, or evaluate the JS rig.

Source: K. Aliaj, H. B. Henninger, H. Sulkar and C. Kolz, University of Utah.
Biplane fluoroscopy derived humerus and scapula kinematics during arm elevation
and rotation, https://doi.org/10.5281/zenodo.7542486 (CC BY 4.0).
Only fitted coefficients enter the application. No subject files are shipped.
"""
import argparse
import json
import subprocess
from zipfile import ZipFile

import numpy as np
from scipy.spatial.transform import Rotation

from pack import CACHE, ROOT, verified

DIGEST = '0678d9b6eb2bc2656bf5609587bb160bf5701def38e037c9da0180e1c10d8af8'
# Two women and two men in each age stratum. Never split by frame or activity.
HOLDOUT = {2, 3, 7, 10}


def trials(archive, held_out):
    def read(path):
        with archive.open(path + '.csv') as stream:
            return np.loadtxt(stream, delimiter=',', skiprows=1, ndmin=2)

    def rotation(rows):
        return Rotation.from_quat(rows[:, [-3, -2, -1, -4]])

    for path in sorted(archive.namelist()):
        suffix = '_humerus_biplane_avgSmooth.csv'
        if not path.endswith(suffix):
            continue
        name, trial = path.split('/')[1:3]
        activity = trial.split('_')[2]
        if activity not in ('CA', 'SA', 'FE') or (int(name.split('_')[1]) in HOLDOUT) != held_out:
            continue
        base = path.removesuffix(suffix)
        transform = read(f'database/{name}/Static/{name}_F_T_V')[0]
        vicon = Rotation.from_quat(transform[[1, 2, 3, 0]])
        start, end = read(base + '_vicon_endpts')[0].astype(int)
        humerus = read(base + '_humerus_biplane_avgSmooth')
        scapula = read(base + '_scapula_biplane_avgSmooth')
        common, i, j = np.intersect1d(humerus[:, 0], scapula[:, 0], return_indices=True)
        # Camera frames are 1-based and can be missing at either end.
        torso = read(base + '_torso')[start-1:end][common.astype(int)-1]
        offset = vicon.apply(torso[:, :3]) + transform[4:]
        inverse = (vicon * rotation(torso)).inv()
        arm = inverse * rotation(humerus[i])
        blade = inverse * rotation(scapula[j])
        head = inverse.apply(humerus[i, 1:4] - offset)
        # ISB right side: X anterior, Y superior, Z lateral. The local +Y of
        # the humerus points from elbow to head. No Euler extraction at poles.
        direction = -arm.apply([0, 1, 0])
        elevation = np.degrees(np.arccos(np.clip(-direction[:, 1], -1, 1)))
        up = elevation[:elevation.argmax()+1]
        initial = int(up.argmin())
        # Each reach gets one frame per 5 degrees on the way up, independent
        # of movement speed. Stop at 155 degrees or the actual maximum.
        targets = np.arange(15, 156, 5)
        idx = [initial] + [initial + np.argmin(abs(up[initial:]-level)) for level in targets
                           if up[initial]+1 < level <= up.max()+.5]
        yield (name[:7], activity, direction[idx], (blade[idx]*blade[initial].inv()),
               (head[idx]-head[initial])/head[initial, 2])


def features(unit):
    angle = np.degrees(np.arccos(np.clip(-unit[:, 1], -1, 1)))
    t = np.maximum(angle-10, 0)/140
    plane = np.clip(np.arctan2(unit[:, 0], unit[:, 2]), 0, np.pi/2)
    lateral = np.cos(2*plane)*np.sin(t*np.pi*140/170)
    return np.c_[t, t**2, t**3, lateral, lateral*(t-.5)]


def fit(training):
    x, y = [], []
    for _, _, direction, delta, travel in training:
        design = features(direction)
        x.extend(design[1:]-design[0])
        y.extend(np.c_[delta.as_rotvec(degrees=True), travel*170][1:])
    assert len(training) == 36 and len({row[0] for row in training}) == 12
    coef = np.linalg.lstsq(x, y, rcond=None)[0].round(5)
    print('Fit:', len(training), 'trials,', len(x), 'positions')
    path = ROOT / 'src' / 'figure' / 'shoulder-fit.mjs'
    notice = ('// Generated with python tools/shoulder.py --fit. Rotation vector (degrees), then travel\n'
              '// (mm per 170 mm half-width). Both in the ISB thorax frame, ordered front/up/right.\n'
              "export const shoulderCredit = 'Shoulder motion fitted from K. Aliaj, H. B. Henninger, "
              "H. Sulkar & C. Kolz, University of Utah (2021). '+\n"
              "  'Biplane fluoroscopy derived humerus and scapula kinematics during arm elevation and rotation. '+\n"
              "  'https://doi.org/10.5281/zenodo.7542486 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/'\n")
    rows = ',\n'.join('  '+json.dumps(row) for row in coef.tolist())
    path.write_text(notice + 'export const coefficients = [\n' + rows + '\n]\n', encoding='utf8', newline='\n')


def evaluate(test):
    # Exercise the shipped code, including the actual shoulder pivot and
    # clavicle-length constraint. Keep rotation and distance errors separate.
    assert len(test) == 24 and len({row[0] for row in test}) == 8
    request = [direction.tolist() for _, _, direction, _, _ in test]
    result = subprocess.run(['node', 'tools/shoulder-check.mjs'], input=json.dumps(request),
                            text=True, capture_output=True, check=True, cwd=ROOT)
    output = json.loads(result.stdout)
    assert len(output) == len(test)
    metrics = []
    for (_, activity, direction, truth, travel), trial in zip(test, output):
        results = []
        for key in ('original', 'current'):
            data = np.asarray(trial[key])
            assert data.shape == (len(direction), 7)
            measured = Rotation.from_quat(data[:, :4])
            predicted = measured[1:] * measured[0].inv()
            errors = np.degrees((predicted * truth[1:].inv()).magnitude())
            shift = data[1:, 4:] - data[0, 4:] - travel[1:]
            results.extend([errors, np.linalg.norm(shift, axis=1)*170])
        metrics.append((activity, np.column_stack(results)))
    print('Held out: 8 participants, 24 trials. Mean over samples, 95th percentile.')
    print('Columns: old rotation (deg), old travel (mm/170), new rotation (deg), new travel (mm/170)')
    for group in ('CA', 'SA', 'FE', 'all'):
        rows = np.concatenate([r for act, r in metrics if group in (act, 'all')])
        assert np.isfinite(rows).all()
        print(group, len(rows), 'mean', rows.mean(0).round(2), 'p95', np.percentile(rows, 95, axis=0).round(2))
    people = np.asarray([r.mean(0) for _, r in metrics]).reshape(8, 3, 4).mean(1)
    print('Participants with lower mean errors (rotation, travel):',
          (people[:, 2:] < people[:, :2]).sum(0), 'of 8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fit', action='store_true', help='rebuild coefficients using only the training split')
    args = parser.parse_args()
    with ZipFile(verified(CACHE / 'shoulder.zip', DIGEST)) as source:
        if args.fit:
            fit(list(trials(source, False)))
        else:
            evaluate(list(trials(source, True)))
