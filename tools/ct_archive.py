"""Fetch selected *public* adult TotalSegmentator CT v3 masks from Zenodo.

Wasserthal et al., University Hospital Basel, doi:10.5281/zenodo.22688904
CC BY 4.0. Keep source data in the ignored cache. Write no case images or
identifiers into the web app. This tool does not contact a segmentation API.
"""
import argparse
import csv
import hashlib
import io
import struct
import time
import zipfile
import zlib
from pathlib import Path

from pack import CACHE

ROOT = CACHE / 'ts3'
URL = 'https://zenodo.org/api/records/22688904/files/Totalsegmentator_dataset_v300.zip/content'
SIZE = 37415622057
CENTRAL = 37380788804
METADATA = 37380769010
DIRECTORY_SHA = '0064ddb434571461d04d9051ee0bfd3268e1112ddd38f79c675f3fe65dc8d1a8'
METADATA_SHA = '210a8dcfd45f078e29b1b4aadbaaaf0e5af0a82d654e3e5efbdd4a8e0ca50142'
# Include the study types with coverage of the chest *and* abdomen. Actual
# masks still need checks for cropped bones, missing organs and outliers.
SCANS = {'ct chest-abdomen-pelvis', 'ct neck-chest-abdomen-pelvis',
         'ct chest-abdomen', 'ct polytrauma', 'ct angiography neck-thx-abd-pelvis-leg'}


def cohort():
    raw = (CACHE / 'ts-meta.bin').read_bytes()
    if hashlib.sha256(raw).hexdigest() != METADATA_SHA:
        raise ValueError('Unknown version of meta.csv')
    header = struct.unpack_from('<I5H3I2H', raw)
    text = zlib.decompress(raw[30 + header[-2] + header[-1]:], -15)
    assert zlib.crc32(text) == header[-5] and len(text) == header[-3]
    records = list(csv.DictReader(io.StringIO(text.decode('utf-8-sig')), delimiter=';'))
    eligible = [r for r in records if r['study_type'] in SCANS and r['gender'] in ('f', 'm')
                and 18 <= float(r['age'] or -1) < 66 and r['pathology'] == 'no_pathology']
    assert len(records) == 1939 and len(eligible) == 61
    # Deterministic interleaved order for smaller local inference runs.
    def group(s):
        return sorted([r for r in eligible if r['gender'] == s],
                      key=lambda r: hashlib.sha256(r['image_id'].encode()).digest())
    f, m = group('f'), group('m')
    return sorted(eligible, key=lambda r: ((f if r['gender'] == 'f' else m).index(r), r['gender']))


def ranged(session, start, end, retries=4):
    import requests
    headers = {'Range': f'bytes={start}-{end-1}', 'Accept-Encoding': 'identity'}
    for attempt in range(retries):
        try:
            with session.get(URL, stream=True, headers=headers, timeout=(20, 180)) as response:
                response.raise_for_status()
                if (response.status_code != 206 or
                        response.headers.get('Content-Range') != f'bytes {start}-{end-1}/{SIZE}'):
                    raise RuntimeError('Server did not offer requested byte range. Refusing a full download.')
                payload = response.content
                if len(payload) == end-start:
                    return payload
                raise IOError(f'Read {len(payload)} of {end-start} bytes')
        except (requests.RequestException, OSError) as error:
            if attempt+1 == retries:
                raise
            reply = getattr(error, 'response', None)
            delay = 4*(attempt+1)
            if reply is not None and reply.status_code == 429:
                hint = reply.headers.get('Retry-After', '')
                delay = min(60, int(hint)) if hint.isdigit() else 15
            print('Retrying transfer after', type(error).__name__, flush=True)
            time.sleep(delay)


def store(path, data):
    temp = path.with_suffix(path.suffix+'.part')
    temp.write_bytes(data)
    temp.replace(path)


