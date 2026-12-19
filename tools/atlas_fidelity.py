"""Geometric checks in the reference atlas coordinate system (millimetres)."""
import numpy as np
from vtkmodules.util.numpy_support import numpy_to_vtk, numpy_to_vtkIdTypeArray, vtk_to_numpy
from vtkmodules.vtkCommonCore import vtkPoints
from vtkmodules.vtkCommonDataModel import vtkCellArray, vtkPolyData
from vtkmodules.vtkFiltersCore import vtkImplicitPolyDataDistance

# Engineering tolerances for mesh reduction only. They say nothing about
# registration, anatomical variation, animation, or measurement accuracy.
P95_MM = .5
PEAK_MM = 2.5


def edge_defects(faces):
    """Count boundary edges and non-manifold edges. A closed surface
    uses each edge twice, in opposite directions, even around a seam.
    """
    a = faces.ravel().astype('i8')
    b = np.roll(faces, 1, axis=1).ravel().astype('i8')
    code = np.minimum(a, b)*(a.max()+1) + np.maximum(a, b)
    _, inverse, n = np.unique(code, return_inverse=True, return_counts=True)
    balance = np.bincount(inverse, weights=np.sign(a-b))
    return (int((n == 1).sum()), int((n > 2).sum()), int(((n == 2) & (balance != 0)).sum()))


def surface(mesh):
    v, f = mesh
    pts, cells = vtkPoints(), vtkCellArray()
    pts.SetData(numpy_to_vtk(np.ascontiguousarray(v, dtype='f8'), deep=True))
    cells.SetData(3, numpy_to_vtkIdTypeArray(np.asarray(f, dtype='i8').ravel(), deep=True))
    poly = vtkPolyData()
    poly.SetPoints(pts)
    poly.SetPolys(cells)
    distance = vtkImplicitPolyDataDistance()
    distance.SetInput(poly)
    return distance


def distances(points, target):
    samples = numpy_to_vtk(np.ascontiguousarray(points, dtype='f8'), deep=True)
    values = numpy_to_vtk(np.zeros(len(points)), deep=True)
    target.EvaluateFunction(samples, values)
    result = np.abs(vtk_to_numpy(values))
    assert np.isfinite(result).all()
    return result


def separation(mesh, other):
    vertices, faces = mesh
    centres = vertices[faces].mean(axis=1)
    d = distances(np.vstack([vertices, centres]), surface(other))
    return np.percentile(d, 95), d.max()


def errors(source, packed):
    forward, peak1 = separation(source, packed)
    reverse, peak2 = separation(packed, source)
    return forward, reverse, max(peak1, peak2)
