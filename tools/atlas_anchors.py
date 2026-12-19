"""Sparse muscle attachments in the coordinates of individual atlas bones.

The catalogue states *which* structures are connected. Only near-contact
between those structures is used to infer an approximate footprint. A nearby
unrelated bone cannot acquire an attachment. All distances here are in mm.
"""
import numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import splu
from scipy.spatial import cKDTree


def basis(points):
    # Four widely spaced samples define the three directions of a bone.
    indices = [np.linalg.norm(points-points.mean(0), axis=1).argmax().item()]
    residual = points.astype(float) - points[indices[0]]
    for _ in range(3):
        index = np.linalg.norm(residual, axis=1).argmax().item()
        indices.append(index)
        axis = residual[index] / np.linalg.norm(residual[index])
        residual -= np.outer(residual @ axis, axis)
    return indices


def interpolation(points, faces, controls, length):
    """Extend anchor displacements across a mesh, leaving its belly free.

    Minimise squared surface Laplacian plus a penalty for displacement
    from ordinary skinning. Build once in mm, never solve in the viewer.
    """
    n = len(points)
    a, b, c = faces.T
    twice_area = np.linalg.norm(np.cross(points[b]-points[a], points[c]-points[a]), axis=1)
    mass = np.bincount(faces.ravel(), weights=np.repeat(twice_area/6, 3), minlength=n)
    # Positive cotangent edge weights, lumped vertex area.
    i, j, k = (np.roll(faces, -s, axis=1).ravel() for s in range(3))
    cot = ((points[i]-points[k])*(points[j]-points[k])).sum(1)/np.repeat(twice_area, 3)
    edges = coo_matrix((cot/2, (i, j)), shape=(n, n)).tocsr()
    edges = (edges+edges.T).maximum(0)
    lap = diags(np.asarray(edges.sum(1)).ravel()) - edges
    energy = lap.T @ diags(1/mass) @ lap + diags(mass/length**4)
    free = np.setdiff1d(np.arange(n), controls)
    weights = np.zeros((n, len(controls)))
    weights[controls, np.arange(len(controls))] = 1
    if len(free):
        solve = splu(energy[free, :][:, free].tocsc())
        weights[free] = solve.solve(-energy[free, :][:, controls].toarray())
    # Clip overshoot from the unconstrained solution before quantisation.
    weights = weights.clip(0, 1)
    weights /= np.maximum(1, weights.sum(1, keepdims=True))
    # Quantise cumulative weights to keep the row sum within one byte.
    return np.diff(np.rint(255*weights.cumsum(1)), axis=1, prepend=0)


def attachments(pack, parts, meshes, faces):
    lookup = {p['id']: (p, v) for p, v in zip(parts, meshes, strict=True)}
    vertex, neighbour = [], []
    sample, handle, strength = [], [], []
    for (part, points), triangles in zip(lookup.values(), faces, strict=True):
        if part['space'] not in ('hip', 'thighMuscle', 'lowerLeg', 'forearm', 'upperArm'):
            continue
        candidates = {}
        for site in part['origin'] + part['insertion']:
            key = site['target']
            target, bone = lookup[key]
            if target['tissue'] != 'bone':
                continue
            distance, nearest = cKDTree(bone).query(points)
            if 'search' in site:
                axis, low, high = site['search']
                coordinate = bone[nearest, 'xyz'.index(axis)]
                distance[(coordinate < low) | (coordinate > high)] = np.inf
                assert distance.min() <= 8, (part['id'], site)
            if distance.min() > 8:
                continue  # no direct evidence, e.g. an intervening tendon
            for i in np.flatnonzero(distance <= distance.min()+2.5):
                if i not in candidates or distance[i] < candidates[i][0]:
                    candidates[i] = distance[i], key, nearest[i]
        if not candidates:
            continue
        first = len(vertex)
        for key in sorted(set(k for _, k, _ in candidates.values())):
            target, bone = lookup[key]
            if 'basis' not in target:
                target['basis'] = basis(bone)
            region = [(i, j) for i, (_, k, j) in candidates.items() if k == key]
            part.setdefault('anchors', []).append(dict(id=key, start=len(vertex), count=len(region)))
            for i, j in region:
                vertex.append(i)
                neighbour.append(j)
        # A twist is already distributed along the arm by the skinning
        # frames. Transfer bone motion locally there. On the longer leg
        # muscles allow it to spread over a fraction of their span.
        length = 8 if part['space'] in ('forearm', 'upperArm') else np.clip(np.ptp(points[:, 1])*.1, 8, 45)
        values = interpolation(points.astype(float), triangles, vertex[first:], length)
        i, j = np.nonzero(values)
        part['field'] = dict(start=len(sample), count=len(i))
        sample.extend(i)
        handle.extend(first+j)
        strength.extend(values[i, j])
    assert len(vertex) < 65536
    pack.put('muscleVertex', vertex, 'u2')
    pack.put('boneVertex', neighbour, 'u2')
    pack.put('sample', sample, 'u2')
    pack.put('handle', handle, 'u2')
    pack.put('influence', strength, 'u1')
