// His skeleton in the sculpted standing pose, shared by the bake (skin weights) and the live rig.
// Metres, y up, facing +Z, +X is his left. Joints follow the legs in bake/sculpt.mjs. The bones are the same for every dog; where they lie is not.
import { DOG, NECK_BASE, HEAD_PIVOT, whenDog } from './anatomy.js';

const mid = (a, b, t = 0.5) => a.map((v, i) => v + (b[i] - v) * t);
export let TAIL_JOINTS, LEGS, BONES, SOLIDS;
export const LEG_NAMES = ['FL', 'FR', 'HL', 'HR'];

// The stance is slightly staggered: dz moves each foot forward or back.
const front = (s, dz) => [[s * 0.045, 0.495, 0.075], [s * 0.07, 0.385, 0.148], [s * 0.084, 0.29, 0.085 + dz * 0.4], [s * 0.08, 0.13, 0.115 + dz], [s * 0.08, 0.045, 0.118 + dz], [s * 0.081, 0.012, 0.162 + dz]];
const hind = (s, dz) => [[s * 0.055, 0.41, -0.245], [s * 0.083, 0.285, -0.215 + dz * 0.3], [s * 0.08, 0.15, -0.36 + dz], [s * 0.081, 0.045, -0.342 + dz], [s * 0.082, 0.012, -0.296 + dz]].map(closer);
// The back half of him, moved up by as much as his back is shorter.
export const closer = ([x, y, z, ...r]) => [x, y, z + DOG.hind * Math.min(1, Math.max(0, (0.05 - z) / 0.23)), ...r];

whenDog(() => {
  const NECK_MID = mid(NECK_BASE, HEAD_PIVOT);
  TAIL_JOINTS = DOG.tail;
  LEGS = {
    FL: { side: 1, front: true, j: front(1, 0.035) }, FR: { side: -1, front: true, j: front(-1, -0.02) },
    HL: { side: 1, front: false, j: hind(1, -0.032) }, HR: { side: -1, front: false, j: hind(-1, 0.045) },
  };

  // Each bone: where it pivots, and the solid cores (a, b, radius) that must follow it exactly.
  BONES = [];
  const add = (name, pivot, cores) => { BONES.push({ name, pivot, cores }); };
  const trunk = (name, pivot, cores) => add(name, closer(pivot), cores.map(([a, b, r]) => [closer(a), closer(b), r]));
  trunk('pelvis', [0, 0.43, -0.25], [[[0, 0.42, -0.29], [0, 0.43, -0.19], 0.030], ...[1, -1].map((s) => [[s * 0.042, 0.468, -0.285], [s * 0.042, 0.472, -0.175], 0.034])]);
  trunk('loin', [0, 0.44, -0.15], [[[0, 0.425, -0.135], [0, 0.425, -0.075], 0.026], [[0, 0.34, -0.12], [0, 0.34, -0.08], 0.012]]);
  trunk('back', [0, 0.44, -0.05], [[[0, 0.42, -0.03], [0, 0.42, 0.02], 0.035], [[0, 0.32, -0.03], [0, 0.31, 0.01], 0.02]]);
  trunk('chest', [0, 0.44, 0.05], [[[0, 0.42, 0.07], [0, 0.43, 0.12], 0.045], [[0, 0.31, 0.05], [0, 0.35, 0.19], 0.030]]);
  add('neckA', NECK_BASE, [[mid(NECK_BASE, NECK_MID, 0.45), mid(NECK_BASE, NECK_MID, 0.9), 0.022]]);
  add('neckB', NECK_MID, [[mid(NECK_MID, HEAD_PIVOT, 0.2), mid(NECK_MID, HEAD_PIVOT, 0.65), 0.022]]);
  add('head', HEAD_PIVOT, []);                                           // its core is the skull itself, see bake/skin.mjs
  for (let i = 0; i < 5; i++) add(`tail${i}`, TAIL_JOINTS[i], [[mid(TAIL_JOINTS[i], TAIL_JOINTS[i + 1], 0.25), mid(TAIL_JOINTS[i], TAIL_JOINTS[i + 1], 0.8), 0.006]]);
  for (const [n, L] of Object.entries(LEGS)) {
    const parts = L.front ? ['scapula', 'humerus', 'forearm', 'pastern', 'paw'] : ['thigh', 'shank', 'hock', 'paw'];
    const r = L.front ? [0.014, 0.018, 0.013, 0.012, 0.014] : [0.034, 0.018, 0.012, 0.014], cut = L.front ? [0.15, 0.25, 0.2, 0.2, 0] : [0.25, 0.25, 0.2, 0];
    parts.forEach((p, i) => add(`${n}.${p}`, L.j[i], [[mid(L.j[i], L.j[i + 1], cut[i]), mid(L.j[i], L.j[i + 1], 1 - cut[i] * 0.8), r[i]]]));
  }

  // Simple solids that keep hair out of his body when he folds up: bone, end points, radii.
  SOLIDS = [
    ['pelvis', closer([0, 0.415, -0.27]), closer([0, 0.415, -0.19]), 0.078], ['loin', closer([0, 0.41, -0.15]), closer([0, 0.41, -0.06]), 0.082],
    ['back', closer([0, 0.395, -0.04]), closer([0, 0.39, 0.03]), 0.094], ['chest', [0, 0.385, 0.05], [0, 0.38, 0.13], 0.092],
    ['neckA', NECK_BASE, NECK_MID, 0.082], ['neckB', NECK_MID, HEAD_PIVOT, 0.068],
    ...Object.entries(LEGS).flatMap(([n, L]) => (L.front
      ? [[`${n}.humerus`, L.j[1], L.j[2], 0.038], [`${n}.forearm`, L.j[2], L.j[3], 0.022]]
      : [[`${n}.thigh`, L.j[0], L.j[1], 0.055], [`${n}.shank`, L.j[1], L.j[2], 0.028]])),
  ];
});
export const BONE = Object.fromEntries(BONES.map((b, i) => [b.name, i]));
