"""Pack little-endian numeric arrays so an ordinary script tag works under file://."""
import base64
import gzip
import hashlib
import json
import struct
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.cache'
DEST = ROOT / 'assets' / 'figure'


def verified(path, digest):
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f'Unexpected source file: {path}')
    return path


class Pack:
    def __init__(self):
        self.arrays = {}
        self.header = {'arrays': self.arrays}
        self.data = bytearray()

    def put(self, name, array, dtype):
        assert name not in self.arrays
        self.data.extend(b'\0' * (-len(self.data) % 4))
        values = np.asarray(array, dtype='<' + dtype)
        self.arrays[name] = [dtype, len(self.data), values.size]
        self.data.extend(values.tobytes())

    def save(self, name, notice):
        header = json.dumps(self.header, separators=(',', ':'), ensure_ascii=False).encode()
        header += b' ' * (-len(header) % 4)
        raw = struct.pack('<I', len(header)) + header + self.data
        encoded = base64.b64encode(gzip.compress(raw, compresslevel=9, mtime=0)).decode()
        DEST.mkdir(parents=True, exist_ok=True)
        out = DEST / (name + '.js')
        with out.open('w', encoding='utf8', newline='\n') as js:
            js.write(f'/*! {notice} */\nglobalThis.paintFigure_{name}="{encoded}"\n')
        print(name, len(self.arrays), 'arrays', len(raw), 'bytes ->', out.stat().st_size)
