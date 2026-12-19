"""Optional independent scale check. Run TotalSegmentator task 952 weights
locally with nnU-Net on a thoracic and a lumbar slab. This is a prediction,
not a hand annotation or the full TotalSegmentator preprocessing pipeline.
"""
import argparse
from itertools import product
import os
import time
from zipfile import ZipFile

import torch
import nibabel as nib
import numpy as np

from ct_archive import ROOT, cohort
from pack import CACHE, verified

SHA256 = '7442ec9a0ed29e8263cd6e889eecad8e03680f4d9c3e005aebbfe677dee1faff'


def model():
    weights = CACHE / 'ts-weights'
    with ZipFile(verified(CACHE / 'ts952.zip', SHA256)) as z:
        for path in z.namelist():
            if path.endswith(('/dataset.json', '/plans.json', '/fold_0/checkpoint_final.pth')):
                z.extract(path, weights)
    os.environ.update(nnUNet_compile='false', nnUNet_results=str(weights),
                      nnUNet_raw=str(weights), nnUNet_preprocessed=str(weights),
                      TORCH_FORCE_WEIGHTS_ONLY_LOAD='1')
    from nnunetv2.inference.predict_from_raw_data import nnUNetPredictor
    predictor = nnUNetPredictor(device=torch.device('cuda'), use_mirroring=False, tile_step_size=.75,
                                perform_everything_on_device=False, allow_tqdm=False)
    torch.backends.cudnn.benchmark = False
    folder = next(weights.glob('Dataset952_*/nnUNetTrainer*'))
    with torch.serialization.safe_globals([(np._core.multiarray.scalar, 'numpy.core.multiarray.scalar'),
                                           np.dtype, np.dtypes.Float64DType, np.dtypes.Float32DType,
                                           np.dtypes.Int64DType]):
        predictor.initialize_from_trained_model_folder(str(folder), (0,))
    assert predictor.dataset_json['labels']['rectus_abdominis_left'] == 4
    return predictor


def measure(predictor, folder, level):
    destination = folder / f'section-{level}.npz'
    if destination.exists():
        return 'cached'
    anchor = nib.as_closest_canonical(nib.load(folder / f'vertebrae_{level}.nii.gz'))
    ii = np.nonzero(np.asarray(anchor.dataobj))
    if not len(ii[0]) or any(a.min() == 0 or a.max() == n-1 for a, n in zip(ii, anchor.shape)):
        return 'cropped'
    x, y, z = [(a.min()+a.max())//2 for a in ii]
    # CT v3 is 1.5 mm isotropic. Use the same two physical slices as the
    # atlas. Restrict inference to the torso and score only the centre.
    assert np.allclose(anchor.header.get_zooms(), 1.5)
    if min(z, anchor.shape[2]-1-z) < 58:
        return 'partial'
    ct = nib.as_closest_canonical(nib.load(folder / 'ct.nii.gz'))
    # qform and sform can round the same oblique acquisition differently.
    # Bound displacement over the whole image, not individual matrix terms.
    assert ct.shape == anchor.shape
    corners = list(product(*[(0, n-1) for n in ct.shape]))
    delta = nib.affines.apply_affine(ct.affine, corners)-nib.affines.apply_affine(anchor.affine, corners)
    assert np.linalg.norm(delta, axis=1).max() < .1*min(ct.header.get_zooms())
    # 117 slices become one 176-slice nnU-Net patch at 1 mm spacing.
    crop = np.s_[max(0,x-141):x+142, max(0,y-60):y+161, z-58:z+59]
    slab = np.ascontiguousarray(ct.dataobj[crop].T[np.newaxis], dtype='f4')
    pred = predictor.predict_single_npy_array(slab, {'spacing': [1.5]*3})
    assert pred.shape == slab.shape[1:]
    np.savez_compressed(destination, mask=pred[58].T.astype('u1'), z=z)
    return 'segmented'


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--limit', type=int, default=2)
    args = parser.parse_args()
    torch.set_num_threads(3)
    predictor = model()
    for i, row in enumerate(cohort()[:args.limit], 1):
        for level in ('T6', 'L2'):
            start = time.time()
            status = measure(predictor, ROOT / row['image_id'], level)
            print(i, level, status, round(time.time()-start, 1), 's', flush=True)
