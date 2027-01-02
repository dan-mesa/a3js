// Arlo's real markings, read off the photos. The head map is unwrapped around the long axis of the head
// (made by tools/sample-coat.mjs); the body has one map per side (made by tools/sample-body.mjs).
import { existsSync, readFileSync } from 'node:fs';
import { mix, ss, clamp } from '../math.mjs';

export const MAP = { W: 512, H: 384, z0: -0.06, z1: 0.15 };
const axis = (z) => mix(-0.008, -0.030, ss(0.03, 0.09, z));             // the centreline the map wraps around
export function mapPoint(i, j, sdf) {
  const a = ((i + 0.5) / MAP.W) * 2 * Math.PI - Math.PI, z = mix(MAP.z0, MAP.z1, (j + 0.5) / MAP.H);
  const at = (r) => [Math.sin(a) * r, axis(z) + Math.cos(a) * r, z];
  let r = 0.11;
  for (let k = 0; k < 90; k++) { const d = sdf(at(r)); if (d < 0.00015) return at(r); r -= Math.max(0.0001, d * 0.6); if (r < 0.002) return null; }
  return r > 0.002 ? at(r) : null;
}
const file = new URL('./coat-map.bin', import.meta.url);
const data = existsSync(file) ? readFileSync(file) : null;
// Linear colour and confidence at a point on (or just above) the head.
export function photoColor([x, y, z]) {
  if (!data) return [0, 0, 0, 0];
  const u = ((Math.atan2(x, y - axis(z)) + Math.PI) / (2 * Math.PI)) * MAP.W - 0.5, v = ((z - MAP.z0) / (MAP.z1 - MAP.z0)) * MAP.H - 0.5;
  if (v < 0 || v > MAP.H - 1) return [0, 0, 0, 0];
  const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, out = [0, 0, 0, 0]; let sum = 0;
  for (const [a, b, w] of [[0, 0, (1 - fu) * (1 - fv)], [1, 0, fu * (1 - fv)], [0, 1, (1 - fu) * fv], [1, 1, fu * fv]]) {
    const o = (clamp(j + b, 0, MAP.H - 1) * MAP.W + ((i + a + MAP.W) % MAP.W)) * 4, k = (w * data[o + 3]) / 255;
    for (let m = 0; m < 3; m++) out[m] += k * (data[o + m] / 255) ** 2;
    sum += k;
  }
  return sum > 0.001 ? [out[0] / sum, out[1] / sum, out[2] / sum, sum] : [0, 0, 0, 0];
}

// Body: each side is seen from outside and a little above, so the back does not fold over itself.
export const BODY = { W: 400, H: 280, z0: -0.46, z1: 0.34, q0: -0.06, q1: 0.50, c: Math.cos(0.61), s: Math.sin(0.61) };
export function bodyPoint(i, j, side, sdf) {
  const z = mix(BODY.z0, BODY.z1, (i + 0.5) / BODY.W), q = mix(BODY.q0, BODY.q1, (j + 0.5) / BODY.H);
  const at = (t) => [side * (BODY.c * t - BODY.s * q), BODY.s * t + BODY.c * q, z];
  for (let t = 0.75, k = 0; k < 160; k++) {
    const p = at(t); if (p[0] * side < -0.002) return null;             // crossed the spine without touching him
    const d = sdf(p); if (d < 0.0004) return p;
    t -= Math.max(0.0004, d * 0.7);
  }
  return null;
}
const bodyFile = new URL('./body-map.bin', import.meta.url);
const bodyData = existsSync(bodyFile) ? readFileSync(bodyFile) : null;
export function bodyPhoto([x, y, z]) {
  const one = (side, ax) => {
    const u = ((z - BODY.z0) / (BODY.z1 - BODY.z0)) * BODY.W - 0.5, v = ((y * BODY.c - ax * BODY.s - BODY.q0) / (BODY.q1 - BODY.q0)) * BODY.H - 0.5;
    if (u < 0 || v < 0 || u > BODY.W - 1.01 || v > BODY.H - 1.01) return [0, 0, 0, 0];
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, out = [0, 0, 0, 0];
    for (const [a, b, w] of [[0, 0, (1 - fu) * (1 - fv)], [1, 0, fu * (1 - fv)], [0, 1, (1 - fu) * fv], [1, 1, fu * fv]]) {
      const o = ((side > 0 ? 0 : BODY.H) + j + b) * BODY.W * 4 + (i + a) * 4, k = (w * bodyData[o + 3]) / 255;
      for (let m = 0; m < 3; m++) out[m] += k * (bodyData[o + m] / 255) ** 2;
      out[3] += k;
    }
    return out;
  };
  if (!bodyData) return [0, 0, 0, 0];
  // The two sides cross-fade along the spine.
  const w = clamp(0.5 + x / 0.024), L = w > 0 ? one(1, Math.max(0, x)) : [0, 0, 0, 0], R = w < 1 ? one(-1, Math.max(0, -x)) : [0, 0, 0, 0];
  const a = L.map((v, m) => v * w + R[m] * (1 - w));
  return a[3] > 0.001 ? [a[0] / a[3], a[1] / a[3], a[2] / a[3], a[3]] : [0, 0, 0, 0];
}