def index(session):
    for name, start, end, expected in [('ts-central.bin', CENTRAL, SIZE, DIRECTORY_SHA),
                                       ('ts-meta.bin', METADATA, CENTRAL, METADATA_SHA)]:
        path = CACHE / name
        if not path.exists():
            data = ranged(session, start, end)
            if hashlib.sha256(data).hexdigest() != expected:
                raise ValueError(f'Checksum failed: {name}')
            store(path, data)
        if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            raise ValueError(f'Unexpected archive version: {path}')
    # zipfile adjusts the offsets as if the central directory were a
    # standalone archive. Restore absolute offsets for range requests.
    cases = {row['image_id']: {} for row in cohort()}
    with zipfile.ZipFile(io.BytesIO((CACHE / 'ts-central.bin').read_bytes())) as archive:
        for entry in archive.infolist():
            path = entry.filename.split('/')
            if len(path) < 3 or path[1] not in cases or not path[-1].endswith('.nii.gz'):
                continue
            entry.header_offset += CENTRAL
            cases[path[1]][path[-1][:-7]] = entry
    assert all(len(items) == 118 for items in cases.values())
    return cases


def decode(data, offset, entry):
    fields = struct.unpack_from('<I5H3I2H', data, offset)
    assert fields[0] == 0x04034b50 and fields[3] == entry.compress_type
    assert data[offset+30:offset+30+fields[-2]].decode() == entry.filename
    start = offset+30+fields[-2]+fields[-1]
    chunk = data[start:start+entry.compress_size]
    if entry.compress_type == zipfile.ZIP_DEFLATED:
        chunk = zlib.decompress(chunk, -15)
    if len(chunk) != entry.file_size or zlib.crc32(chunk) != entry.CRC:
        raise IOError('ZIP member checksum failed')
    return chunk


def fetch(session, entries, folder, ct):
    # The MSK masks are contiguous within each case. Read one range only
    # and save solely the relevant labels. Raw CT is explicit opt-in.
    wanted = ('rib_', 'vertebrae_', 'scapula_', 'clavicula_', 'hip_', 'sacrum',
              'sternum', 'costal_cartilages', 'gluteus_', 'iliopsoas_', 'autochthon_',
              'humerus_', 'femur_', 'skull')
    members = {'ct': entries['ct']} if ct else {
        k: ent for k, ent in entries.items() if k.startswith(wanted)}
    missing = {}
    for label, entry in members.items():
        path = folder / (label+'.nii.gz')
        if (not path.exists() or path.stat().st_size != entry.file_size or
                zlib.crc32(path.read_bytes()) != entry.CRC):
            missing[label] = entry
    if not missing:
        return 0
    start = min(entry.header_offset for entry in missing.values())
    last = max(missing.values(), key=lambda e: e.header_offset)
    end = last.header_offset + last.compress_size + 30 + len(last.filename) + 128
    if end-start > (128 if ct else 8)*1024**2:
        raise ValueError('Unexpected layout in archive')
    data = ranged(session, start, end)
    folder.mkdir(parents=True, exist_ok=True)
    for label, entry in missing.items():
        store(folder / (label+'.nii.gz'), decode(data, entry.header_offset-start, entry))
    return len(data)


if __name__ == '__main__':
    import requests
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--limit', default=61, type=int, choices=range(1, 62), metavar='N')
    parser.add_argument('--ct', action='store_true', help='also retrieve CT for local automatic masks')
    args = parser.parse_args()
    ROOT.mkdir(parents=True, exist_ok=True)
    with requests.Session() as session:
        entries = index(session)
        total = 0
        for i, (name, info) in enumerate(list(entries.items())[:args.limit], 1):
            for scan in ([False, True] if args.ct else [False]):
                amount = fetch(session, info, ROOT / name, scan)
                total += amount
                if amount:
                    time.sleep(1.2)
            print(f'{i}/{args.limit} checked, {total/1e6:.1f} MB downloaded', flush=True)
