"""Map the 2011 atlas to the 2013 atlas in millimetres, before rigging.

The two releases share a reference subject but not identical coordinates.
Only corresponding *structures* are known, not corresponding vertices.
"""
from functools import lru_cache
import re

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
from scipy.spatial.distance import cdist

from atlas_spec import CLAVICLE, LINEA, RECTUS, SCAPULA, catalogue, targets

# (3.0 FMA, 4.0 FJ). Midline, left bones and left muscles, from pelvis to skull.
LANDMARKS = [
    (16202, 3393), (16587, 3288), (13072, 3157), (13076, 3168),
    (8534, 3227), (8472, 3225), (8256, 3234), (8148, 3231), (7987, 3228),
    (7486, 3290), (7487, 3178), (7488, 3153), (8275, 3255), (8167, 3248),
    (13323, 3237), (23131, 3262), (13376, '1456M'), (34691, '1447M'),
    (45875, '1446M'), (32552, '1507M'), (33585, '1554M'), (33587, '1521M'),
    (13409, 1573), (52734, 3200), (52739, 3281), (52748, 3289), (53650, 3269)
]
CHECKS = [
    (13396, 3279), (13074, 3162), (52893, 3287), (13337, '1452M'),
    (13399, '1459M'), (79980, '1464M'), (33583, '1520M')
]
# Further structures reserved until the registration approach was fixed.
EXTRA_CHECKS = [(13391, 1571), (22323, '1422M'), (22343, '1431M'),
                (8012, 3229), (8310, 3235), (8532, 3226)]


def parse_obj(archive, key):
    if key.startswith('FJ'):
        text = archive.read(f'isa_BP3D_4.0_obj_99/{key}.obj').decode()
        assert 'dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html' in text
        assert f'File ID : {key}\n' in text
    else:
        text = archive.read(f'BodyParts3D_3.0_obj_99/{key}.obj').decode()
        assert 'BodyParts3D' in text[:100]
    # OBJ v and f records only. Convert Z-up to Y-up, keeping handedness.
    rows = '\n'.join(re.findall(r'^v (.*)$', text, re.M))
    vertices = np.fromstring(rows, sep=' ').reshape(-1, 3)
    lines = '\n'.join(re.findall(r'^f (.*)$', text, re.M))
    faces = np.fromstring(re.sub(r'//\d+', '', lines), sep=' ', dtype='i8').reshape(-1, 3)-1
    assert faces.min() >= 0 and faces.max() < len(vertices)
    # OBJ normal seams duplicate position records. Restore topology *within*
    # each source object before computing components or collapsing edges.
    # Exact equality only. Never join neighbouring sheets or different parts.
    vertices, inverse = np.unique(vertices, axis=0, return_inverse=True)
    return vertices[:, [0, 2, 1]] * [1, 1, -1], inverse[faces]


def remove_debris(vertices, faces, stats=None):
    # Both archives contain disconnected specks. Drop sub-mm² islands
    # before fitting. Use area, not a vertex count:
    # the small facial muscles have sparsely sampled but important sheets.
    edges = (faces.ravel(), np.roll(faces, 1, axis=1).ravel())
    n = len(vertices)
    graph = coo_matrix((np.ones(faces.size, dtype='u1'), edges), shape=(n, n))
    _, labels = connected_components(graph, directed=False)
    a, b, c = vertices[faces.T]
    areas = np.linalg.norm(np.cross(b-a, c-a), axis=1)*.5
    totals = np.bincount(labels[faces[:, 0]], weights=areas, minlength=labels.max()+1)
    keep = totals[labels] >= 1
    assert keep.any()
    if stats is not None:
        stats.update(faces=len(faces), area=areas.sum(), dropped=areas[~keep[faces[:, 0]]].sum())
    return vertices[keep], (keep.cumsum()-1)[faces[keep[faces[:, 0]]]]


def centre(vertices):
    return (vertices.min(0)+vertices.max(0)) * .5


