// Wolfie's build, measured from his photos: taller and squarer than Arlo, slim under all that coat, with a long muzzle and a big black nose.
import { smin, ell, cone } from '../math.mjs';
import { DOG } from '../../src/anatomy.js';

// Carried up in a sickle.
const THICK = [0.030, 0.022, 0.0175, 0.0145, 0.0115, 0.007];
export const TAIL = DOG.tail.map((p, i) => [...p, THICK[i]]);
export const TAIL_BEHIND = -0.12, onTail = (p) => (p[1] > 0.48 && p[2] < -0.27) || (p[1] > 0.575 && p[2] < -0.1);   // where it begins, and where hair near it is its own
export const FRONT = [0.056, 0.036, 0.0215, 0.0205], HIND = [0.078, 0.050, 0.0235, 0.0205], PAW = 1.14;
export function neckSdf(x, y, z) {
  return cone(x * 0.95, y, z, [0, 0.452, 0.115], [0, 0.628, 0.256], 0.092, 0.068);
}
export function torsoSdf(x, y, z) {
  let r = ell(x, y, z, 0, 0.415, 0.065, 0.088, 0.110, 0.150);             // rib cage, narrow and not deep
  r = smin(r, ell(x, y, z, 0, 0.398, 0.140, 0.068, 0.086, 0.074), 0.06);  // breastbone
  r = smin(r, ell(x, y, z, 0, 0.432, -0.085, 0.078, 0.086, 0.150), 0.07); // loin, tucked up
  r = smin(r, ell(x, y, z, 0, 0.424, -0.205, 0.080, 0.088, 0.098), 0.05); // croup
  return r;
}
// His nose is broader and taller than Arlo's, and sits farther out. Any place on it, taken back to the frame it was authored in.
export const NOSE = [0.99, 0.97, 1.0];
const AT = 0.1630, BIG = [1.24, 1.20, 1.22];
export const nosePoint = (x, y, z) => [x / BIG[0] / NOSE[0], ((y + 0.003) / BIG[1] - 0.003 + 0.0178) / NOSE[1] - 0.0145, (z - AT) / BIG[2] + 0.1295 - 0.0105];
export const HEAD_BOX = [[-0.08, -0.145, -0.09], [0.08, 0.08, 0.205]], NOSE_BOX = [[-0.034, -0.050, 0.138], [0.034, 0.014, 0.200]];
// A flap of leather that hangs from high on the side of his head. The hair on it reaches much farther than it does.
export const EAR = [[0.032, 0.043, -0.016], [0.0600, 0.0600, -0.013], [0.0880, 0.0500, -0.008], [0.1020, 0.0180, -0.003], [0.1055, -0.0160, 0.002], [0.1030, -0.0460, 0.007]];
export const EAR_WIDE = [0.016, 0.022, 0.029, 0.031, 0.026, 0.006];
