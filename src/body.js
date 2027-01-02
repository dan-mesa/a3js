// Turns a handful of posture controls plus four paw positions into a full skeleton pose.
// The paws are the fixed points: the legs are solved to reach them, so a planted paw cannot slide.
import * as THREE from 'three';
import { BONE, LEGS, LEG_NAMES, TAIL_JOINTS } from './skeleton.js';
import { DOG, SIZE, NECK_BASE, HEAD_PIVOT, whenDog } from './anatomy.js';
import { restPivot } from './rig.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const { clamp, lerp } = THREE.MathUtils;
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const euler = new THREE.Euler();
// Pitch is nose-down, yaw is to his left, roll drops his right side.
const turn = (pitch, yaw, roll, out = Q()) => out.setFromEuler(euler.set(pitch, yaw, roll, 'YXZ'));

// Postures. Distances in metres, angles in radians, all in his own frame (z forward of the root).
//   c* chest: x, height, z, extra pitch, yaw, roll      h*, p* hips: x, height, extra pitch, yaw, roll
//   len torso stretch, arch rounds his back             n* neck pitch, yaw, stretch     hd* head pitch, yaw, roll
//   t* tail: lift, curl, side                            f*, b* front and back paws: half-width, z, z stagger
//   *m, *w angle of the pastern/hock from upright and how firmly to hold it      *o elbows/stifles out     sl shoulder slide
export const STAND = {
  cx: 0, cy: 0.44, cz: 0.05, cp: 0, cw: 0, cr: 0, hx: 0, hy: 0.43, pp: 0, pw: 0, pr: 0, len: 1, arch: 0,
  np: 0, nw: 0, nl: 1, hdp: 0, hdw: 0, hdr: 0, tl: 0, tc: 0, ts: 0,
  fx: 0.081, fz: 0.145, fs: 0.028, bx: 0.082, bz: -0.312, bs: -0.038,
  fm: 0, fw: 0, bm: 0, bw: 0, fo: 0.12, bo: 0.10, fy: 0, by: 0, sl: 0,
};
export const CONTROLS = Object.keys(STAND);
const posture = (o) => ({ ...STAND, ...o });
export const POSTURES = {
  stand: STAND,
  alert: posture({ cy: 0.447, np: -0.12, hdp: -0.04, tl: 0.5, cz: 0.056 }),
  sit: posture({ cy: 0.352, cz: 0.035, cp: 0.36, hy: 0.142, pp: -0.10, arch: 0.012, np: -0.12, hdp: 0,
    tl: 0.72, tc: 0.25, fz: 0.142, fs: 0.012, fx: 0.074, bz: -0.112, bs: 0.01, bx: 0.128, bm: -1.38, bw: 1, bo: 0.55, by: 0.22 }),
  lie: posture({ cy: 0.205, cz: 0.05, cp: 0.02, hy: 0.132, pp: -0.10, np: -0.05, hdp: 0.02, tl: 0.72, tc: 0.35, ts: 0.25,
    fx: 0.098, fz: 0.395, fs: 0.02, fm: -1.42, fw: 1, fo: 0.35, bz: -0.200, bs: 0.015, bx: 0.138, bm: -1.42, bw: 1, bo: 0.75, by: 0.22 }),
  // Flat out: his chest is sunk into the grass so his back runs level into his neck, with no hump at the shoulders.
  sleep: posture({ cy: 0.100, cz: 0.05, cp: 0.02, cr: 0.06, hy: 0.100, pp: -0.06, pr: 0.22, arch: 0.012, np: 1.50, nl: 1.18, nw: -0.20, hdp: 0, hdw: -0.15, hdr: -0.12, tl: 0.70, tc: 0.45, ts: 0.75,
    fx: 0.070, fz: 0.390, fs: 0.02, fm: -1.42, fw: 1, fo: 0.35, bz: -0.200, bs: 0.03, bx: 0.138, bm: -1.42, bw: 1, bo: 0.75, by: 0.22 }),
  bow: posture({ cy: 0.262, cz: 0.0, cp: 0.10, hy: 0.452, pp: 0.12, len: 1.05, arch: -0.03, np: -0.55, hdp: -0.10, tl: 1.25, tc: -0.3,
    fz: 0.38, fs: 0.02, fx: 0.092, fm: -1.15, fw: 0.9, fo: 0.2, bz: -0.312, bs: -0.03 }),
  reach: posture({ cy: 0.452, cz: 0.125, cp: -0.05, hy: 0.405, len: 1.05, arch: -0.02, np: 0.25, nl: 1.08, hdp: 0.0, tl: 0.7, bz: -0.312, bs: -0.05 }),
  sniff: posture({ cy: 0.372, cz: 0.075, cp: 0.20, hy: 0.425, np: 1.62, nl: 1.12, hdp: 0.62, tl: 0.75, fz: 0.165, fs: 0.05 }),
};

