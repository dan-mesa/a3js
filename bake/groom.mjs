// The tools every dog's coat is grown with: roots spread evenly over a surface, hairs marched over the body so they drape
// instead of poking through, and locks that gather around guide hairs. How long, which way and what colour is up to each dog.
import { add, sub, mul, mad, dot, len, norm, cross, lerp3, mix, ss, clamp, rng, fbm } from './math.mjs';
import { fullSdf, gradient } from './sculpt.mjs';
import { JAW, jawWeight } from '../src/anatomy.js';

export const rand = rng(20261225);

export function sampler(m) {
  const n = m.idx.length / 3, cdf = new Float64Array(n);
  const P = (i) => [m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]];
  const N = (i) => [m.nrm[i * 3], m.nrm[i * 3 + 1], m.nrm[i * 3 + 2]];
  let total = 0;
  for (let t = 0; t < n; t++) {
    const a = P(m.idx[t * 3]), b = P(m.idx[t * 3 + 1]), c = P(m.idx[t * 3 + 2]);
    total += len(cross(sub(b, a), sub(c, a))) / 2; cdf[t] = total;
  }
  return { total, pick() {
    const r = rand() * total;
    let lo = 0, hi = n - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cdf[mid] < r) lo = mid + 1; else hi = mid; }
    let u = rand(), v = rand(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const [a, b, c] = [0, 1, 2].map((k) => m.idx[lo * 3 + k]);
    const f = (Q) => add(add(mul(Q(a), 1 - u - v), mul(Q(b), u)), mul(Q(c), v));
    return { p: f(P), n: norm(f(N)) };
  } };
}

// ---- growing ----------------------------------------------------------
export function grow(p, n, S, layer, jit) {
  const seg = S.L / 3;
  const flow = norm(S.dir);
  let g = norm(mad(flow, n, -dot(flow, n)));
  const sw = fbm(p, 15, 2, 31) * 0.55 * (S.swirl ?? S.wave) + jit[0] * (S.swirl === undefined ? 0.16 : 0.08);    // cowlicks and swirls
  g = norm(mad(g, cross(n, g), sw));
  let d = norm(mad(mul(g, 1), n, S.lift * (0.35 + layer * 1.1)));
  const pts = [p];
  let q = p;
  for (let i = 1; i <= 3; i++) {
    const t = i / 3;
    q = mad(q, d, seg);
    const sd = fullSdf(q[0], q[1], q[2]);
    const want = S.thick * (0.12 + 0.88 * layer) * Math.pow(t, 0.55);
    let push = 0;
    if (sd < want * 0.8) push = (want * 0.8 - sd) * mix(1, 0.8, ss(0.03, 0.07, S.L));
    else if (sd > want * 1.2) push = -(sd - want * 1.2) * (1 - S.loose);
    if (Math.abs(push) > 1e-5) q = mad(q, gradient(fullSdf, q[0], q[1], q[2]), clamp(push, -0.03, 0.03));
    if (q[1] < 0.004) q = [q[0], 0.004, q[2]];
    // Lay over: steer toward the flow direction and gravity.
    const step = norm(sub(q, pts[i - 1]));
    d = norm(add(add(mul(step, 0.5), mul(flow, 0.6)), [0, -S.grav * (0.6 + t), 0]));
    pts.push(q);
  }
  if (S.wave > 0.05) {                                              // the wavy locks on his sides
    const ax = norm(sub(pts[3], pts[0])), sideways = norm(cross(ax, n));
    const calm = S.swirl === undefined || S.wave <= 1 ? 0 : ss(1, 1.6, S.wave);                 // his chest falls in long parallel locks
    const ph = mix(fbm(p, 11, 2, 41) * 9, fbm(p, 7, 2, 41) * 7, calm) + jit[1] * mix(0.7, 0.25, calm), a = S.L * 0.115 * mix(S.wave, 0.62, calm);
    pts[1] = mad(pts[1], sideways, Math.sin(ph) * a);
    pts[2] = mad(pts[2], sideways, Math.sin(ph + 2.4) * a);
    pts[3] = mad(pts[3], sideways, Math.sin(ph + 4.8) * a * 1.3);
  }
  return pts;
}

