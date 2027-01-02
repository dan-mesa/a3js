// Wolfie's coat: thick, woolly and standing well off him, in loose curls over his back, longer and looser on his head. His whole outline is hair.
import { add, sub, mul, mad, dot, len, norm, cross, lerp3, mix, ss, clamp, fbm } from '../math.mjs';
import { parts, fullSdf, headSdfLocal, eyeLocal, almond, lipEdge, mouthSdf, gradient, noseHull, TAIL, onTail } from '../sculpt.mjs';
import { rand, sampler, growCurl, Clumps, clumped, eased, occlusion, withJaw } from '../groom.mjs';
import { bodyColor, tailColor, headColor, earHair, C } from './coat.mjs';
import { EAR, EAR_WIDE } from './shape.mjs';
import { headToWorld, headDirToWorld, worldToHead, jawWeight, shut, unstretch } from '../../src/anatomy.js';

const BODY = 90000, NOOKS = 7000, HEAD = 56000, EARS = 27000, WOOL = 0.36;                 // hairs, and how many of those on his body are the short wool underneath
export const groom = (body, head) => [...groomBody(body, BODY), ...groomHead(head, HEAD), ...groomEars(EARS)];
const spread = (k) => (rand() - 0.5) * k;

// A lock leans and lights as one, which is what makes curls read as curls.
function shade(n, pts, by = 0.55) { return norm(mad(n, norm(sub(pts[3], pts[0])), by)); }