// ---- bones of each leg, measured from the sculpted stance ---------------
export const REST_SOLE = [];                                               // where each paw stands as sculpted
let legs, neck1, neckMid, neck2, TORSO;
const measure = () => LEG_NAMES.map((name) => {
  const L = LEGS[name], j = L.j.map((p) => V(...p)), len = j.slice(1).map((p, i) => p.distanceTo(j[i]));
  const fet = L.front ? 4 : 3, bones = (L.front ? ['scapula', 'humerus', 'forearm', 'pastern', 'paw'] : ['thigh', 'shank', 'hock', 'paw']).map((b) => BONE[`${name}.${b}`]);
  const sole = V(j[fet].x, 0, j[fet].z + 0.022);                         // the point of the paw that is planted
  const frames = j.slice(1).map((p, i) => frame(p.clone().sub(j[i]).normalize(), X, new THREE.Matrix4()).transpose());
  return { name, ...L, j, len, bones, sole, toFet: j[fet].clone().sub(sole), toe: V(0, 0, 0.026), frames };
});
function frame(dir, side, out) { const s = side.clone().addScaledVector(dir, -side.dot(dir)).normalize(); return out.makeBasis(dir, s, V().crossVectors(dir, s)); }
const m4 = new THREE.Matrix4();
const aimBone = (leg, i, from, to, side, out) => out.setFromRotationMatrix(frame(V().subVectors(to, from).normalize(), side, m4).multiply(leg.frames[i]));
// Middle joint of a two-bone chain from a to c that bends toward `pole`.
function bend(a, c, l1, l2, pole) {
  const d = V().subVectors(c, a), full = d.length(), give = clamp(full / ((l1 + l2) * 0.9985), 1, 1.06); l1 *= give; l2 *= give; // tendons give a little
  const D = clamp(full, Math.abs(l1 - l2) + 1e-4, (l1 + l2) * 0.9985); d.normalize();
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  return { mid: a.clone().addScaledVector(d, x).addScaledVector(p, h), over: Math.max(0, full - (l1 + l2) * 0.9985) };
}
export const pawState = () => ({ pos: V(), yaw: 0, pitch: 0, curl: 0 });

whenDog(() => {
  legs = measure(); legs.forEach((l, i) => { REST_SOLE[i] = l.sole; });
  neck1 = V(...NECK_BASE); neckMid = restPivot[BONE.neckB]; neck2 = V(...HEAD_PIVOT); TORSO = restPivot[BONE.chest].distanceTo(restPivot[BONE.pelvis]);
});

