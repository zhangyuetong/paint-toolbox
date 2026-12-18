"""Original secondary forms for the study cast, in MPFB bind-space decimetres.

Profiles are sampled on the adult reference once. Their offsets then follow
the same weighted skeleton and subdivision as the other shape targets.
"""
import numpy as np


def bell(value, width):
    return np.exp(-(value / width)**2)


def fade(value, a, b):
    t = np.clip((value - a) / (b - a), 0, 1)
    return t * t * (3 - 2*t)


def profiles(v, faces, landmark):
    normals = np.zeros_like(v)
    a, b, c, d = (v[faces[:, i]] for i in range(4))
    area = np.cross(c - a, d - b)
    for i in range(4):
        np.add.at(normals, faces[:, i], area)
    normals /= np.maximum(1.e-8, np.linalg.norm(normals, axis=1))[:, None]

    def offset(distance):
        return normals * distance[:, None]

    x, y, z = v.T
    x = np.abs(x)
    front = fade(z, .36, 1.02)
    back = fade(z, .2, -.34)
    # Clavicular ridge, jugular notch, neck cords and scapular spines.
    clavicle = y - 5.14 - .17*x + .085*np.sin(3*x)
    collar = (.071*bell(clavicle, .115) - .042*bell(clavicle-.18, .17))
    collar *= fade(x, .07, .29)*fade(x, 1.71, 1.32)
    cords = bell(x-.22-.34*(y-5.29), .116)*bell(y-5.77, .52)
    ridge = (collar + .046*cords - .05*bell(x, .16)*bell(y-5.23, .15))
    ridge *= fade(z, .21, .63)
    shoulder = bell(y-4.93-.35*(x-.96), .145)*bell(x-1.04, .59)
    ridge += back*(.066*shoulder - .036*bell(x, .128)*bell(y-3.4, 1.78))
    yield 'ridge', offset(ridge)

    # Pectoralis folds fan laterally up toward the upper arm.
    height = y - 3.84 - .28*(x-.51)**2
    pec = (.118*bell(height-.21, .42) + .085*bell(height-.58, .53)
           - .05*bell(height+.08, .098))
    pec *= fade(height, -.17, .11)*fade(x, .01, .25)*fade(x, 1.65, 1.11)
    pec -= .048*bell(x, .114)*bell(y-4.29, .67)
    pec -= .044*bell(x-1.24-.36*(y-4.46), .094)*bell(y-4.8, .39)
    yield 'breastplate', offset(front*pec)

    # Paired bellies divided by tendinous intersections. Taper around the
    # umbilicus and the curved lateral border rather than stamping a grid.
    abdominal = np.zeros_like(x)
    for level, half_length, size in [(3.34, .26, .09), (2.81, .24, .105),
                                     (2.28, .25, .111), (1.48, .45, .061)]:
        tilt = (x-.29)*(level-2.32)*.23
        abdominal += size*bell(y-level-tilt, half_length)*bell(x-.30, .285)
    abdominal -= .044*bell(x, .104)*bell(y-2.72, 1.03)
    abdominal -= .043*bell(x-.62-.04*(y-2.3), .102)*bell(y-2.42, 1.04)
    abdominal += .048*bell(x-.91-.15*(y-2.2), .29)*bell(y-2.21, .7)
    abdominal -= .054*bell(y-.18-.92*x, .145)*bell(x-.81, .45)
    for level in [2.94, 3.26, 3.58]:
        abdominal += .046*bell(y-level-.57*(x-1.07), .11)*bell(x-1.04, .23)
    yield 'rectus', offset(front*abdominal)

    lat = .107*bell(x-.95-.25*(y-3), .42)*bell(y-3.5, .97)
    lat += .056*bell(x-.23-.08*(y-2), .2)*bell(y-2.66, 1.55)
    lat += .084*bell(x-.53-.45*(y-4.55), .38)*bell(y-4.65, .66)
    lat -= .045*bell(x-.61-.17*(y-4.6), .133)*bell(y-4.44, .48)
    yield 'dorsal', offset(back*lat)

    # Along-bone coordinates (length fraction, lateral and anterior cosines).
    # A distance envelope prevents a field affecting the adjacent limb.
    for side in ('l', 'r'):
        sign = 1 if side == 'l' else -1

        def shaft(start, end, radius):
            p = landmark(side+'-'+start)
            axis = landmark(side+'-'+end) - p
            along = (v-p) @ axis/(axis @ axis)
            radial = v-p-along[:, None]*axis
            r = np.linalg.norm(radial, axis=1)
            width = np.maximum(.01, r)
            lateral = np.cross([0, 0, 1], axis)
            lateral *= sign/np.linalg.norm(lateral)
            return along, radial @ lateral/width, radial[:, 2]/width, fade(r, radius, radius*.77)

        u, sideward, facing, mask = shaft('shoulder', 'elbow', .86)
        cap = .079*bell(u-.136, .202)*fade(sideward, -.33, .53)
        cap -= .035*bell(u-.39+.1*np.abs(facing), .073)*fade(sideward, .1, .78)
        yield 'cap'+side, offset(mask*cap)
        arm = .088*bell(u-.588, .248)*fade(facing, .27, .95)
        arm += .059*bell(u-.476, .265)*fade(facing, -.08, -.88)
        arm += .036*bell(u-.67, .183)*fade(sideward, .35, .93)
        yield 'upper'+side, offset(mask*arm)
        yield 'elbowFlexor'+side, offset(mask*.157*bell(u-.56, .26)*fade(facing, -.15, .95))
        yield 'triceps'+side, offset(mask*.146*bell(u-.47, .29)*fade(facing, .1, -.77))

        u, sideward, facing, mask = shaft('elbow', 'hand', .59)
        radial = bell(sideward-.8+.55*u, .43)*fade(facing, -.15, .54)
        lower = .058*radial*bell(u-.24, .26)
        lower += .038*fade(sideward, -.1, -.94)*bell(u-.31, .224)
        yield 'lower'+side, offset(mask*lower)

        u, sideward, facing, mask = shaft('upper-leg', 'knee', 1.05)
        quad = .081*bell(sideward+.13-.26*u, .42)*bell(u-.45, .33)
        quad += .093*bell(sideward+.64, .29)*bell(u-.811, .153)
        quad += .090*bell(sideward-.76, .34)*bell(u-.57, .289)
        quad *= fade(facing, -.1, .55)
        quad += .064*bell(u-.56, .27)*fade(facing, -.03, -.85)
        quad += .051*bell(u-.997, .072)*fade(facing, .57, .97)
        yield 'quad'+side, offset(mask*quad)
        yield 'kneeExtensor'+side, offset(mask*.183*bell(u-.58, .32)*fade(facing, -.32, .7))
        yield 'hamstrings'+side, offset(mask*.165*bell(u-.51, .33)*fade(facing, .22, -.87))

        u, sideward, facing, mask = shaft('knee', 'ankle', .807)
        calf = .097*bell(u-.305+.057*sideward, .196)*fade(facing, .1, -.7)
        calf += .041*bell(sideward-.313, .32)*fade(facing, .28, .73)*bell(u-.336, .25)
        yield 'shin'+side, offset(mask*calf)
        yield 'gastrocnemius'+side, offset(mask*.148*bell(u-.31+.048*sideward, .204)*fade(facing, .1, -.76))