// ---- his body -----------------------------------------------------------------
function along(p) {                                                          // the nearest place on his tail: how far along, which way it runs, and out from the middle of it
  let best = 1e9, out = null;
  for (let i = 0; i < TAIL.length - 1; i++) {
    const a = TAIL[i].slice(0, 3), d = sub(TAIL[i + 1].slice(0, 3), a), h = clamp(dot(sub(p, a), d) / dot(d, d)), e = sub(p, mad(a, d, h));
    if (len(e) < best) { best = len(e); out = { t: (i + h) / (TAIL.length - 1), way: norm(d), out: norm(e) }; }
  }
  return out;
}
function bodyStyle(p, n) {
  const [x, y, z] = p, sx = Math.sign(x) || 1, d = parts(x, y, z), leg = Math.min(...d.legs);
  let part = 'torso', m = d.torso; if (d.neck < m) { part = 'neck'; m = d.neck; } if (leg < m - 0.004 && y < 0.4) { part = 'leg'; m = leg; } if (d.tail < m && onTail(p)) part = 'tail';
  const swirl = fbm(p, 11, 2, 31), S = { part, rise: 0.66, lay: 1.2, fall: 0.7, off: 0.010, curl: 0.21, turns: 1.0, clump: 0.82, soft: 0.28, width: 0.00112 };
  if (part === 'tail') {
    const A = along(p), plume = ss(0.06, 0.35, A.t); S.at = A;
    return Object.assign(S, { dir: add(mul(A.way, 1), mul(n, 0.55)), L: mix(0.050, 0.084, plume) * mix(1, 0.72, ss(0.85, 1, A.t)), rise: 0.55, lay: 0.6, fall: 0.35, curl: 0.13, turns: 0.8, soft: 0.75, clump: 0.72, off: 0.006, width: 0.00105 });
  }
  if (part === 'leg') {
    const up = ss(0.24, 0.38, y), foot = ss(0.060, 0.030, y), hind = z < -0.1;
    Object.assign(S, { dir: [sx * 0.10 + swirl * 0.5, -1, -0.12], L: mix(mix(0.036, 0.031, hind ? ss(0.2, 0.1, y) : 0), 0.043, up), rise: 0.60, lay: 1.1, fall: 0.9, curl: 0.18 });
    if (hind) S.L = mix(S.L, 0.046, ss(0.20, 0.30, y));
    S.dir = lerp3(S.dir, [swirl * 0.3, -0.75, 0.75], foot); S.L = mix(S.L, 0.026, foot); S.rise = mix(S.rise, 0.45, foot); S.off = mix(S.off, 0.004, foot);
    return S;
  }
  const top = ss(0.3, 0.9, n[1]), under = ss(-0.35, -0.85, n[1]), chest = ss(0.35, 0.8, n[2]) * ss(0.06, 0.14, z);
  S.dir = [sx * 0.15 * (1 - top) + swirl * 0.7, -0.8 * (1 - top) - 0.1, -0.5 - 0.5 * top + swirl * 0.4];
  S.L = mix(0.044, 0.047, top); S.curl = mix(0.20, 0.25, top); S.rise = mix(0.62, 0.74, top);
  S.L = mix(S.L, 0.034, under); S.dir = lerp3(S.dir, [0, -0.6, -0.6], under); S.rise = mix(S.rise, 0.45, under);
  S.dir = lerp3(S.dir, [x * 2, -1, 0.05], chest); S.L = mix(S.L, 0.058, chest); S.fall = mix(S.fall, 1.3, chest); S.curl = mix(S.curl, 0.07, chest); S.soft = mix(S.soft, 0.5, chest);
  if (part === 'neck') { S.L = mix(S.L, 0.058, 0.8); S.curl += 0.02; }
  return S;
}
function groomBody(m, count) {
  const S = sampler(m), out = [], clumps = new Clumps(0.026), valid = (r) => fullSdf(...r.p) > -0.004 && !(r.p[1] < 0.014 && r.n[1] < -0.3);
  for (let i = 0; i < 3600; i++) { const r = S.pick(); if (!valid(r)) continue; const st = bodyStyle(r.p, r.n), turn = rand(); st.L *= 0.85 + rand() * 0.35; clumps.put({ ...r, id: rand(), turn, pts: growCurl(r.p, r.n, st, turn) }); }
  while (out.length < count) {
    const r = S.pick(); if (!valid(r)) continue;
    if (out.length < NOOKS && occlusion(mad(r.p, r.n, 0.014), r.n) > 0.42) continue;                        // extra where he folds, for that skin is drawn out when he bows
    const st = bodyStyle(r.p, r.n), g = clumps.near(r.p, r.n), wool = rand() < WOOL, lock = g?.id ?? 0.5, streak = rand(), layer = Math.pow(rand(), 0.7);
    if (wool) { st.L = Math.min(0.0235, st.L * 0.5); st.width *= 1.15; } else st.L *= mix(0.72, 1.08, layer);
    const stray = rand() < 0.05, pts = clumped(growCurl(r.p, r.n, { ...st, rise: clamp(st.rise + spread(0.3)) }, (g?.turn ?? 0) + spread(stray ? 1 : 0.3)), g, wool ? 0.45 : stray ? 0.1 : st.clump * (0.55 + rand() * 0.5));
    const seen = lerp3(pts[0], pts[3], 0.5), col = st.part === 'tail' ? tailColor(st.at.t, st.at.out[2] * -1, lock, streak) : bodyColor(r.p, r.n, st.part, lock, streak, seen);
    out.push({ pts, n: shade(r.n, g?.pts ?? pts), L: st.L, col, ao: mix(0.34, 1, occlusion(mad(r.p, r.n, 0.014), r.n)) * (wool ? 0.55 : mix(0.62, 1, layer)), width: st.width * (0.75 + rand() * 0.5), rnd: rand(), soft: st.soft, tail: st.part === 'tail' ? 1 : 0 });
  }
  return out;
}

