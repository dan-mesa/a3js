// Dev tool: poses his bare skin in Node, without a browser, to find out where a point of the sculpt ends up.
import './who.mjs';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import * as body from '../src/body.js';
import { Pose, applyPose, RIG } from '../src/rig.js';
import { BONES } from '../src/skeleton.js';
import { DOG } from '../src/anatomy.js';
export { body, Pose, BONES, THREE };
const root = new URL('../public/dog/', import.meta.url), man = JSON.parse(readFileSync(new URL(`${DOG.id}.json`, root))).buffers, bin = readFileSync(new URL(`${DOG.id}.bin`, root));
const T = { Float32Array, Uint8Array, Int8Array, Int16Array, Uint32Array };
export const buffer = (n) => { const b = man[n], A = T[b.type]; return new A(bin.buffer.slice(bin.byteOffset + b.offset, bin.byteOffset + b.offset + b.count * A.BYTES_PER_ELEMENT)); };
export function posture(name, tweak = {}) {
  const c = { ...body.POSTURES[name], ...tweak }, r = { x: 0, y: 0, z: 0, heading: 0 }, pose = new Pose();
  return body.solveBody(c, r, body.REST_SOLE.map((_, i) => ({ ...body.pawState(), pos: body.pawTarget(c, r, i) })), pose);
}
// Dual quaternion skinning, as in src/rig.js.
export function skinned(pose, part = 'body') {
  applyPose(pose); const u = RIG.uBones.value, P = buffer(`${part}.pos`), B = buffer(`${part}.bone`), W = buffer(`${part}.wt`), out = new Float32Array(P.length);
  const q = new THREE.Vector4(), d = new THREE.Vector4(), Q = new THREE.Quaternion(), v = new THREE.Vector3();
  for (let i = 0; i < P.length / 3; i++) {
    q.set(0, 0, 0, 0); d.set(0, 0, 0, 0); const q0 = u[B[i * 4] * 2];
    for (let k = 0; k < 4; k++) { const w = W[i * 4 + k] / 255; if (!w) continue; const a = u[B[i * 4 + k] * 2], s = q0.dot(a) < 0 ? -w : w; q.addScaledVector(a, s); d.addScaledVector(u[B[i * 4 + k] * 2 + 1], s); }
    const l = 1 / q.length(); q.multiplyScalar(l); d.multiplyScalar(l); Q.set(q.x, q.y, q.z, q.w);
    v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyQuaternion(Q);
    out[i * 3] = v.x + 2 * (q.w * d.x - d.w * q.x + q.y * d.z - q.z * d.y);
    out[i * 3 + 1] = v.y + 2 * (q.w * d.y - d.w * q.y + q.z * d.x - q.x * d.z);
    out[i * 3 + 2] = v.z + 2 * (q.w * d.z - d.w * q.z + q.x * d.y - q.y * d.x);
  }
  return out;
}
