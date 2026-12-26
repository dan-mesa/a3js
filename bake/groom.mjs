// Grows every hair: picks a root, a flow direction, then marches the hair
// over the body so it drapes instead of poking through.
import { add, sub, mul, mad, dot, len, norm, cross, lerp3, mix, ss, clamp, rng, fbm, noise } from './math.mjs';
import { parts, fullSdf, headSdfLocal, eyeLocal, almond, lipEdge, mouthSdf, gradient, noseHull, TAIL } from './sculpt.mjs';
import { bodyColor, headColor, earColor, featherColor, tailT, C, cheekFluff } from './coat.mjs';
import { headToWorld, headDirToWorld, worldToHead, worldDirToHead, JAW, jawWeight, shut, swing } from '../src/anatomy.js';

const rand = rng(20261225);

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

// ---- where hair goes -------------------------------------------------
function bodyStyle(p, n) {
  const [x, y, z] = p, sx = Math.sign(x) || 1;
  const d = parts(x, y, z);
  const leg = Math.min(...d.legs);
  let part = 'torso', m = d.torso;
  if (d.neck < m) { part = 'neck'; m = d.neck; }
  if (leg < m - 0.004 && y < 0.4) { part = 'leg'; m = leg; }
  if (d.tail < m && z < -0.325) part = 'tail';
  let dir, L, thick, lift = 0.35, grav = 0.25, clump = 0.7, wave = 1, loose = 0.3;
  if (part === 'tail') {
    const t = tailT(p), i = Math.min(TAIL.length - 2, Math.floor(t * (TAIL.length - 1)));
    const ax = norm(sub(TAIL[i + 1], TAIL[i]));
    dir = norm(add(mul(ax, 0.85), add(mul(n, 0.42), [0, 0.0, -0.18 * ss(0.1, 0.5, t)])));
    L = mix(0.075, 0.13, ss(0.08, 0.4, t)) * mix(1, 0.85, ss(0.8, 1, t));
    thick = 0.055; lift = 0.4; grav = mix(0.3, 0.06, ss(0.55, 0.85, t)); loose = 1; clump = 0.6;
  } else if (part === 'leg') {
    const back = ss(-0.1, -0.65, n[2]);
    dir = [sx * 0.05, -1, -0.12];
    if (z > -0.1) {
      const up = ss(0.2, 0.34, y);
      L = mix(0.011, 0.06, up); thick = mix(0.006, 0.03, up);
      const feather = back * ss(0.1, 0.17, y) * ss(0.36, 0.24, y);
      L = mix(L, 0.068, feather); thick = mix(thick, 0.045, feather);
      lift = mix(0.22, 0.6, feather); loose = feather; dir[2] -= 0.45 * feather;
    } else {
      const up = ss(0.17, 0.3, y);
      L = mix(0.011, 0.066, up); thick = mix(0.006, 0.03, up);
      const breech = back * ss(0.17, 0.25, y);
      L = mix(L, 0.115, breech); thick = mix(thick, 0.055, breech);
      lift = mix(0.25, 0.55, breech); loose = breech; dir[2] -= 0.3 * breech - 0.1;
    }
    if (y < 0.05) { L = 0.0085; thick = 0.004; dir = [0, -0.5, 1]; }
    clump = mix(0.35, 0.62, ss(0.02, 0.06, L)); wave = ss(0.03, 0.06, L);
  } else {
    const under = ss(-0.35, -0.9, n[1]), top = ss(0.35, 0.95, n[1]);
    dir = [sx * 0.12, -0.95 * (1 - top) - 0.12, -0.55 - 0.45 * top];
    L = mix(0.08, 0.052, top); L = mix(L, 0.088, under);
    thick = mix(0.03, 0.026, top);
    const f = ss(0.05, 0.17, z + 0.35 * (y - 0.42));                   // ruff and chest
    const ruffDir = [clamp(x / 0.05, -1, 1) * 0.22, -1, mix(-0.5, 0.12, ss(-0.1, 0.6, n[2]))];
    dir = lerp3(dir, ruffDir, f); L = mix(L, 0.088, f); wave = mix(1, 1.7, f); thick = mix(thick, 0.036, f);
    lift = mix(lift, 0.5, f) * mix(1, 0.45, ss(0.2, 0.8, n[1])); loose = mix(0.25, 0.6, f); clump = mix(clump, 0.86, f);
    if (y > 0.56) { L *= mix(1, 0.7, ss(0.56, 0.64, y)); }
  }
  const swirl = part === 'torso' || part === 'neck' ? mix(1, 0.3, ss(1, 1.6, wave)) : wave;
  return { part, dir, L, thick, lift, grav, clump, wave, swirl, loose, tail: part === 'tail' ? 1 : 0, width: mix(0.0011, mix(0.0019, 0.00098, ss(-0.02, 0.1, z)), ss(0.01, 0.06, L)) };
}