// ---- his head, in head space ------------------------------------------------------
function headStyle(at, n) {
  const open = unstretch(at), m = shut(open), jaw = jawWeight(open[1], open[2]), [x, y, z] = m, ax = Math.abs(x), sx = Math.sign(x) || 1;
  const [u, v, w] = eyeLocal(x, y, z), er = Math.hypot(u, v, w), lip = lipEdge(...open), near = noseHull(...at);
  if (er < 0.0205 && w > 0 && almond(u, v) < 0.0012) return null;
  if (lip < mix(0.0012, 0.0036, jaw) || near < 0.0006) return null;
  const S = { dir: [sx * 0.5, -0.9, -0.4], L: 0.046, rise: 0.55, lay: 1.3, fall: 0.9, off: 0.006, curl: 0.16, turns: 1.0, clump: 0.74, soft: 0.45, width: 0.00068 };
  const put = (o, k) => { if (k <= 0) return; for (const q in o) S[q] = q === 'dir' ? lerp3(S.dir, o.dir, k) : mix(S[q], o[q], k); };
  // Crown: tousled, up and out. Lower over his brow it is short and tightly curled.
  put({ dir: [x * 20, 0.9, mix(-0.9, 0.45, ss(-0.035, 0.03, z))], L: 0.072, rise: 0.86, lay: 0.6, fall: 0.30, curl: 0.20, turns: 0.9, clump: 0.80 }, ss(0.012, 0.036, y) * ss(0.046, 0.024, z));
  put({ dir: [x * 10, 0.5, 0.35], L: 0.034, rise: 0.74, lay: 0.5, fall: 0.7, curl: 0.33, turns: 1.2, clump: 0.95 }, ss(0.020, 0.032, y) * ss(0.022, 0.040, z));
  put({ dir: [sx * 0.5, -0.5, -1], L: 0.044, rise: 0.6 }, ss(0.0, -0.04, z) * ss(0.045, 0.02, y));                                         // the back of his head
  // Muzzle: parted down the bridge, out to either side and down, hiding the lip.
  const long = ss(0.056, 0.074, z);
  put({ dir: [sx * 1, mix(0.10, -0.25, ss(0.006, 0.02, ax)), mix(0.05, 0.45, ss(0.085, 0.112, z))], L: mix(0.028, 0.050, ss(0.003, 0.018, ax)), rise: 0.64, lay: 0.9, fall: 1.25, curl: 0.20, clump: 0.90, off: 0.005 }, long * ss(-0.030, -0.012, y));
  put({ dir: [sx * 0.75, -1, mix(0.12, 0.60, ss(0.085, 0.112, z))], L: 0.050, rise: 0.62, lay: 1.0, fall: 1.2, curl: 0.21, clump: 0.92, off: 0.005 }, long * ss(-0.014, -0.032, y) * (1 - jaw));
  put({ dir: [sx * 0.9, -0.15, 0.1], L: 0.026 }, ss(0.050, 0.060, z) * ss(0.084, 0.066, z) * ss(0.020, 0.008, ax) * ss(-0.02, 0.0, y));      // between his eyes
  put({ dir: [sx * 0.35, -1, 0.15], L: 0.044, rise: 0.45, lay: 0.8, fall: 1.2, curl: 0.15 }, jaw * ss(0.040, 0.075, z));                       // beard
  put({ dir: [sx * 0.2, -1, -0.35], L: 0.040, rise: 0.5 }, ss(-0.060, -0.078, y) * ss(0.065, 0.03, z));                                        // throat
  put({ L: 0.007, rise: 0.25, off: 0.001, curl: 0.03, width: 0.0006, dir: [sx * 0.6, 0.1, -1] }, ss(0.005, 0.000, near) * ss(-0.030, -0.014, y) * ss(0.018, 0.008, ax));       // velvet where the nose begins
  put({ L: 0.022 }, ss(0.008, 0.001, near) * ss(0.020, 0.010, ax));
  put({ dir: [sx * 1.2, -0.9, -0.2], L: 0.009, rise: 0.15, lay: 1.6, curl: 0.03, off: 0.001 }, ss(0.120, 0.128, z) * ss(-0.022, -0.030, y) * ss(0.017, 0.009, ax) * (1 - jaw));                      // under his nose, out of its way
  // Around each eye it is short, and swept away from it, so that he can see.
  const out = norm([sx * u, v, 0.15]); put({ dir: v > 0 ? lerp3(out, [sx * 0.6, -0.15, 1], 0.35 * ss(0.021, 0.030, er)) : out, L: mix(0.008, v > 0 ? 0.034 : 0.022, ss(0.016, 0.029, er)), rise: 0.42, lay: 0.3, fall: v > 0 ? 0.5 : 0.6, off: 0.001, curl: 0.08, width: 0.0006 }, ss(0.034, 0.024, er) * ss(-0.010, 0.0, w));
  put({ dir: [sx * 0.35, -1, 0.1], L: 0.040, rise: 0.40, fall: 1.2 }, ss(0.038, 0.048, ax) * ss(-0.045, -0.015, z) * ss(0.03, 0.0, z) * ss(0.045, 0.02, y));                                     // under his ears
  return Object.assign(S, { m, lip, near, open });
}
function groomHead(mesh, count) {
  const S = sampler(mesh), out = [], clumps = new Clumps(0.017);
  const one = (r, st, turn) => { st.dir = headDirToWorld(withJaw(st.dir, st.open)); const p = headToWorld(r.p), n = headDirToWorld(r.n); return { p, n, pts: growCurl(p, n, st, turn) }; };
  for (let i = 0; i < 2600; i++) { const r = S.pick(), st = headStyle(r.p, r.n); if (!st) continue; const turn = rand(); st.L *= 0.85 + rand() * 0.4; clumps.put({ ...one(r, st, turn), id: rand(), turn }); }
  while (out.length < count) {
    const r = S.pick(), st = headStyle(r.p, r.n); if (!st) continue; const p0 = headToWorld(r.p); if (fullSdf(...p0) < -0.006) continue;
    const g = clumps.near(p0, headDirToWorld(r.n)), lock = g?.id ?? 0.5, streak = rand(), layer = Math.pow(rand(), 0.7), under = rand() < 0.16, dir = st.dir, stray = rand() < 0.10; if (stray) { st.L *= 0.8 + rand() * 0.5; st.curl *= 1.5; } if (under) st.L = Math.min(st.L, 0.022); else st.L *= mix(0.70, 1.1, layer);
    const grown = () => { st.dir = dir; const h = one(r, st, (g?.turn ?? 0) + spread(stray ? 1 : 0.34)); h.pts = eased(clumped(h.pts, g && len(sub(g.pts[3], g.pts[0])) < st.L * 2 ? g : null, stray ? 0.1 : under ? 0.4 : st.clump * (0.45 + rand() * 0.6))); return h; };
    // It may hang over the edge of his lip at the sides, but never across the front of his open mouth.
    let h = grown(), tries = 0; const across = () => [0.4, 0.7, 1, 1.35, 1.7, 2, 2.35, 2.7, 3].map((k) => { const i = Math.min(2, Math.floor(k)); return lerp3(h.pts[i], h.pts[i + 1], k - i); }).some((q) => { const o = unstretch(worldToHead(q)); if (mouthSdf(...o) < -0.0015 && Math.abs(o[0]) < 0.030) return true;
      const [u, v, w] = eyeLocal(...o); return w > 0 && w < 0.03 && Math.hypot(u, v) < 0.0090; });                       // nor across his eye
    while (across() && tries++ < 4) { st.L *= 0.62; h = grown(); } if (tries > 4) continue;
    const seen = shut(unstretch(worldToHead(lerp3(h.pts[0], h.pts[3], 0.6)))), col = headColor(st.m, r.n, lock, streak, seen, st.lip, st.near);
    out.push({ pts: h.pts, n: shade(h.n, g?.pts ?? h.pts, 0.45), L: st.L, col, ao: Math.max(occlusion(mad(h.p, h.n, 0.010), h.n), 0.55) * (under ? 0.6 : mix(0.62, 1, layer)), width: st.width * (0.75 + rand() * 0.5), rnd: rand(), soft: st.soft * ss(0.015, 0.04, st.L), ear: 0 });
  }
  return out;
}

