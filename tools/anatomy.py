"""Register and reduce an explicit set of BodyParts3D 4.0 and 3.0 meshes."""
import re
from collections import defaultdict
from zipfile import ZipFile

import numpy as np
from atlas_anchors import attachments
from atlas_fidelity import P95_MM, PEAK_MM, edge_defects, errors
from atlas_registration import Registration
from atlas_spec import ATTACHMENTS, DIGITS, catalogue
from pack import CACHE, Pack, verified

SHA256 = 'ac7d9ab0b3d75b4c75445f0f39e3782f309bbb321d2191f449773107ae504793'
V3_SHA256 = '5ca7f9c4e1663174dfedc8d5a4e8f7efdc7779fd3df307c2c85a4f768ccc5edc'
NAMES_SHA256 = '824a34ed939a53375037d0d68b88ad2b63b1f0ae15a585632af2a63c2ab2e4af'
NOTICE = ('BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. '
          '4.0 https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html '
          'BodyParts3D, Copyright© The Database Center for Life Science, licensed under CC BY 4.0. '
          '3.0 https://dbarchive.biosciencedbc.jp/data/bodyparts3d/20110915/ '
          'https://creativecommons.org/licenses/by/4.0/ '
          'Selected, registered, simplified, mirrored, rigged and posed in Paint Toolbox.')


def simplify(vertices, faces, budget):
    # Preserve the topology of thin sheets and tendons. Keep float32
    # coordinates: rounding a second time can collapse a valid triangle.
    import pymeshlab as ml
    if len(faces) <= budget:
        return vertices.astype('f4'), faces
    meshes = ml.MeshSet()
    meshes.add_mesh(ml.Mesh(vertex_matrix=vertices, face_matrix=faces.astype('i4')))
    meshes.meshing_decimation_quadric_edge_collapse(
        targetfacenum=budget, preservetopology=True, preservenormal=True)
    reduced = meshes.current_mesh()
    return reduced.vertex_matrix().astype('f4'), reduced.face_matrix().astype('i8')


def source_name(archive, number, earlier_names):
    if not number.startswith('FJ'):
        return number, earlier_names[number]
    with archive.open(f'isa_BP3D_4.0_obj_99/{number}.obj') as obj:
        header = obj.read(1024).decode()
    concept = re.search(r'^# Concept ID : (FMA\d+)$', header, re.M)[1]
    name = re.search(r'^# English name : (.+)$', header, re.M)[1].strip()
    return concept, name


def reduce_mesh(source, budget):
    # Never spend the triangle budget at the expense of a topology change
    # or a broken thin sheet. Test the actual precision sent to the browser.
    original = edge_defects(source[1])
    while True:
        v, f = mesh = simplify(*source, budget)
        if all(a <= b for a, b in zip(edge_defects(f), original)):
            forward, reverse, peak = errors(source, mesh)
            if max(forward, reverse) <= P95_MM and peak <= PEAK_MM:
                return mesh
        if budget >= len(source[1]):
            raise ValueError('Source cannot be represented at target precision')
        budget = int(budget*1.55)


def pack_atlas(registration, earlier_names):
    parts, vertices, indices = [], [], []
    fields = defaultdict(list)
    n, m = 0, 0
    for structure in catalogue():
        key = structure.id
        v, f = reduce_mesh(registration.mesh(key), structure.budget)
        concept, name = source_name(registration.archive, key, earlier_names)
        assert 'right' not in name.lower() and (not structure.paired or np.median(v[:, 0]) > 0), key
        assert re.fullmatch(r"[A-Za-z0-9 ,.'()/\-]+", name), name
        origin, insertion = structure.endpoints
        parts.append({
            'id': key, 'concept': concept, 'name': name, 'label': structure.label,
            'level': structure.level,
            'paired': structure.paired, 'tissue': structure.tissue,
            'origin': origin, 'insertion': insertion,
            'space': structure.space, 'soft': structure.soft,
            'from': n, 'count': len(v), 'index': m, 'n': f.size
        })
        assert 0 < len(v) < 65535 and np.isfinite(v).all()
        vertices.append(v)
        indices.append(f)
        for field, values in registration.weights(structure, v).items():
            assert len(values) == len(v) and values.min() >= 0 and values.max() <= 1
            fields[field].append(np.rint(255*values))
        n += len(v)
        m += f.size
    ids = {p['id'] for p in parts}
    assert len(ids) == len(parts) and ATTACHMENTS.keys() <= ids
    for part in parts:
        assert {site['target'] for site in part['origin']+part['insertion']} <= ids - {part['id']}
    pack = Pack()
    attachments(pack, parts, vertices, indices)
    eye = registration.mesh('FJ1317')[0].mean(axis=0).round(2).tolist()
    pack.header.update(parts=parts, credit=NOTICE, profile=registration.profile(), eye=eye,
                       digits=[registration.joints(row) for row in DIGITS])
    pack.put('points', np.concatenate(vertices), 'f4')
    pack.put('faces', np.concatenate(indices), 'u2')
    for field, arrays in fields.items():
        pack.put(field, np.concatenate(arrays), 'u1')
    print(len(parts), 'source parts,', n, 'vertices,', m//3, 'triangles')
    return pack


if __name__ == '__main__':
    directory = CACHE / 'bp3d'
    names = verified(directory / '20110915.txt', NAMES_SHA256).read_text(encoding='utf8')
    earlier_names = dict(line.split('\t') for line in names.splitlines()[1:])
    with (ZipFile(verified(directory / 'atlas.zip', SHA256)) as source,
          ZipFile(verified(directory / 'v3.zip', V3_SHA256)) as earlier):
        registration = Registration(source, earlier)
        registration.check()
        pack_atlas(registration, earlier_names).save('anatomy', NOTICE)