// A hair that stands off him and curls, for a woolly or wavy coat, where grow() is for one that lies along him.
//   dir   the way it is combed            rise  how far it stands up at the root: 0 along the skin, 1 straight out
//   lay   how soon it turns that way      fall  how soon its own weight takes it down        off  how far from his skin it keeps
//   curl  how far it swings out, as a share of its length      turns  how many times it comes round      turn  where in the turn it starts, which its whole lock shares
// `skin` is the distance to whatever it must stay out of.
export function growCurl(p, n, S, turn, skin = fullSdf, floor = true) {
  const N = 9, step = S.L / N, flow = norm(S.dir), side = mad(flow, n, -dot(flow, n)), g = len(side) < 0.05 ? norm(cross(n, [1, 0, 0])) : norm(side);
  let d = norm(mad(mul(g, 1 - S.rise), n, S.rise)), q = p; const mids = [p], pull = [flow[0] * S.lay / N, (flow[1] * S.lay - S.fall) / N, flow[2] * S.lay / N];
  for (let i = 1; i <= N; i++) {
    q = mad(q, d, step); const away = S.off * Math.min(1, (i / N) * 2.2), sd = skin(...q);
    if (sd < away) q = mad(q, gradient(skin, ...q), Math.min(0.02, away - sd));
    if (floor && q[1] < 0.004) q = [q[0], 0.004, q[2]];
    d = norm(add(d, pull)); if (i % 3 === 0) mids.push(q);
  }
  const ax = norm(sub(mids[3], p)), u = norm(cross(ax, Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), w = cross(u, ax), a0 = turn * Math.PI * 2;
  return mids.map((m, i) => {
    if (!i) return m; const t = i / 3, a = a0 + S.turns * Math.PI * 2 * t, r = S.curl * S.L * Math.min(1, t * 1.5);
    const o = mad(mad(m, u, (Math.cos(a) - Math.cos(a0) * (1 - t)) * r), w, (Math.sin(a) - Math.sin(a0) * (1 - t)) * r); if (floor && o[1] < 0.003) o[1] = 0.003; return o;
  });
}

export class Clumps {                                                      // guide hairs that gather neighbours
  constructor(cell) { this.cell = cell; this.map = new Map(); }
  key(p) { return p.map((v) => Math.floor(v / this.cell)); }
  put(g) { const k = this.key(g.pts[0]).join(); (this.map.get(k) ?? this.map.set(k, []).get(k)).push(g); }
  near(p, n) {
    const [a, b, c] = this.key(p);
    let best = null, bd = 1e9;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++)
      for (const g of this.map.get(`${a + i},${b + j},${c + k}`) ?? []) {
        if (dot(g.n, n) < 0.6) continue;
        const e = len(sub(g.pts[0], p));
        if (e < bd) { bd = e; best = g; }
      }
    return best;
  }
}
export const occlusion = (p, n) => {
  let o = 0;
  for (const [h, w] of [[0.02, 0.3], [0.05, 0.35], [0.11, 0.35]]) {
    const q = mad(p, n, h);
    o += w * clamp(Math.min(fullSdf(...q) / h, (q[1] + 0.02) / h));
  }
  return clamp(o * 1.05, 0.24, 1);
};
export const jitter = () => [rand() * 2 - 1, rand() * 2 - 1];

// Takes the sharpest corners off a hair, for one pulled about by its lock can fold back on itself.
export function eased(pts) {
  const Q = pts.slice();
  for (let k = 0; k < 3; k++) for (const i of [1, 2]) { const fold = dot(norm(sub(Q[i], Q[i - 1])), norm(sub(Q[i + 1], Q[i]))); if (fold < 0.45) Q[i] = lerp3(Q[i], lerp3(Q[i - 1], Q[i + 1], 0.5), 0.5 * ss(0.45, -0.3, fold)); }
  return Q;
}

export function clumped(pts, g, amount) {
  if (!g) return pts;
  const off = sub(pts[0], g.pts[0]);
  return pts.map((q, i) => {
    const t = i / 3;
    return i ? lerp3(q, mad(g.pts[i], off, 1 - t * 0.85), amount * Math.pow(t, 0.8)) : q;
  });
}
// A direction combed with his mouth shut, where the jaw it grows on has swung open. p is its root on the measured face.
export const withJaw = (d, p) => { const a = JAW.open * jawWeight(p[1], p[2]), c = Math.cos(a), s = Math.sin(a); return [d[0], c * d[1] - s * d[2], s * d[1] + c * d[2]]; };
