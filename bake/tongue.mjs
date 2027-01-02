// His tongue: a soft ribbon that lies along the jaw, slips out over his lower teeth and hangs just past his chin.
// The path and the spade shape, narrow at the lip and widest near the tip, were traced from two photos of him panting.
import { clamp, mix, ss, fbm, norm, cross, sub, lerp3, mul } from './math.mjs';
import { DOG, JAW, swing } from '../src/anatomy.js';

const { C } = await import(`./${DOG.id}/coat.mjs`);

const PATH = [[-0.0560, 0.018], [-0.0560, 0.046], [-0.0590, 0.074], [-0.0680, 0.100], [-0.0740, 0.1205], [-0.0788, 0.1345], [-0.0868, 0.1430], [-0.0965, 0.1455], [-0.1055, 0.1440]]
  .map(([y, z]) => swing([0, y, z], JAW.open - 0.26).slice(1));             // drawn with his jaw at 0.26
const WIDE = [0.0110, 0.0118, 0.0122, 0.0120, 0.0122, 0.0143, 0.0164, 0.0158, 0.0118];
const THICK = [0.0080, 0.0100, 0.0098, 0.0074, 0.0050, 0.0041, 0.0037, 0.0032, 0.0026];
const spline = (P, t) => {
  const x = clamp(t) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)), f = x - i, at = (k) => P[clamp(k, 0, P.length - 1)];
  const h = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3);
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return Array.isArray(b) ? b.map((_, k) => h(a[k], b[k], c[k], d[k])) : h(a, b, c, d);
};
export function tonguePoint(t, a) {
  const [y, z] = spline(PATH, t), e = 0.01, p0 = spline(PATH, t - e), p1 = spline(PATH, t + e);
  const l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, ty = (p1[0] - p0[0]) / l, tz = (p1[1] - p0[1]) / l;
  const round = Math.sqrt(Math.max(0, 1 - (Math.max(0, t - 0.76) / 0.24) ** 2.0)), out = ss(0.45, 0.75, t);
  const w = spline(WIDE, t) * round * (1 + 0.035 * out * Math.sin(t * 34 + (Math.cos(a) > 0 ? 0 : 2))), h = spline(THICK, t) * mix(0.35, 1, round);
  const u = Math.cos(a), v = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.8, x = u * w;
  let n = h * v + mix(0.0016, 0.0042, out) * u * u * round;                // edges lift, so it cups a little
  if (v > 0) n -= mix(0.0014, 0.0024, out) * Math.exp(-((x / 0.0030) ** 2)) * v * round;   // the crease down the middle
  return [x + 0.0035 * ss(0.5, 1, t) + n * 0.10 * out, y + n * tz, z - n * ty];           // leans a touch to his left
}
export function tongueMesh() {
  const A = 56, B = 40, pos = [], nrm = [], idx = [], uv = [];
  for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
    const t = i / A, a = (j / B) * Math.PI * 2, e = 0.004, T = Math.min(t, 0.994);
    pos.push(...tonguePoint(t, a)); uv.push(t, Math.cos(a), Math.sin(a));
    nrm.push(...norm(cross(sub(tonguePoint(T, a + e * 5), tonguePoint(T, a - e * 5)), sub(tonguePoint(T + e, a), tonguePoint(T - e, a)))));
  }
  for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = i * (B + 1) + j, b = a + 1, c = a + B + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  return { pos, nrm, idx, uv };
}
export function tongueColor(p, t, u, v) {
  const e = fbm(p, 190, 3, 71);
  let c = lerp3(C.tongueDeep, C.tongue, ss(0.10, 0.62, t));
  c = lerp3(c, C.tongueTip, 0.75 * Math.max(ss(0.72, 1, t), ss(0.72, 1, Math.abs(u)) * ss(0.4, 0.6, t)) + 0.12 * e);   // rosier at the rim and tip
  c = mul(c, 1 - (v > 0 ? 0.30 : 0.05) * Math.exp(-((u / 0.16) ** 2)));      // shaded in the crease
  return mul(c, 1 + 0.10 * e);
}
