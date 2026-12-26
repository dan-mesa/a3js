// Pose landmarks shared by the bake and the runtime rig.
// Metres, y up, the dog faces +Z, so +X is his left.
export const HEAD = [0, 0.655, 0.345];   // skull centre
export const HEAD_SCALE = 1.1;
export const HEAD_PITCH = 0.1;          // nose-down tilt, radians
export const NECK_BASE = [0, 0.475, 0.14];
export const HEAD_PIVOT = [0, 0.615, 0.285];
export const TAIL_PIVOT = [0, 0.455, -0.315];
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
