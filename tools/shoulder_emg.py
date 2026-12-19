"""Numerical subset of Lavaill, QUT (2025), doi:10.5281/zenodo.15645794.
Read only the processed TRC/MOT pairs and the directory. Never extract zip paths.
The local cache has no role in the viewer. By default, analyse offline.
"""
import argparse
import io
import json
from pathlib import Path
import re
import struct
import time
import zipfile
import zlib

import numpy as np

CACHE = Path(__file__).resolve().parents[1] / '.cache' / 'shoulder-emg'
BASE = 'https://zenodo.org/api/records/15645794/files/'
# First five archives and first twelve available paired trials. Trial order was
# randomized. Do not impute the external load from EMG amplitude.
SIZES = dict(H001=5277772016, H002=3811869518, H003=3528306820,
             H004=4296395779, H005=879252068)
TAIL = 700000


def download(url, total, start, end):
    import requests
    if not (0 <= start < end <= total and end-start < 4_000_000):
        raise ValueError('unexpected archive range')
    for attempt in range(4):
        try:
            with requests.get(url, headers={'Range': f'bytes={start}-{end-1}',
                               'Accept-Encoding': 'identity'}, stream=True, timeout=35) as r:
                r.raise_for_status()
                if r.status_code != 206 or r.headers['Content-Range'] != f'bytes {start}-{end-1}/{total}':
                    raise ValueError('server did not return the requested range')
                data = r.content
                if len(data) != end-start:
                    raise IOError('short read')
                return data
        except (requests.RequestException, OSError) as error:
            if attempt == 3:
                raise
            print('retry', type(error).__name__, flush=True)
            time.sleep(5*(attempt+1))


def pairs(name, fetch):
    total = SIZES[name]
    cache = CACHE / name

    def read(key, start, end):
        path = cache / key
        if not path.exists():
            if not fetch:
                raise FileNotFoundError('First download with --fetch')
            data = download(BASE+name+'.zip/content', total, start, end)
            cache.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
        return path.read_bytes()

    def contents(entry):
        start = entry.header_offset + total - TAIL
        data = read(str(start), start, min(total, start+entry.compress_size+1024))
        if not data.startswith(b'PK\x03\x04') or entry.file_size > 12_000_000:
            raise ValueError('invalid header or oversized data')
        offset = 30 + sum(struct.unpack_from('<HH', data, 26))
        value = data[offset:offset+entry.compress_size]
        if entry.compress_type == zipfile.ZIP_DEFLATED:
            value = zlib.decompressobj(-15).decompress(value, entry.file_size+1)
        if len(value) != entry.file_size or zlib.crc32(value) != entry.CRC:
            raise ValueError('invalid numeric file')
        return value.decode('latin-1')

    groups = {}
    with zipfile.ZipFile(io.BytesIO(read('central', total-TAIL, total))) as archive:
        for entry in archive.infolist():
            match = re.search(r'dynamictrial(\d+)/(?:emg\.mot|[^/]+\.trc)$', entry.filename, re.I)
            if match:
                group = groups.setdefault(int(match[1]), {})
                ext = entry.filename[-3:].lower()
                if ext in group:
                    raise ValueError('ambiguous trial '+entry.filename)
                group[ext] = entry
    paired = [(i,g) for i,g in sorted(groups.items()) if set(g) == {'trc','mot'}]
    if len(paired) < 12:
        raise ValueError('insufficient paired trials in '+name)
    for number, group in paired[:12]:
        yield number, contents(group['trc']), contents(group['mot'])


def retrieve(name):
    for number, trc, mot in pairs(name, True):
        print(name, number, len(trc), len(mot), flush=True)


def unit(v):
    return v / np.linalg.norm(v, axis=1, keepdims=True)


def dot(a, b):
    return np.sum(a*b, axis=1)


