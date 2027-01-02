// Arlo's build: what of his shape is his own. ../sculpt.mjs puts it together with what every dog shares.
import { smin, ell, cone } from '../math.mjs';

export const TAIL = [
  // Hangs over his rear, then sweeps back and up at the tip.
  [0, 0.455, -0.3, 0.032], [0, 0.415, -0.37, 0.024], [0, 0.34, -0.412, 0.019], [0.004, 0.262, -0.445, 0.016],
  [0.01, 0.208, -0.498, 0.013], [0.016, 0.202, -0.558, 0.01], [0.022, 0.238, -0.604, 0.006],
];
export const TAIL_BEHIND = -0.2, onTail = (p) => p[2] < -0.325;              // how far back his tail begins, and where hair near it is its own
// Radii down each leg, from the joints at the top to the paw, and how large his paws are.
export const FRONT = [0.062, 0.037, 0.0205, 0.0185], HIND = [0.082, 0.052, 0.0215, 0.0175], PAW = 1;
export function neckSdf(x, y, z) {
  return cone(x * 0.95, y, z, [0, 0.435, 0.12], [0, 0.605, 0.275], 0.1, 0.07);
}
export function torsoSdf(x, y, z) {
  let r = ell(x, y, z, 0, 0.385, 0.075, 0.102, 0.138, 0.17);              // rib cage
  r = smin(r, ell(x, y, z, 0, 0.36, 0.165, 0.076, 0.098, 0.078), 0.06);   // breastbone
  r = smin(r, ell(x, y, z, 0, 0.41, -0.1, 0.088, 0.106, 0.17), 0.07);  // loin
  r = smin(r, ell(x, y, z, 0, 0.415, -0.24, 0.086, 0.094, 0.105), 0.05); // croup
  return r;
}
// Nose shape is authored in its own frame, then set to his measured position and size.
export const NOSE = [0.99, 0.97, 1.0];
export const nosePoint = (x, y, z) => [x / NOSE[0], (y + 0.0178) / NOSE[1] - 0.0145, z - 0.0105];
// The boxes his head and nose are looked for in, in head space.
export const HEAD_BOX = [[-0.08, -0.13, -0.09], [0.08, 0.08, 0.162]], NOSE_BOX = [[-0.026, -0.044, 0.112], [0.026, 0.008, 0.162]];
