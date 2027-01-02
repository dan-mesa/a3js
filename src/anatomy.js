// Pose landmarks shared by the bake and the runtime rig, for whichever dog is on.
// Metres, y up, the dog faces +Z, so +X is his left. They are measured at the size every dog is sculpted to; SIZE makes him as large as he is.
import { DOGS, FIRST } from './dogs.js';

// Who he is. These change when another dog takes his place (become), and everything worked out from them is worked out again.
export let DOG, SIZE, HEAD, HEAD_SCALE, HEAD_PIVOT, TAIL_PIVOT;
const again = [], USUAL = { turn: 1, herd: 1, nose: 1, bark: 1 };      // see `skill` in dogs.js
export function whenDog(f) { again.push(f); f(); }                        // runs f now, and each time the dog changes
export function become(id) {
  if (DOG?.id === id) return; const d = DOGS[id]; if (!d) throw new Error(`no such dog: ${id}`);
  DOG = { id, ...d, skill: { ...USUAL, ...d.skill } }; SIZE = d.size; HEAD_SCALE = d.scale;
  HEAD = [0, ...d.head];                                                  // skull centre
  HEAD_PIVOT = [0, ...d.pivot];
  TAIL_PIVOT = [0, ...d.root];
  for (const f of again) f();
}
export const HEAD_PITCH = 0.1;          // nose-down tilt, radians
export const NECK_BASE = [0, 0.475, 0.14];
// Eye scale: 1 is his true size.
const size = 1;
export const EYE = { size, x: 0.0325 + 0.002 * (size - 1), y: 0.0115 + 0.004 * (size - 1), z: 0.0535 - 0.0075 * (size - 1), r: 0.0122 * size, yaw: 0.38, pitch: 0.02 };

// His jaw, in head space. It is sculpted hanging open in an easy pant; the rig swings it a little either side of that.
// Everything below a line from the hinge through the corner of his mouth moves with it.
export const JAW = { y: -0.035, z: 0.002, open: 0.21, slope: 0.215 };
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const jawWeight = (y, z) => {
  const a = 0.016 - 0.013 * step(0.028, 0.054, z);                       // sharp at the lips, soft through his cheeks
  return step(-a, a, JAW.y - JAW.slope * (z - JAW.z) - y) * step(-0.01, 0.02, z);
};
export const swing = ([x, y, z], a) => {                                  // about the hinge; positive opens
  const c = Math.cos(a), s = Math.sin(a), dy = y - JAW.y, dz = z - JAW.z;
  return [x, JAW.y + c * dy - s * dz, JAW.z + s * dy + c * dz];
};
// Where a point on his face would be with his mouth shut. His markings and fur were all measured that way.
export const shut = (p) => swing(p, -JAW.open * jawWeight(p[1], p[2]));

const c = Math.cos(HEAD_PITCH), s = Math.sin(HEAD_PITCH);
export const headDirToWorld = (d) => [d[0], c * d[1] - s * d[2], s * d[1] + c * d[2]];
export const worldDirToHead = (d) => [d[0], c * d[1] + s * d[2], -s * d[1] + c * d[2]];
export const headToWorld = (p) => { const d = headDirToWorld(p), k = HEAD_SCALE; return [d[0] * k + HEAD[0], d[1] * k + HEAD[1], d[2] * k + HEAD[2]]; };
export const worldToHead = (p) => worldDirToHead([(p[0] - HEAD[0]) / HEAD_SCALE, (p[1] - HEAD[1]) / HEAD_SCALE, (p[2] - HEAD[2]) / HEAD_SCALE]);

// A longer muzzle than the one all this was measured on: depth along his head, drawn out beyond `from`. It eases in, so his face has no step.
export const EASE_IN = 0.012;
const drawn = (z) => { const [from, by] = DOG.muzzle, d = z - from; return z + (by - 1) * (d <= 0 ? 0 : d < EASE_IN ? d * d / (2 * EASE_IN) : d - EASE_IN / 2); };
const undrawn = (z) => { const [from, by] = DOG.muzzle, k = by - 1, e = z - from; if (e <= 0) return z; const d = (Math.sqrt(1 + (2 * k * e) / EASE_IN) - 1) * EASE_IN / k; return from + (d < EASE_IN ? d : (e + k * EASE_IN / 2) / by); };
// Between the measured face and his own. His jaw is drawn out shut and then swung, so that it still closes.
const through = (f) => (p) => { if (DOG.muzzle[1] === 1) return p; const a = JAW.open * jawWeight(p[1], p[2]), q = swing(p, -a); q[2] = f(q[2]); return swing(q, a); };
export const stretch = through(drawn), unstretch = through(undrawn);
// A place on his own face, given on the measured one: where it is in the sculpted pose.
export const onFace = (p) => headToWorld(stretch(p));

become(FIRST);