function headStyle(open, n) {
  const h = shut(open), jaw = jawWeight(open[1], open[2]);
  const [x, y, z] = h, sx = Math.sign(x) || 1, ax = Math.abs(x);
  const [u, v, w] = eyeLocal(x, y, z);
  const er = Math.hypot(u, v, w), lip = lipEdge(...open);
  if (er < 0.0205 && w > 0 && almond(u, v) < 0.0010) return null;   // eyelid rims stay bare
  if (lip < mix(0.0007, 0.0036, jaw)) return null;                    // his lower lip shows a bare dark rim
  if (noseHull(x, y, z) < 0.0004) return null;
  let dir = [sx * 0.25, 0.05, -1];
  dir = lerp3(dir, [sx * 0.35, -0.55, -1], ss(0.012, -0.024, y) * ss(0.085, 0.05, z));
  if (z > 0.09) dir = lerp3(dir, [sx * 0.7, -0.8, -0.35], ss(-0.01, -0.03, y) * ss(0.09, 0.115, z)); // lips comb down and out
  if (er < 0.032 && w > -0.005) {                                   // sweep around the eye
    const out = norm([sx * u, v, 0]);
    dir = lerp3(dir, [out[0] * 0.8, out[1] * 0.6, -0.9], 0.4 * ss(0.032, 0.016, er));
  }
  dir = lerp3(dir, [sx * 0.30, 0.10, -1], (1 - jaw) * ss(0.016, 0.003, lip) * ss(0.115, 0.09, z));   // combed back along the smile, not over it
  let L = 0.0095;
  L = mix(L, 0.0048, ss(0.064, 0.1, z));
  const lid = ss(0.028, 0.017, er) * (w > 0 ? 1 : 0);
  L = mix(L, 0.0024, ss(0.032, 0.018, er));                         // sleek lids, nothing hanging over the eye
  L = mix(0.0030, L, ss(0.002, 0.012, lip));             // sleek along the lips
  const chin = ss(0.095, 0.115, z) * ss(-0.030, -0.040, y);
  L = mix(L, mix(0.0018, 0.0034, ss(0.002, 0.010, lip)), chin); dir = lerp3(dir, [sx * 0.25, -0.9, -0.6], chin * ss(-0.045, -0.052, y));
  // Cheek hair lengthens gradually into the ruff, so the face has no hard edge.
  // It stands off the skin in soft locks that fall back and down, longest along the jaw where it spills over the ruff.
  const cheek = cheekFluff(h) * ss(0.024, 0.036, er) * ss(0.004, 0.016, lip);
  L = mix(L, mix(0.021, 0.043, Math.max(ss(-0.012, -0.046, y), 0.8 * ss(0.030, -0.005, z))) * mix(0.72, 1.28, fbm(h, 60, 2, 77) + 0.5), cheek);
  dir = lerp3(dir, [sx * 0.34, mix(-0.55, -1.0, ss(-0.018, -0.05, y)), -0.9], cheek);
  const back = ss(0.012, -0.05, z);
  L = mix(L, 0.026, back);
  const mane = ss(0.016, -0.03, z) * ss(0.03, -0.01, y) * ss(0.022, 0.042, ax);
  L = mix(L, 0.066, mane);
  dir = lerp3(dir, [sx * 0.6, -0.8, -0.7], Math.max(mane, back * ss(0.0, -0.03, y)));
  const throat = ss(-0.06, -0.076, y) * ss(0.055, 0.012, z);
  L = mix(L, 0.05, throat); dir = lerp3(dir, [sx * 0.15, -1, -0.7], throat);
  const f = ss(0.02, 0.06, L), k = cheek * (1 - mane) * (1 - throat);
  const s = {
    part: 'head', dir, L, thick: mix(0.0034, 0.05, f) + 0.004 * ss(0.005, 0.02, L), lift: mix(mix(0.2, 0.05, Math.max(lid, chin)), 0.42, f), grav: 0.2 * f,
    clump: mix(0.22, 0.6, f), wave: f, loose: f * 0.7, width: mix(mix(0.00046, 0.00034, lid), 0.0011, ss(0.006, 0.05, L)), fluff: k,
  };
  const soft = { thick: mix(0.011, 0.021, ss(0.022, 0.043, L)), lift: 0.46, grav: 0.34, clump: 0.66, wave: 0.62, loose: 0.55, width: 0.00066 };
  for (const q in soft) s[q] = mix(s[q], soft[q], k);
  return s;
}

