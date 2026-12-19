"""Check the shipped meshes, not a second run of the reducer.

Distances are *after* 3.0 -> 4.0 registration and before character fitting.
For each direction, sample both vertices and triangle centres and measure
unsigned point-to-triangle distance. These are neither scan errors nor a
bound on all points of a mesh. Run from the repository root.
"""
import argparse
import base64
import csv
import gzip
import io
import json
import re
from zipfile import ZipFile

import numpy as np

from anatomy import NAMES_SHA256, SHA256, V3_SHA256, source_name
from atlas_fidelity import P95_MM, PEAK_MM, edge_defects, errors
from atlas_registration import Registration
from atlas_spec import catalogue
from pack import CACHE, DEST, ROOT, verified


def read_bundle():
    script = (DEST / 'anatomy.js').read_text(encoding='utf8')
    encoded = re.search(r'globalThis\.paintFigure_anatomy="([A-Za-z0-9+/=]+)"', script)[1]
    raw = gzip.decompress(base64.b64decode(encoded, validate=True))
    offset = 4 + int.from_bytes(raw[:4], 'little')
    meta = json.loads(raw[4:offset])
    for name, (dtype, start, count) in meta.pop('arrays').items():
        meta[name] = np.frombuffer(raw, dtype='<'+dtype, offset=offset+start, count=count)
    return meta


def check_anchors(data):
    parts = {p['id']: p for p in data['parts']}
    samples = handles = 0
    for p in parts.values():
        first = handles
        for anchor in p.get('anchors', []):
            assert anchor['id'] in {t['target'] for t in p['origin']+p['insertion']}
            bone = parts[anchor['id']]
            assert bone['tissue'] == 'bone' and len(set(bone['basis'])) == 4
            assert anchor['start'] == handles
            handles += anchor['count']
            assert data['boneVertex'][anchor['start']:handles].max() < bone['count']
        if first == handles:
            assert 'field' not in p
            continue
        vertices = data['muscleVertex'][first:handles]
        assert vertices.max() < p['count'] and len(np.unique(vertices)) == len(vertices)
        field = p['field']
        assert field['start'] == samples
        samples += field['count']
        section = slice(field['start'], samples)
        i, j, w = (data[k][section] for k in ('sample', 'handle', 'influence'))
        assert i.max() < p['count'] and first <= j.min() and j.max() < handles
        assert np.bincount(i, weights=w).max() <= 255
        # Each anchor copies exactly its own bone displacement.
        at = np.isin(i, vertices)
        assert np.all(w[at] == 255) and np.array_equal(vertices[j[at]-first], i[at])
        assert at.sum() == len(vertices)
    assert samples == len(data['sample']) == len(data['handle']) == len(data['influence'])
    assert handles == len(data['boneVertex']) == len(data['muscleVertex'])
    print(handles, 'bone anchors and', samples, 'interpolation coefficients checked')