def signal(trc, mot):
    # Y is not assumed vertical. Build a thorax basis from four markers.
    lines = trc.splitlines()
    labels = lines[3].split()[2:]
    data = np.loadtxt(lines[5:])
    assert data.shape[1] == 2 + 3*len(labels)
    points = dict(zip(labels, data[:, 2:].reshape(len(data), -1, 3).swapaxes(0, 1)))
    c7, t8, ij, px, gh, elbow = [points[x] for x in ['C7','T8','IJ','PX','COR_GH','COR_elbow']]
    up = unit((c7+ij) - (t8+px))
    right = unit(np.cross((ij+px) - (c7+t8), up))
    forward = np.cross(up, right)
    arm = unit(elbow - gh)
    angle = np.degrees(np.arccos(np.clip(-dot(arm, up), -1, 1)))
    plane = np.degrees(np.arctan2(dot(arm, forward), dot(arm, right)))
    assert np.nanmedian(dot(gh-ij, right)) > 0
    # TRC and EMG have different sampling rates and start times.
    times = data[:, 1]
    body = mot.split('endheader')[1].strip().splitlines()
    columns = body[0].split()
    emg = np.loadtxt(body[1:])
    assert np.all(np.diff(emg[:, 0]) > 0) and np.all(np.diff(times) > 0)
    values = np.stack([np.interp(times, emg[:, 0], emg[:, columns.index(k)], left=np.nan, right=np.nan)
                       for k in ('DELT1','DELT2','DELT3')], axis=1)
    return times, angle, plane, values

def study(name, trial, trc, mot):
    times, angle, plane, emg = signal(trc, mot)
    if not np.isfinite(angle).all() or angle.min() > 35 or angle.max() < 80:
        return
    # Ascending part only. Exclude top holds, transverse sweeps and lowers.
    speed = np.gradient(angle, times)
    raising = speed > 10
    # Horizontal trials can return to rest at the very end. Require
    # ascending samples in both lower bands, starting from 25–40 degrees.
    starts = np.flatnonzero(raising & (angle >= 25) & (angle < 40))
    if not len(starts):
        return
    raising[:starts[0]] = False
    if np.sum(raising & (angle >= 45) & (angle < 60)) < 10:
        return
    indices = raising & (angle >= 55) & (angle < 80)
    if indices.sum() < 10:
        return
    direction = np.median(plane[indices])
    if -35 <= direction <= 35:
        motion = 'lateral'
    elif 55 <= direction <= 125:
        motion = 'forward'
    else:
        return
    for start in (25, 45, 65, 85, 105, 125, 145):
        mask = raising & (angle >= start) & (angle < start+15) & np.isfinite(emg).all(axis=1)
        if mask.sum() >= 10:
            yield (name, trial, motion, start, np.median(emg[mask], axis=0))


def summarize(rows):
    # One vote per participant, not one per frame or per repetition.
    print('direction,angle range,n participants,n trials,DELT1,DELT2,DELT3')
    by_person = {}
    for direction in ('lateral','forward'):
        for start in sorted({r[3] for r in rows}):
            people = {}
            for name, trial, motion, angle, values in rows:
                if motion == direction and angle == start:
                    people.setdefault(name, []).append(values)
            if not people:
                continue
            medians = {name:np.median(vals,axis=0) for name,vals in people.items()}
            by_person[direction, start] = medians
            print(direction, f'{start}-{start+15}', len(people), sum(map(len, people.values())),
                  *np.round(np.median(list(medians.values()),axis=0), 4), sep=',')
    lat = by_person['lateral', 65]
    fwd = by_person['forward', 65]
    common = sorted(lat.keys() & fwd.keys())
    paired = {}
    for label,d in [('lateral',lat), ('forward',fwd)]:
        paired[label] = np.median([d[n] for n in common],axis=0).round(4).tolist()
        print('paired median',label,paired[label])
    diff = np.array([fwd[n]-lat[n] for n in common])
    print('Paired forward minus lateral, 65–80 deg, n =', len(common))
    print('median', np.median(diff,axis=0).round(4), 'positive', (diff>0).sum(axis=0))
    # Store only aggregate values. These results feed a comparison chart,
    # never the viewer's activation coefficients.
    summary = dict(paired, n=len(common), greater=(diff>0).sum(axis=0).tolist(),
                   lower=(diff<0).sum(axis=0).tolist(),
                   median_delta=np.median(diff,axis=0).round(4).tolist())
    output = Path(__file__).resolve().parents[1] / 'docs' / 'figure-shoulder-emg.json'
    output.write_text(json.dumps(summary,indent=2)+'\n',encoding='utf8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch',action='store_true',help='Cache the numerical files from Zenodo')
    args = parser.parse_args()
    if args.fetch:
        for name in SIZES:
            retrieve(name)
    rows = [row for name in SIZES for trial,trc,mot in pairs(name,False)
            for row in study(name,trial,trc,mot)]
    summarize(rows)