// c: posture controls. root: { x, y, z, heading }. paws: world positions, in LEG_NAMES order. Writes into `pose`.
// Postures fit every dog, because they are worked out at the size all dogs are sculpted to: where he stands and where his paws are is
// brought down to that size first, and his bones are taken back up to his own at the end.
export function solveBody(c, root, paws, pose) {
  const on = (b, p) => V().copy(p).sub(restPivot[b]).applyQuaternion(pose.rot[b]).add(pose.pos[b]);              // pose.point, at that size
  const R = turn(0, root.heading, 0), O = V(root.x, root.y, root.z).divideScalar(SIZE), world = (x, y, z) => V(x, y, z).applyQuaternion(R).add(O);
  const set = (b, p, q) => { pose.pos[b].copy(p); pose.rot[b].copy(q); };
  // Spine: hips hang a torso's length behind the chest, and the back curves between them.
  // He never rears up: past about 50 degrees the chest waits for the hips.
  const L = TORSO * c.len, steep = L * 0.70, rise = c.cy - c.hy, dy = rise > steep ? steep + (L * 0.12) * (1 - Math.exp(-(rise - steep) / (L * 0.12))) : Math.max(rise, -L * 0.9), sep = Math.sqrt(L * L - dy * dy), line = -Math.asin(dy / L) + 0.033;
  const chest = world(c.cx, c.hy + dy, c.cz), hips = world(c.hx, c.hy, c.cz - sep);
  const across = Math.atan2(c.cx - c.hx, sep);
  const qc = turn(line + c.cp, c.cw + across, c.cr).premultiply(R), qp = turn(line + c.pp, c.pw + across, c.pr).premultiply(R);
  const reach = L * 0.95, t0 = Z.clone().applyQuaternion(qp).multiplyScalar(reach), t1 = Z.clone().applyQuaternion(qc).multiplyScalar(reach), upv = Y.clone().applyQuaternion(R);
  const curve = (u) => { const a = u * u, b = a * u; return hips.clone().multiplyScalar(2 * b - 3 * a + 1).addScaledVector(t0, b - 2 * a + u).addScaledVector(chest, 3 * a - 2 * b).addScaledVector(t1, b - a).addScaledVector(upv, c.arch * Math.sin(Math.PI * u)); };
  set(BONE.pelvis, hips, qp); set(BONE.chest, chest, qc);
  for (const [name, u] of [['loin', 1 / 3], ['back', 2 / 3]]) {
    const p = curve(u), tan = curve(u + 0.05).sub(curve(u - 0.05)).normalize(), q = qp.clone().slerp(qc, u);
    q.premultiply(Q().setFromUnitVectors(Z.clone().applyQuaternion(q), tan)); set(BONE[name], p, q);
  }
  // Neck and head. Their angles are held against the horizon, not the chest, so his gaze stays steady while he moves.
  const nb = on(BONE.chest, neck1), qn = turn(c.np, c.nw, c.hdr * 0.25).premultiply(R), qh = turn(c.hdp, c.hdw, c.hdr).premultiply(R);
  const qa = qc.clone().slerp(qn, 0.72), qb = qn.clone().slerp(qh, 0.30);
  const nm = nb.clone().add(neckMid.clone().sub(neck1).multiplyScalar(c.nl).applyQuaternion(qa)), hp = nm.clone().add(neck2.clone().sub(neckMid).multiplyScalar(c.nl).applyQuaternion(qb));
  set(BONE.neckA, nb, qa); set(BONE.neckB, nm, qb); set(BONE.head, hp, qh);
  // Tail.
  let q = qp.clone(), p = on(BONE.pelvis, restPivot[BONE.tail0]);
  const lift = [0.42, 0.28, 0.14, 0.09, 0.07], curl = [0, 0.1, 0.25, 0.32, 0.33], side = [0.30, 0.24, 0.18, 0.15, 0.13], down = 1 - THREE.MathUtils.smoothstep(c.hy, 0.16, 0.34);
  for (let i = 0; i < 5; i++) {
    q = q.clone().multiply(turn((c.tl * lift[i] + c.tc * curl[i]) * DOG.lift + DOG.lie[i] * down, 0, 0)).premultiply(Q().setFromAxisAngle(upv, (pose.tailWave?.[i] ?? 0) + c.ts * side[i]));
    set(BONE.tail0 + i, p, q);
    if (i < 4) p = p.clone().add(restPivot[BONE.tail0 + i + 1].clone().sub(restPivot[BONE.tail0 + i]).applyQuaternion(q));
  }
  // Legs.
  let strain = 0, short = 0;
  legs.forEach((leg, li) => {
    const paw = paws[li], F = leg.front, body = F ? BONE.chest : BONE.pelvis, qBody = F ? qc : qp, s = leg.side;
    const top = on(body, leg.j[0]);
    const m0 = F ? c.fm : c.bm, hold = F ? c.fw : c.bw, out = F ? c.fo : c.bo;
    let pitch = paw.pitch, ankle, qPaw, over = 0, joints;
    for (let tries = 0; tries < 7; tries++) {
      qPaw = turn(pitch, paw.yaw + s * (F ? c.fy : c.by), 0);
      // Roll over the toes: the toe stays put while the heel lifts.
      const flat = turn(0, paw.yaw + s * (F ? c.fy : c.by), 0);
      ankle = paw.pos.clone().divideScalar(SIZE).add(leg.toe.clone().applyQuaternion(flat)).add(leg.toFet.clone().sub(leg.toe).applyQuaternion(qPaw));
      const fwd = Z.clone().applyQuaternion(flat), upW = Y;
      const lift = (a) => ankle.clone().addScaledVector(upW, Math.cos(a) * leg.len[F ? 3 : 2]).addScaledVector(fwd, Math.sin(a) * leg.len[F ? 3 : 2]);
      const sideways = X.clone().multiplyScalar(s * out).applyQuaternion(qBody);
      if (F) {
        const d = V().subVectors(ankle, top).applyQuaternion(R.clone().invert()), lean = Math.atan2(-d.z + 0.043, -d.y);     // positive: body ahead of the paw
        const a = lerp(lean * (lean < 0 ? 0.95 : 0.55) + pitch * 0.55 + paw.curl, m0, hold), wrist = lift(a);
        // The shoulder blade swings with the leg and slides on his ribs.
        const swing = clamp(-lean * (lean < 0 ? 0.95 : 0.6), -0.45, 0.6) * (1 - hold) + hold * 0.25, qs = qBody.clone().multiply(turn(-swing, 0, 0));
        const blade = top.clone().addScaledVector(upW, c.sl).addScaledVector(Z.clone().applyQuaternion(qBody), swing * 0.045), shoulder = blade.clone().add(leg.j[1].clone().sub(leg.j[0]).applyQuaternion(qs));
        const r = bend(shoulder, wrist, leg.len[1], leg.len[2], Z.clone().negate().applyQuaternion(qBody).add(sideways).addScaledVector(upW, -0.15));
        over = r.over; joints = [blade, shoulder, r.mid, wrist, ankle];
        if (over > 0.002 && lean < 0) {                                       // too far ahead: tipping the paw would not help, so fall short
          const back = V().subVectors(shoulder, wrist).normalize().multiplyScalar(over); ankle.add(back); wrist.add(back); r.mid.copy(bend(shoulder, wrist, leg.len[1], leg.len[2], Z.clone().negate().applyQuaternion(qBody).add(sideways)).mid);
          short = Math.max(short, paw.down === 0 ? 0 : over); break;
        }
      } else {
        // Thigh and hock stay near parallel, as the tendons in a dog's leg make them, unless a posture holds the hock down.
        const l1 = leg.len[0], l2 = leg.len[1], l3 = leg.len[2], pole = Z.clone().applyQuaternion(qBody).add(sideways);
        const r = bend(top, ankle, l1 + l3, l2, pole), thigh = r.mid.clone().sub(top), local = thigh.clone().negate(), auto = Math.atan2(local.dot(fwd), local.y);
        const hock = lift(lerp(auto + paw.curl, m0, hold)), k = bend(top, hock, l1, l2, pole.lerp(V(s * 0.3, 0.22, 0.94).applyQuaternion(R), hold));
        over = Math.max(r.over * (1 - hold), k.over); joints = [top, k.mid, hock, ankle];
      }
      if (over < 0.002 || pitch > 1.0) break;
      pitch += 0.17;                                                        // out of reach: come up onto his toes
    }
    if (paw.down !== 0) strain = Math.max(strain, over);
    const n = joints.length, lateral = X.clone().applyQuaternion(qBody);
    // The leg's own sideways axis, square to the plane it bends in.
    const a = joints[F ? 1 : 0], b = joints[F ? 2 : 1], d = joints[F ? 3 : 2], plane = V().crossVectors(V().subVectors(b, a), V().subVectors(d, b));
    if (plane.lengthSq() > 1e-9) { plane.normalize(); if (plane.dot(lateral) < 0) plane.negate(); lateral.lerp(plane, 0.75).normalize(); }
    for (let i = 0; i < n - 1; i++) set(leg.bones[i], joints[i], aimBone(leg, i, joints[i], joints[i + 1], lateral, Q()));
    set(leg.bones[n - 1], ankle, qPaw);
  });
  if (SIZE !== 1) for (const at of pose.pos) at.multiplyScalar(SIZE);
  pose.strain = strain; pose.short = short;
  return pose;
}
// Where each paw stands in a posture, in world space.
export function pawTarget(c, root, li, out = V()) {
  const leg = legs[li], s = leg.side;
  return out.set(s * (leg.front ? c.fx : c.bx), 0, (leg.front ? c.fz : c.bz + DOG.hind) + s * (leg.front ? c.fs : c.bs)).multiplyScalar(SIZE).applyAxisAngle(Y, root.heading).add(V(root.x, root.y, root.z));
}
export const blend = (a, b, t, out = {}) => { for (const k of CONTROLS) out[k] = a[k] + (b[k] - a[k]) * t; return out; };
export { TAIL_JOINTS };