def smooth(t):
    t = np.clip(t, 0, 1)
    return t*t*(3-2*t)


class Registration:
    def __init__(self, archive, earlier):
        self.archive = archive
        self.earlier = earlier
        self.statistics = {}
        old, current = [], []
        for a, b in LANDMARKS:
            src, target = self.pair(a, b)
            old.append(centre(src))
            current.append(centre(target))
        # A mobile abdominal wall cannot be registered from pelvis and
        # vertebrae alone. Sample the midline seam at homologous levels.
        for points, marks in zip(self.pair(11336, 1448), (old, current)):
            for y in np.linspace(points[:, 1].min(), points[:, 1].max(), 11):
                depth = np.median(points[np.abs(points[:, 1]-y) < 20, 2])
                marks.append([0, y, depth])
        self.locations = np.array(old)
        self.offsets = np.array(current) - self.locations

    def pair(self, a, b):
        return parse_obj(self.earlier, f'FMA{a}')[0], parse_obj(self.archive, f'FJ{b}')[0]

    def align(self, points):
        # Normalized local shifts, bounded by observed landmark shifts.
        weights = (1+cdist(points, self.locations, 'sqeuclidean')/45**2)**-2.5
        return points + (weights @ self.offsets)/weights.sum(axis=1, keepdims=True)

    @lru_cache(maxsize=40)
    def mesh(self, key):
        stats = self.statistics[key] = {}
        if key.startswith('FJ'):
            return remove_debris(*parse_obj(self.archive, key), stats=stats)
        vertices, faces = remove_debris(*parse_obj(self.earlier, key), stats=stats)
        points = self.align(vertices)
        if key != 'FMA46841':  # orbicularis oris is a single midline structure
            assert points[:, 0].min() > -4
            points[:, 0] = np.maximum(.2, points[:, 0])
        return points, faces

    def weights(self, structure, points):
        """Approximate transfer of motion near the declared endpoints.

        The endpoints live in the catalogue. Region gates disambiguate
        incidental contacts. All distances here are rig choices in mm.
        """
        key, space = structure.id, structure.space
        origin, insertion = targets(key)
        vertices = self.mesh(key)[0]
        x, y, z = vertices.T
        mobile, base, collar, sheath = np.zeros((4, len(points)))

        def field(targets, width, where=slice(None), margin=3):
            candidates = vertices[where]
            bones = np.vstack([self.mesh(target)[0] for target in targets])
            distance = cKDTree(bones).query(candidates)[0]
            assert distance.min() < 12, (key, targets, distance.min())
            patch = candidates[distance <= distance.min()+margin]
            d = cKDTree(patch).query(points)[0]
            return smooth((width-d)/(width-margin-1))

        if space in ('pec', 'lat'):
            mobile = field(insertion, 119 if space == 'pec' else 107, (y < 1300) & (x > 148))
        elif space == 'pecMinor':
            mobile = field(insertion, 123, (y > 1300) & (z > 70))
        elif space == 'serratus':
            mobile = field(insertion, 85, z < 47)
        elif space == 'subclavian':
            mobile = field(insertion, 47, x > 58)
        elif structure.label == '斜方肌':
            mobile, collar = self.trapezius(points)
        elif space == 'trap':
            mobile = field(insertion, 63, x > 46)
        elif structure.label == '肩胛舌骨肌':
            mobile = field(origin, 69, x > 74)
        elif structure.label == '胸锁乳突肌':
            mobile = field([CLAVICLE], 44, (x > 31) & (y < 1347))
        elif structure.label == '颈阔肌':
            # The superficial fascia drapes over the clavicle. This is a
            # proximity constraint, not a bony origin or insertion.
            mobile = field([CLAVICLE], 52, y < 1365)
        elif space in ('cuff', 'deltoid'):
            mobile = field(insertion, 65, x > 150) if space == 'cuff' else field(insertion, 143, y < 1240)

        if space == 'wall':
            # One spatial field shared by the rectus, linea and both
            # sheets. Fade to zero at the actual pubic and costal anchors.
            ends = [t for end in targets(RECTUS) for t in end]
            anchors = np.vstack([self.mesh(key)[0] for key in ends])
            d = cKDTree(anchors).query(points)[0]
            base = smooth((80-d)/76)
            if LINEA in insertion:
                # Colour cue only. The atlas does not label the transition
                # from muscle to aponeurosis within these continuous meshes.
                distance = cKDTree(self.mesh(RECTUS)[0]).query(points)[0]
                sheath = smooth((18-distance)/13)
        elif space == 'pec' and CLAVICLE in origin:
            base = field(origin, 32, x < 92, 2.5)
        elif space == 'pec' and len(origin) > 1:
            base = field(origin, 21, margin=2.5)
        elif space == 'pecMinor':
            base = field(origin, 29, margin=2.5)
        elif structure.label == '大圆肌':
            base = field(origin, 40, margin=2.5)
        if space in ('pec', 'pecMinor'):
            mobile *= 1-base
            assert mobile.max() == 1
        return dict(attachment=mobile, baseWeight=base, collar=collar, sheath=sheath)

    def trapezius(self, points):
        # Share one field across the three adjacent pieces. A switch at
        # their boundaries would tear the muscle when the clavicle rolls.
        def distance(bone):
            tree = cKDTree(self.mesh(bone)[0])
            patches = []
            for part in catalogue():
                if part.label == '斜方肌' and bone in targets(part.id)[1]:
                    v = self.mesh(part.id)[0]
                    v = v[v[:, 0] > 46]
                    d = tree.query(v)[0]
                    patches.append(v[d <= d.min()+3])
            return cKDTree(np.vstack(patches)).query(points)[0]

        a, b = distance(SCAPULA), distance(CLAVICLE)
        mobile = smooth((119-np.minimum(a, b))/115)*smooth((points[:, 0]-8)/67)
        collar = smooth(.5+(a-b)/38)
        return mobile, collar

    def joints(self, ids):
        # Average the opposing articular surfaces. For the unpaired ends
        # use a cap along the principal axis, even on a flexed fingertip.
        def cap(pts, sign):
            axis = np.linalg.svd(pts-pts.mean(0), full_matrices=False)[2][0]
            d = pts @ axis * np.sign(axis[1])*sign
            return pts[d > np.quantile(d, .91)].mean(0)

        bones = [self.mesh(f'FJ{key}')[0] for key in ids]
        points = [cap(bones[0], 1)]
        for a, b in zip(bones, bones[1:]):
            d, i = cKDTree(b).query(a)
            mask = d < d.min()+2.5
            points.append(.5*(a[mask]+b[i[mask]]).mean(0))
        points.append(cap(bones[-1], -1))
        return np.array(points).round(2).tolist()

    def profile(self):
        # Match the sagittal envelope independently of shoulder width.
        # The central band excludes arms. Retain just two statistics per
        # station, not the reference skin mesh.
        skin = self.mesh('FJ2810')[0]
        profile = []
        for y in range(670, 1391, 10):
            band = skin[(np.abs(skin[:, 1]-y)<13) & (np.abs(skin[:, 0])<112)]
            profile.append([y, *np.percentile(band[:, 2], [1, 99])])
        return np.array(profile).round(2).tolist()

    def check(self):
        # Correspondences excluded from fitting. This is a cross-release
        # consistency check, not an independent validation of human anatomy.
        def distance(a, b):
            return np.mean([cKDTree(x).query(y)[0].mean() for x, y in ((a, b), (b, a))])

        rows = []
        for a, b in CHECKS + EXTRA_CHECKS:
            src, target = self.pair(a, b)
            before, after = distance(src, target), distance(self.align(src), target)
            print(f'FMA{a} / FJ{b}   {before:.2f} -> {after:.2f} mm')
            rows.append([before, after])
        before, after = np.mean(rows, axis=0)
        print(f'Mean bidirectional nearest-vertex distance   {before:.2f} -> {after:.2f} mm')
        assert after < before