// ---- his ears -------------------------------------------------------------------------
function curve(P, t) {
  const x = clamp(t, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)), f = x - i, at = (k) => P[clamp(k, 0, P.length - 1)], h = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3);
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; return Array.isArray(b) ? b.map((_, k) => h(a[k], b[k], c[k], d[k])) : h(a, b, c, d);
}
function flap(t, side) {
  const c = curve(EAR, t), T = norm(sub(curve(EAR, Math.min(1, t + 0.02)), curve(EAR, Math.max(0, t - 0.02)))); let W = [-0.22, 0, 0.97]; W = norm(mad(W, T, -dot(W, T)));
  const N = norm(cross(W, T)), w = curve(EAR_WIDE, t), cup = 0.006; return { p: mad(mad(c, W, side * w), N, -cup * side * side), T, W, N: norm(mad(N, W, (1.4 * cup * side) / w)) };
}
const share = (t) => ss(0.02, 0.42, t);                                      // how much of his ear's swing each part of it takes
export function earMesh(s) {
  const A = 20, B = 12, pos = [], nrm = [], idx = [], uv = [], ear = [];
  for (const f of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) { const t = i / A, side = (j / B) * 2 - 1, F = flap(t, side), q = mad(F.p, F.N, f * 0.0016 * Math.sqrt(1 - side * side)); pos.push(q[0] * s, q[1], q[2]); nrm.push(F.N[0] * f * s, F.N[1] * f, F.N[2] * f); uv.push(t, side, f); ear.push(share(t)); }
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = base + i * (B + 1) + j, b = a + 1, c = a + B + 1, d = c + 1; if (f * s > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
  }
  return { pos, nrm, idx, uv, ear };
}
const TOP = 0.066, END = -0.096;
function groomEars(count) {
  const out = [], locks = {};
  const lockAt = (s, i, j) => (locks[`${s},${i},${j}`] ??= { id: rand(), turn: rand(), long: rand(), lean: spread(0.5) });
  const comb = (F, side, high, f, G) => ({ dir: add(add(mul(F.T, 0.75), [0.75 * high, -0.25 * (1 - high), 0]), mul(F.W, side * 0.45 + G.lean)), rise: mix(0.32, 0.62, high) * (f > 0 ? 1 : 0.5), lay: 1.1, fall: mix(0.9, 0.45, high), off: 0.004, curl: 0.11, turns: 0.9 });
  const guide = (G, t, side, f) => (G[f] ??= (() => { const F = flap(t, side), N = mul(F.N, f); return { pts: growCurl(mad(F.p, N, 0.0016), N, { ...comb(F, side, ss(0.45, 0.10, t), f, G), L: mix(0.048, 0.072, ss(0.1, 0.6, t)) * mix(0.75, 1.2, G.long) }, G.turn, headSdfLocal, false) }; })());
  while (out.length < count) {
    const s = rand() < 0.5 ? 1 : -1, outer = rand() < 0.62, f = outer ? 1 : -1, t = Math.pow(rand(), 0.9), side = spread(2), G = lockAt(s, Math.floor(t * 9 + side * 0.7), Math.floor(side * 4.5)), F = flap(t, side), N = mul(F.N, f);
    // From the top of the ear it springs up and out over the fold; farther down it hangs straighter, past the end of the leather.
    const high = ss(0.45, 0.10, t), S = { ...comb(F, side, high, f, G), L: mix(0.046, 0.066, ss(0.1, 0.6, t)) * mix(0.72, 1.15, G.long) * (0.70 + rand() * 0.42) };
    const root = mad(F.p, N, 0.0016), h = clumped(growCurl(root, N, S, G.turn + spread(0.25), headSdfLocal, false), guide(G, t, side, f), 0.35 + 0.55 * rand()), down = clamp((TOP - mix(h[0][1], h[3][1], 0.7)) / (TOP - END)), mirror = ([x, y, z]) => [x * s, y, z];
    const pts = eased(h).map((q) => headToWorld(mirror(q))), n = headDirToWorld(mirror(norm(add(N, [0.25, 0, 0]))));
    out.push({ pts, n: shade(n, pts, 0.35), head: true, L: S.L, col: earHair(outer ? down : down * 0.55, G.id, rand()), ao: outer ? mix(0.68, 1, rand()) : 0.85, width: 0.00072 * (0.75 + rand() * 0.5), rnd: rand(), soft: 0.6, ear: share(t) });
  }
  return out;
}
export { C };