// ---- growing ----------------------------------------------------------
function grow(p, n, S, layer, jit) {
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

class Clumps {                                                      // guide hairs that gather neighbours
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
const occlusion = (p, n) => {
  let o = 0;
  for (const [h, w] of [[0.02, 0.3], [0.05, 0.35], [0.11, 0.35]]) {
    const q = mad(p, n, h);
    o += w * clamp(Math.min(fullSdf(...q) / h, (q[1] + 0.02) / h));
  }
  return clamp(o * 1.05, 0.24, 1);
};
const jitter = () => [rand() * 2 - 1, rand() * 2 - 1];

function clumped(pts, g, amount) {
  if (!g) return pts;
  const off = sub(pts[0], g.pts[0]);
  return pts.map((q, i) => {
    const t = i / 3;
    return i ? lerp3(q, mad(g.pts[i], off, 1 - t * 0.85), amount * Math.pow(t, 0.8)) : q;
  });
}

export function groomBody(m, count) {
  const S = sampler(m), out = [], clumps = new Clumps(0.016);
  const valid = (r) => fullSdf(...r.p) > -0.004;
  for (let i = 0; i < 9000; i++) {
    const r = S.pick(); if (!valid(r)) continue;
    clumps.put({ ...r, id: rand(), pts: grow(r.p, r.n, bodyStyle(r.p, r.n), 0.25 + rand() * 0.75, jitter()) });
  }
  while (out.length < count) {
    const r = S.pick(); if (!valid(r)) continue;
    const st = bodyStyle(r.p, r.n);
    const paw = r.p[1] < 0.02 && r.n[1] < -0.5;
    if (paw) continue;
    if (st.L < 0.02 ? false : rand() > 0.92) continue;
    const layer = Math.pow(rand(), 0.75), g = clumps.near(r.p, r.n);
    st.L *= 0.72 + rand() * 0.45;
    const stray = rand() < 0.045;
    const pts = clumped(grow(r.p, r.n, st, stray ? 1.25 : layer, jitter()), g, stray ? 0.1 : st.clump * (0.75 + rand() * 0.35));
    const lock = g ? g.id : 0.5, streak = rand();
    const col = bodyColor(r.p, r.n, st.part, lock, streak, lerp3(pts[0], pts[3], 0.6));
    out.push({ pts, n: r.n, L: st.L, col, ao: occlusion(mad(r.p, r.n, 0.012), r.n) * mix(0.5, 1, layer), width: st.width * (0.75 + rand() * 0.5), rnd: rand(), soft: ss(0.02, 0.1, st.L), tail: st.tail });
  }
  return out;
}

// Hair that grows under an ear has to stay under it.
let earSamples = null;
function throughEar(pts) {
  if (!earSamples) { earSamples = []; for (let i = 0; i <= 18; i++) for (let j = -5; j <= 5; j++) earSamples.push(earFrame(i / 18, j / 5)); }
  for (const q of pts) {
    const h = worldToHead(q); h[0] = Math.abs(h[0]);
    if (h[0] < 0.028 || h[1] < -0.02 || h[2] < -0.08 || h[2] > 0.06) continue;
    let best = 1e9, F = null;
    for (const s of earSamples) { const d = sub(h, s.p), e = dot(d, d); if (e < best) { best = e; F = s; } }
    if (best < 0.011 ** 2 && dot(sub(h, F.p), F.N) > -0.001) return true;
  }
  return false;
}
const withJaw = (d, p) => { const a = JAW.open * jawWeight(p[1], p[2]), c = Math.cos(a), s = Math.sin(a); return [d[0], c * d[1] - s * d[2], s * d[1] + c * d[2]]; };
export function groomHead(m, count) {
  const S = sampler(m), out = [], clumps = new Clumps(0.011);
  for (let i = 0; i < 9000; i++) {
    const r = S.pick(), st = headStyle(r.p, r.n); if (!st) continue;
    const p = headToWorld(r.p), n = headDirToWorld(r.n);
    st.dir = headDirToWorld(withJaw(st.dir, r.p));
    clumps.put({ p, n, id: rand(), pts: grow(p, n, st, 0.25 + rand() * 0.75, jitter()) });
  }
  while (out.length < count) {
    const r = S.pick();
    const st = headStyle(r.p, r.n); if (!st) continue;
    const p = headToWorld(r.p), n = headDirToWorld(r.n);
    if (fullSdf(...p) < -0.006) continue;
    st.dir = headDirToWorld(withJaw(st.dir, r.p));
    const layer = Math.pow(rand(), 0.75), g = clumps.near(p, n), jit = jitter();
    st.L *= 0.75 + rand() * 0.4;
    // Nothing hangs across his open mouth: a hair that would is trimmed until it clears it.
    let pts = clumped(grow(p, n, st, layer, jit), g, st.clump), tries = 0;
    const across = () => pts.slice(1).some((q) => mouthSdf(...worldToHead(q)) < -0.0012);
    while (across() && tries++ < 4) { st.L *= 0.6; pts = clumped(grow(p, n, st, layer, jit), g, st.clump * 0.4); }
    if (tries > 4) continue;
    if (st.L > 0.014 && throughEar(pts.slice(1))) continue;
    const col = headColor(shut(r.p), r.n, g ? g.id : 0.5, rand(), shut(worldToHead(lerp3(pts[0], pts[3], 0.55))), lipEdge(...r.p));
    // Long hair hangs clear of the crease it grows from, so it is lit by where it ends up.
    const open = Math.max(occlusion(mad(p, n, 0.006), n), mix(0.45, 0.78, ss(0.02, 0.06, st.L)));
    out.push({ pts, n, L: st.L, col, ao: open * mix(mix(0.62, 0.44, st.fluff), 1, layer), width: st.width * (0.75 + rand() * 0.5), rnd: rand(), soft: ss(0.03, 0.1, st.L) });
  }
  // Whiskers: rows along the flews, and a few long ones under the chin.
  for (const s of [1, -1]) for (let i = 0; i < 13; i++) {
    const chin = i >= 9, row = i % 3, k = Math.floor(i / 3);
    let h = chin ? swing([s * (0.006 + rand() * 0.012), -0.066, 0.08 + rand() * 0.03], JAW.open) : [s * 0.03, -0.027 - row * 0.005, 0.082 + k * 0.009 + rand() * 0.004];
    for (let j = 0; j < 8; j++) { const e = headSdfLocal(...h), gr = gradient(headSdfLocal, ...h); h = mad(h, gr, -e); }
    const n = gradient(headSdfLocal, ...h);
    const L = chin ? 0.03 + rand() * 0.03 : 0.03 + rand() * 0.035;
    const dir = norm(add(n, chin ? [s * 0.3, -0.6, 0.1 - rand() * 0.4] : [s * 0.3, -0.3 - row * 0.2 + rand() * 0.2, -0.25 - rand() * 0.6]));
    const pts = [0, 1, 2, 3].map((t) => headToWorld(add(mad(h, dir, (L * t) / 3), [0, -0.0016 * t * t, -0.0014 * t * t])));
    out.push({ pts, n: headDirToWorld(n), head: true, L: 0.03, col: C.white, ao: 1, width: 0.0002, rnd: rand(), soft: 0.1 });
  }
  return out;
}

// ---- ears: folded sheets ---------------------------------------------
// Rise from the skull, then tip forward and outward like his.
// A folded triangular flap: out from the top corner of the skull, over the fold, down to a point.
const EAR = [[0.033, 0.030, -0.026], [0.0490, 0.0480, -0.033], [0.0680, 0.0475, -0.031], [0.0855, 0.0270, -0.021], [0.0975, -0.0080, -0.008]];
const EAR_W = [0.030, 0.033, 0.0280, 0.0175, 0.0008];
const EAR_THICK = 0.0017;
function curve(P, t) {
  const x = clamp(t, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)), f = x - i;
  const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
  const h = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3);
  return Array.isArray(b) ? b.map((_, k) => h(a[k], b[k], c[k], d[k])) : h(a, b, c, d);
}
export function earFrame(t, side) {
  const c = curve(EAR, t), T = norm(sub(curve(EAR, Math.min(1, t + 0.02)), curve(EAR, Math.max(0, t - 0.02))));
  let W = norm(lerp3([-0.62, -0.05, 0.78], [-0.74, -0.05, 0.67], ss(0, 0.8, t)));
  W = norm(mad(W, T, -dot(W, T)));
  const N = norm(cross(W, T));                                      // points to the back of the ear
  const w = Math.max(0.0015, curve(EAR_W, t));
  const cup = mix(0.010, 0.0022, ss(0.35, 0.8, t)) + 0.005 * ss(0.15, 0.4, t) * ss(0.75, 0.5, t); // the fold rolls over, no square corners
  const p = mad(mad(c, W, side * w), N, -cup * side * side);
  const root = ss(0.50, 0.06, t) * ss(0, 0.9, side);                    // the front edge runs down into the brow, closing the opening
  p[1] -= 0.028 * root; p[0] -= 0.004 * root;
  const nn = norm(mad(N, W, (2 * cup * side) / w * 0.7));
  return { p, T, W, N: nn };
}
export function earMesh(s) {
  const A = 22, B = 14, pos = [], nrm = [], idx = [], uv = [];
  for (const f of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
      const t = i / A, side = (j / B) * 2 - 1, F = earFrame(t, side);
      const q = mad(F.p, F.N, f * EAR_THICK * Math.sqrt(1 - side * side) * (1 - 0.6 * t));
      pos.push(q[0] * s, q[1], q[2]); nrm.push(F.N[0] * f * s, F.N[1] * f, F.N[2] * f); uv.push(t, side, f);
    }
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) {
      const a = base + i * (B + 1) + j, b = a + 1, c = a + B + 1, d = c + 1;
      if (f * s > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
    }
  }
  return { pos, nrm, idx, uv };
}
// Keeps a point on the underside of the flap, so feathering can only show below or behind it.
let flapGrid = null;
function tuckUnder(q) {
  if (!flapGrid) { flapGrid = []; for (let i = 0; i <= 24; i++) for (let j = -7; j <= 7; j++) flapGrid.push(earFrame(i / 24, j / 7)); }
  let best = null, bd = 1e9;
  for (const F of flapGrid) { const v = sub(q, F.p), e = dot(v, v) - dot(v, F.N) ** 2 * 0.75; if (e < bd) { bd = e; best = F; } }
  if (bd > 0.011 ** 2 + 0.25 * dot(sub(q, best.p), best.N) ** 2) return q;    // clear of the flap already
  const h = dot(sub(q, best.p), best.N);
  return h > -0.006 ? mad(q, best.N, -0.006 - h) : q;
}
const TUFTS = 2200;
export function groomEars(count, feathers) {
  const out = [], mirror = (s) => ([x, y, z]) => [x * s, y, z];
  const push = (s, h, N, L, col, ao, width, soft) => {
    const m = mirror(s);
    out.push({ pts: h.map((v) => headToWorld(m(v))), n: headDirToWorld(m(N)), head: true, L, col, ao, width: width * (0.75 + rand() * 0.5), rnd: rand(), soft });
  };
  // The flap itself wears short sleek fur, so its folded shape stays crisp.
  while (out.length < count) {
    const s = rand() < 0.5 ? 1 : -1, back = rand() < 0.6, f = back ? 1 : -1;
    const t = Math.pow(rand(), 0.85) * 0.99, rim = rand() < 0.2;
    if (rand() > 0.25 + 0.75 * curve(EAR_W, t) / 0.034) continue;      // even cover as the flap narrows
    const side = rim ? (rand() < 0.5 ? -1 : 1) * (0.93 + rand() * 0.07) : rand() * 2 - 1;
    const F = earFrame(t, side), N = mul(F.N, f);
    const cell = Math.floor(t * 9) * 31 + Math.floor((side + 1) * 5) * 7 + (back ? 3 : 0) + (s > 0 ? 501 : 0);
    const lock = noise(cell * 1.37, 3.1, 9.2) * 0.5 + 0.5;
    // Longer hair only inside the opening, and a small tuft where the ear meets the forehead.
    const inner = back ? 0 : ss(0.42, 0.1, t) * ss(0.9, 0.3, side), tuft = back ? ss(0.2, 0.05, t) * ss(0.1, 0.8, side) : 0;
    let L = mix(0.0085, 0.0105, ss(0.7, 1, t));
    L = mix(mix(L, 0.027, inner), 0.014, tuft) * (0.75 + rand() * 0.5);
    if (rand() < 0.008) L *= 1.6;                                      // a few flyaways
    let d = add(mul(F.T, 0.9), mul(N, mix(0.16, 0.3, Math.max(inner, tuft))));
    d = norm(mad(d, F.W, side * 0.18 + (rand() - 0.5) * 0.3));
    if (inner > 0) d = norm(lerp3(d, [0.85, 0.12 + rand() * 0.2, 0.1 - rand() * 0.3], 0.85 * inner)); // sweeps outward across the opening
    let q = mad(F.p, N, EAR_THICK * Math.sqrt(1 - side * side) * (1 - 0.6 * t));
    const h = [q];
    for (let k = 1; k <= 3; k++) { q = mad(q, d, L / 3); d = norm(add(d, [0, -0.12 - 0.3 * inner, 0])); h.push(q); }
    push(s, h, N, L, earColor(t, side, back, lock, rand(), h[0].map((v, k) => (k ? v : v * s))),
      back ? 0.95 : mix(0.75, 0.92, ss(0.1, 0.6, t)), mix(0.00055, 0.0009, Math.max(inner, tuft)), 0.1 + 0.4 * Math.max(inner, tuft));
  }
  // Soft tufts where each ear meets the skull, sweeping up and back over the fold.
  for (let i = 0; i < TUFTS; i++) {
    const s = rand() < 0.5 ? 1 : -1, id = Math.floor(rand() * 26), r = rng(id * 53 + (s > 0 ? 11 : 9001));
    const u = r(), len0 = r(), tone = r(), phase = r() * 6.28, sw = r() - 0.5;
    let h0 = [mix(0.022, 0.054, u) + (rand() - 0.5) * 0.010, mix(0.05, 0.02, u * u), mix(-0.024, -0.002, u) + (rand() - 0.5) * 0.014];
    for (let k = 0; k < 6; k++) h0 = mad(h0, gradient(headSdfLocal, ...h0), -headSdfLocal(...h0));
    const N = gradient(headSdfLocal, ...h0), L = mix(0.018, 0.038, len0 * len0) * (0.65 + rand() * 0.45);
    let d = norm(add(mul(N, 0.4 + 0.35 * r() + 0.15 * rand()), [0.45 + sw * 0.9, mix(0.18, -0.30, u), -0.95]));
    let q = h0; const h = [q];
    for (let k = 1; k <= 3; k++) {
      q = mad(q, d, L / 3); q = add(q, [0.0026 * Math.sin(phase + k * 2), 0.0014 * Math.cos(phase + k * 1.6), 0]);
      d = norm(add(d, [0.10, -0.10 - 0.12 * k * len0, -0.10])); h.push(q);
    }
    push(s, h, N, L, featherColor(tone * 0.75 + 0.02, rand()), 0.9, 0.00052, 0.7);
  }
  // Feathering: long wavy hair hanging from beneath the flap, in layers from his cheek out to the edge of the ear, so
  // it fills the space beside his face and runs down into the ruff.
  const LOCKS = 84;
  for (let i = 0; i < feathers; i++) {
    const s = rand() < 0.5 ? 1 : -1, id = Math.floor(rand() * LOCKS), r = rng(id * 97 + (s > 0 ? 7 : 5003));
    const u = r(), a = r(), len0 = r(), tone = r(), phase = r() * 6.28, wave = 0.6 + 0.9 * r(), flick = r();
    const F = earFrame(0.04 + 0.58 * u + (rand() - 0.5) * 0.06, mix(-0.95, 0.8, a) + (rand() - 0.5) * 0.18);
    const N = norm([0.8, 0.1, mix(-0.4, 0.6, a)]);
    const L = mix(0.076, 0.146, len0) * mix(1, 0.78, a) * mix(1.06, 0.86, u) * (0.6 + rand() * 0.5);
    let d = norm([mix(0.22, 0.02, u) + 0.16 * (r() - 0.5) + (rand() - 0.5) * 0.12, -0.8, mix(-0.35, 0.05, a) + (rand() - 0.5) * 0.14]);
    let q = mad(F.p, F.N, -EAR_THICK); const h = [q];
    for (let k = 1; k <= 3; k++) {
      q = mad(q, d, L / 3);
      d = norm(add(d, [mix(-0.10, k === 2 ? 0.34 : -0.06, flick * flick), -0.6, 0.06 * Math.sin(phase + k * 2.1)]));
      const e = headSdfLocal(...q), lift = mix(mix(0.010, 0.022, u), mix(0.014, 0.046, u), ss(0.015, -0.03, q[1])) + 0.010 * rand();
      if (e < lift) q = mad(q, gradient(headSdfLocal, ...q), lift - e);
      q = add(q, [0.0030 * wave * Math.sin(phase + k * 1.9), 0, 0.0040 * wave * Math.cos(phase + k * 1.7)]);
      q = tuckUnder(q);
      h.push(q);
    }
    const s1 = norm(sub(h[1], h[0])), s2 = norm(sub(h[2], h[1])), s3 = norm(sub(h[3], h[2]));
    if (dot(s1, s2) < 0.55 || dot(s2, s3) < 0.55) continue;             // no kinks
    // Chocolate against his cheek, sun-faded taupe toward the outside.
    push(s, h, N, L, featherColor(clamp(tone * 0.62 + mix(-0.14, 0.20, u) + (s < 0 ? -0.08 : 0), -0.1, 1), rand()), mix(0.72, 0.9, u), 0.00085, 0.8);
  }
  return out;
}
export { occlusion, C, worldToHead, worldDirToHead, rand };