def check(registration, names):
    data = read_bundle()
    check_anchors(data)
    vertices = data['points'].reshape(-1, 3).astype('f8')
    rows = []
    n = m = 0
    seen = set()
    for record, p in zip(catalogue(), data['parts'], strict=True):
        key, label, name, concept = p['id'], p['label'], p['name'], p['concept']
        start, size, offset, count = p['from'], p['count'], p['index'], p['n']
        assert (key, label, p['tissue'], p['paired'], p['soft'], p['space']) == (
            record.id, record.label, record.tissue, record.paired, record.soft, record.space)
        assert (p['origin'], p['insertion']) == record.endpoints
        assert p['level'] == record.level
        assert key not in seen and start == n and offset == m
        seen.add(key)
        assert source_name(registration.archive, key, names) == (concept, name)
        v = vertices[start:start+size]
        f = data['faces'][offset:offset+count].reshape(-1, 3)
        assert len(v) == size and f.min() == 0 and f.max() < size
        assert len(np.unique(f)) == size
        a, b, c = v[f.T]
        assert np.all(np.any(np.cross(b-a, c-a), axis=1)), key
        source = registration.mesh(key)
        orig, packed = edge_defects(source[1]), edge_defects(f)
        assert all(x <= y for x, y in zip(packed, orig)), (key, orig, packed)
        stats = registration.statistics[key]
        removed = 100*stats['dropped']/stats['area']
        forward, reverse, peak = errors(source, (v, f))
        assert max(forward, reverse) <= P95_MM and peak <= PEAK_MM, (key, forward, reverse, peak)
        version = '4.0' if key.startswith('FJ') else '3.0'
        contacts = ' '.join(a['id'] for a in p.get('anchors', []))
        sites = p['origin']+p['insertion']
        regions = ' '.join(s['target']+' '+' '.join(map(str, s['search'])) for s in sites if 'search' in s)
        origin, insertion = (' '.join((s['target']+' '+s['landmark']).strip() for s in row)
                             for row in record.endpoints)
        rows.append([label, '肌肉等' if p['soft'] else '骨骼等', '左侧镜像到右侧' if p['paired'] else '不镜像',
                     version, key, concept, name, stats['faces'], round(removed, 4), len(source[1]), len(f),
                     p['tissue'], origin, insertion, *orig, *packed,
                     p['level'], contacts, regions, round(forward, 3), round(reverse, 3), round(peak, 3)])
        n += size
        m += count
        if len(rows) % 50 == 0:
            print(len(rows), 'source meshes checked')
    assert n == len(vertices)
    assert all(len(data[k]) == n for k in ('attachment', 'collar', 'baseWeight', 'sheath'))
    assert m == len(data['faces'])
    return rows


def report(rows):
    print(len(rows), 'sources, triangle count', sum(r[7] for r in rows),
          '-> after filtering', sum(r[9] for r in rows), '-> packed', sum(r[10] for r in rows))
    lost = max(rows, key=lambda r:r[8])
    print('Largest removed area (%):', lost[0], lost[4], lost[8])
    print('Boundary, non-manifold and reversed edges, source then packed:',
          np.sum([r[14:20] for r in rows], axis=0))
    ranking = sorted(rows, key=lambda row: max(row[-3:-1]), reverse=True)
    print('Larger of the two p95s (mm), median across parts:', np.median([max(r[-3:-1]) for r in rows]))
    for row in ranking:
        if row[0] in ('胸大肌', '胸小肌', '背阔肌', '腹直肌', '腹内斜肌', '腹横肌') or row in ranking[:5]:
            print(row[4], row[0], 'forward p95, reverse p95, sampled max (mm)', *row[-3:])
    worst = max(rows, key=lambda r: r[-1])
    print('Largest sampled error (mm):', worst[0], worst[4], worst[-1])
    csv_file = io.StringIO()
    writer = csv.writer(csv_file, lineterminator='\n')
    writer.writerow(['显示分组', '图层', '镜像', 'BodyParts3D版本', '文件编号', '概念编号', '原始英文名',
                     '原件三角形', '剔除碎片面积百分比', '过滤后三角形', '打包后三角形',
                     '组织类型', '已记录起点', '已记录止点', '原件敞边', '原件多面共边', '原件绕序冲突',
                     '打包敞边', '打包多面共边', '打包绕序冲突',
                     '解剖序号', '通用骨面绑定目标', '附着搜索区间估计（左侧图谱毫米）',
                     '过滤配准后到包P95毫米', '包到过滤配准后P95毫米', '双向抽样最大毫米'])
    writer.writerows(rows)
    return csv_file.getvalue()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='update the checked-in catalogue')
    args = parser.parse_args()
    folder = CACHE / 'bp3d'
    text = verified(folder / '20110915.txt', NAMES_SHA256).read_text(encoding='utf8')
    with (ZipFile(verified(folder / 'atlas.zip', SHA256)) as current,
          ZipFile(verified(folder / 'v3.zip', V3_SHA256)) as earlier):
        result = report(check(Registration(current, earlier),
                              dict(line.split('\t') for line in text.splitlines()[1:])))
    output = ROOT / 'docs' / 'figure-atlas.csv'
    if args.write:
        output.write_text(result, encoding='utf-8-sig', newline='\n')
    else:
        assert output.read_text(encoding='utf-8-sig') == result, 'Catalogue differs from the shipped data'
        print('Catalogue matches the shipped data')
