// Things in the meadow that he can climb on, walk along, leap between and bump into: boulders, columns of basalt, drystone walls, fallen trees and bales of hay. Those round the place he sets out from are put
// there by hand (vale.js has the land under them); past that, outcrops lie all over like the warrens and the logs do, a function of place. crag.js draws them, and nothing here does.
// Each is a shape with a top. He may stand on any top that is no higher than he can step, which is what floor() says, and block() stops him at the sides of the rest.
import { height, deep, woods, slope, hash, waves, MOWN, CUT, GROWN, LAWN } from './terrain.js';
import { inVale, water, covered, MERE, MARSH, TOR, BROOK } from './vale.js';
import { nearest, OPEN } from './hollow.js';
import { FOLD } from './herd.js';
import { WAY as KITE } from './chase.js';

const { sin, cos, hypot, abs, max, min, sqrt, floor, sign, PI } = Math, TAU = PI * 2, clamp = (x, a, b) => min(b, max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
export const SLAB = 0, HEX = 1, TRUNK = 2, BALE = 3;
export const STEP = 0.22;                                            // metres he steps up without jumping

// ---- one of them -------------------------------------------------------------------------
// A slab is a block rounded at its corners and rim: `n` runs from 2, an oval, to 10, a box. A hex is a column. A trunk or a bale lies on its side, `a` its radius and `b` half its length, and `tilt` is how steeply it climbs.
// `yaw` is the way its length points. `top` and `foot` are heights. One marked `soft` is only there to be seen; one marked `bare` stops him but is not drawn, because softer ones are laid over it.
function make(kind, x, z, o) {
  const s = { kind, x, z, yaw: 0, a: 1, b: 1, n: 3.5, tilt: 0, tone: 0, moss: 0.6, seed: hash(Math.round(x * 100), Math.round(z * 100), 5), ...o }; s.s = sin(s.yaw); s.c = cos(s.yaw); s.reach = kind === HEX ? s.a * 1.16 : hypot(s.a, s.b);
  if (kind >= TRUNK) { s.top = s.mid + s.a + abs(s.tilt) * s.b; s.foot ??= s.mid - s.a; } s.foot ??= s.top - 1; s.lip = min(0.22, (s.top - s.foot) * 0.3, s.a * 0.3); return s;
}
// The height of its top over a place, or null beside it.
export function topOf(s, x, z) {
  const dx = x - s.x, dz = z - s.z; if (dx * dx + dz * dz > s.reach * s.reach) return null; const u = s.c * dx - s.s * dz, v = s.s * dx + s.c * dz;
  if (s.kind === SLAB) { const q = (abs(u / s.a) ** s.n + abs(v / s.b) ** s.n) ** (1 / s.n); if (q >= 1) return null; const t = max(0, (q - 0.72) / 0.28); return s.top - s.lip * (1 - sqrt(1 - t * t)); }
  if (s.kind === HEX) return max(abs(u), abs(u * 0.5 + v * 0.8660), abs(u * 0.5 - v * 0.8660)) < s.a ? s.top : null;
  return abs(u) < s.a && abs(v) < s.b ? s.mid + v * s.tilt + sqrt(s.a * s.a - u * u) : null;
}
// How far outside it a place is, in plan, and which way is out.
function beside(s, x, z) {
  const dx = x - s.x, dz = z - s.z, u = s.c * dx - s.s * dz, v = s.s * dx + s.c * dz; let d, nu, nv;
  if (s.kind === SLAB) { const p = abs(u / s.a), r = abs(v / s.b), q = (p ** s.n + r ** s.n) ** (1 / s.n) || 1e-6; d = hypot(u, v) * (1 - 1 / q); if (q < 1) d = (q - 1) * min(s.a, s.b); nu = sign(u) * p ** (s.n - 1) / s.a; nv = sign(v) * r ** (s.n - 1) / s.b; }
  else if (s.kind === HEX) { const w = [[1, 0], [0.5, 0.8660], [0.5, -0.8660]].map(([a, b]) => [a, b, u * a + v * b]).sort((a, b) => abs(b[2]) - abs(a[2]))[0]; d = abs(w[2]) - s.a; nu = w[0] * sign(w[2]); nv = w[1] * sign(w[2]); }
  else { const p = abs(u) - s.a, r = abs(v) - s.b; d = max(p, r); nu = p > r ? sign(u) : 0; nv = p > r ? 0 : sign(v); }
  const l = hypot(nu, nv) || 1; nu /= l; nv /= l; return { d, x: s.c * nu + s.s * nv, z: -s.s * nu + s.c * nv };
}

// ---- where they are ------------------------------------------------------------------------
// They are looked up by squares of NEAR metres.
const NEAR = 12, squares = new Map(), none = [], at = (i, j) => (i + 4e5) * 1e6 + j + 4e5, every = [];
function put(s) { if (!s.soft) for (let i = floor((s.x - s.reach) / NEAR); i <= floor((s.x + s.reach) / NEAR); i++) for (let j = floor((s.z - s.reach) / NEAR); j <= floor((s.z + s.reach) / NEAR); j++) { const k = at(i, j); let q = squares.get(k); if (!q) squares.set(k, q = []); q.push(s); } return s; }
const g = height;

// What they are built of, all given a place to put things in: `add(kind, x, z, {...})`.
function rock(add, x, z, a, b, up, o = {}) { const y = o.on ?? g(x, z); return add(SLAB, x, z, { a, b, top: y + up, foot: o.foot ?? y - 0.5, ...o }); }
// A wall of stones laid without mortar along a line of points: three courses and a row set on edge. `gaps` are where it has fallen, as [from, to] in metres along it.
function wall(add, points, { high = 0.58, gaps = [] } = {}) {
  let gone = 0; for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1], L = hypot(bx - ax, bz - az), yaw = Math.atan2(bx - ax, bz - az), n = max(1, Math.round(L / 0.40)), open = (s) => gaps.some(([p, q]) => s > p && s < q), low = (s) => gaps.reduce((m, [p, q]) => min(m, clamp(min(abs(s - p), abs(s - q)) / 1.1, 0.35, 1)), 1);
    for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = lerp(ax, bx, t), z = lerp(az, bz, t), s = gone + t * L, h = (q) => hash(Math.round(x * 50), Math.round(z * 50), q), y = g(x, z), H = high * low(s);
      if (open(s)) { if (h(1) < 0.55) add(SLAB, x + (h(2) - 0.5) * 1.3, z + (h(3) - 0.5) * 1.3, { a: 0.10 + 0.08 * h(4), b: 0.12 + 0.10 * h(5), top: y + 0.10 + 0.10 * h(6), foot: y - 0.1, yaw: h(7) * 6, n: 4, tone: 2, soft: true, small: true }); continue; }
      const rows = max(1, Math.round(H / 0.17)); for (let r = 0; r < rows; r++) { const w = L / n / 2, off = (r % 2 - 0.5) * w * 0.9; add(SLAB, x + sin(yaw) * off, z + cos(yaw) * off, { a: 0.215 - r * 0.014 + 0.03 * h(r + 10), b: w * (1.0 + 0.25 * h(r + 20)), top: y + (r + 1) * H / (rows + 0.55) + 0.015 * h(r + 30), foot: y + r * H / (rows + 0.55) - (r ? 0.02 : 0.25), yaw: yaw + (h(r + 40) - 0.5) * 0.10, n: 5, tone: 2, moss: 0.35, soft: true, small: true }); }
      for (const e of [-0.25, 0.25]) add(SLAB, x + sin(yaw) * e * L / n, z + cos(yaw) * e * L / n, { a: 0.20 + 0.03 * h(50 + e * 4), b: 0.085 + 0.02 * h(60 + e * 4), top: y + H + 0.05 * h(70 + e * 4), foot: y + H * 0.72, yaw: yaw + (h(80 + e * 4) - 0.5) * 0.3, n: 3, tone: 2, moss: 0.45, soft: true, small: true });
    }
    const parts = max(1, Math.round(L / 1.1)); for (let k = 0; k < parts; k++) { const t = (k + 0.5) / parts, s = gone + t * L; if (open(s)) continue; const x = lerp(ax, bx, t), z = lerp(az, bz, t), y = g(x, z); add(SLAB, x, z, { a: 0.20, b: L / parts / 2 + 0.06, n: 9, top: y + high * low(s) + 0.01, foot: y - 0.5, yaw, bare: true, wall: true }); }
    gone += L;
  }
}
// Six-sided columns packed together, tallest in the middle.
function columns(add, x, z, { rings = 2, a = 0.52, tall = 1.6, seed = 1, fall = 0.45 } = {}) {
  for (let i = -rings; i <= rings; i++) for (let j = -rings; j <= rings; j++) { const r = max(abs(i), abs(j), abs(i + j)); if (r > rings) continue; const h = hash(i + 50, j + 50, seed), X = x + (i * 2 + j) * a, Z = z + j * a * 1.7320; if (r === rings && h < 0.22) continue; add(HEX, X, Z, { a: a * 0.992, top: g(X, Z) + max(0.30, tall - fall * r + (h - 0.5) * 0.34), foot: g(X, Z) - 0.6, tone: 1, moss: 0.4 }); }
}
function bale(add, x, z, yaw, o = {}) { const y = o.on ?? g(x, z); return add(BALE, x, z, { a: 0.62, b: 0.60, yaw, mid: y + 0.60, tone: 3, moss: 0, spring: true, ...o }); }
function trunk(add, x, z, yaw, a, b, mid, tilt = 0, o = {}) { return add(TRUNK, x, z, { a, b, yaw, mid, tilt, tone: 4, moss: 0.8, ...o }); }

function byHand(add) {
  const M = MERE.level, h = (i, k) => hash(i, k, 77);
  // Columns out to the island in the mere, and on from it to the far shore with more room between them.
  const line = (from, to, n, a, low, high, seed) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), x = lerp(from[0], to[0], t) + (h(i, seed) - 0.5) * 0.9, z = lerp(from[1], to[1], t) + (h(i, seed + 1) - 0.5) * 0.3, top = M + lerp(low, high, h(i, seed + 2)); add(HEX, x, z, { a, top, foot: M - 2.2, yaw: 0.2, tone: 1, moss: 0.5 });
    for (let k = 0; k < 2; k++) if (h(i * 3 + k, seed + 3) < 0.62) { const q = Math.round(h(i * 3 + k, seed + 4) * 1.99) * 3 + k, w = q * PI / 3 + PI / 6 - 0.2 + PI / 6; add(HEX, x + cos(w) * a * 1.5, z + sin(w) * a * 1.5, { a: a * 0.72, top: top - 0.16 - 0.3 * h(i * 3 + k, seed + 5), foot: M - 2.2, yaw: 0.2, tone: 1, moss: 0.6 }); } } };
  line([35.8, -127.2], [41.5, -147.8], 11, 0.66, 0.28, 0.62, 1); line([44.5, -160.4], [46, -176.6], 7, 0.62, 0.40, 0.95, 11);
  rock(add, 41.2, -155.6, 0.95, 0.7, 0.62, { yaw: 0.4 }); rock(add, 40.2, -157.0, 0.8, 1.1, 1.18, { yaw: 1.2 });
  // The Leap: a shelf of rock on either side of the gorge, five and a half metres apart. The far bank is the higher, so on the near side three broad steps lead up to where he takes off.
  const gx = -58, gz = -141, nx = 0.39, nz = 0.921; for (const s of [1, -1]) { const at = (k, side = 0) => [gx + nx * s * k + nz * side, gz + nz * s * k - nx * side], back = g(...at(6.7)) + 0.07, shelf = (k, side, a, b, yaw, n, top, deep_) => { const [x, z] = at(k, side); add(SLAB, x, z, { a, b, yaw, n, top, foot: top - deep_, moss: 0.7 }); };
    const up = s > 0 ? 0.26 : 0; if (up) for (const [k, side, a, b, yaw, down] of [[6.9, 0.1, 1.5, 1.4, 0.36, 0.07], [8.2, -0.2, 1.35, 1.1, 0.5, -0.12], [9.5, 0.1, 1.2, 1.0, 0.3, -0.31]]) shelf(k, side, a, b, yaw, 3.5, back + down, 0.9);
    shelf(4.8, 0, 1.55, 1.8, 0.40, 4.5, back + up, 4.4); shelf(5.0, 2.1, 1.1, 1.4, 0.9, 3, back - 0.10, 4.2); shelf(4.7, -2.2, 1.15, 1.25, 0.1, 3, back - 0.30, 3.8); }
  // A tree has come down across the gorge farther up: another way over.
  { const x = -21, z = -148.4, s = sin(0.26), c = cos(0.26), b = 7.4, p = g(x + s * b, z + c * b) - 0.30, q = g(x - s * b, z - c * b) - 0.30; trunk(add, x, z, 0.26, 0.44, b, (p + q) / 2, (p - q) / (2 * b)); }
  // Fallen rock along the foot of the gorge, and boulders beside every drop of the brook above the mere.
  for (const [n, pts] of BROOK.entries()) for (let i = 3; i < pts.length - 6; i += n ? 5 : 3) { const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], l = hypot(dx, dz), r = (k) => hash(i, n, 90 + k), drop = p[5] - pts[i + 2][5]; if (n ? p[4] < 0.5 || r(0) < 0.35 : drop < 0.12 && r(0) < 0.6) continue;
    for (const s of [-1, 1]) { if (r(3 + s) < 0.25) continue; const o = (p[2] + (n ? 0.5 : 0.15) + 0.5 * r(5 + s)) * s, x = p[0] - dz / l * o, z = p[1] + dx / l * o, a = 0.34 + 0.5 * r(8 + s); rock(add, x, z, a, a * (0.7 + 0.5 * r(11 + s)), 0, { top: p[5] + 0.16 + 0.34 * r(14 + s), foot: p[5] - 0.8, yaw: r(17 + s) * 6, n: 2.6, moss: 0.9 }); } }
  // Flat stones to cross it by, and the crag it springs from.
  for (let i = 0; i < 4; i++) { const k = (i - 1.5) * 1.02; rock(add, 104.6 + k * 0.42, -115 + k * 0.91, 0.40, 0.44, 0, { top: -4.02, foot: -5.2, yaw: i, n: 3 }); }
  for (const [x, z, a, b, up, yaw] of [[172.6, -69.4, 1.7, 1.2, 1.35, 0.5], [170.6, -67.2, 1.3, 1.0, 0.85, 1.3], [173.6, -72.4, 1.2, 1.5, 0.95, 0.1], [174.9, -69.6, 1.3, 1.5, 2.05, 0.9], [169.0, -65.6, 0.8, 0.7, 0.45, 0.4], [172.2, -74.8, 0.7, 0.9, 0.42, 2]]) rock(add, x, z, a, b, up, { yaw, n: 3 });
  // Hob's Tor: slabs stacked by the weather, with lesser ones to climb by, and boulders strewn down the sides.
  const ty = g(-77, -226), T = (x, z, a, b, from, to, yaw, n = 3.2) => add(SLAB, -77 + x, -226 + z, { a, b, top: to === null ? g(-77 + x, -226 + z) + 0.40 : ty + to, foot: ty + from, yaw, n, moss: 0.45 });
  T(0, 0, 4.3, 3.5, -0.8, 0.95, 0.3); T(3.6, 4.0, 1.15, 0.95, -0.9, 0.26, 0.9); T(5.5, 5.2, 0.9, 0.8, -1.4, null, 0.3); T(-0.9, -0.4, 3.0, 2.5, 0.85, 2.28, 0.5); T(2.4, 0.9, 0.95, 0.8, 0.85, 1.62, 0.2); T(-1.3, -0.9, 1.9, 1.6, 2.15, 3.60, 0.1); T(0.75, -1.35, 1.15, 1.0, 2.15, 2.92, 1.1);
  T(-8.5, 3.5, 1.9, 1.5, -1, 1.7, 1.2); T(-8.9, 3.3, 1.3, 1.2, 1.6, 2.9, 0.8); T(-6.4, 4.6, 0.9, 0.8, -1, 0.72, 0.1); T(6.8, -6.0, 1.6, 2.1, -1, 1.45, 0.7); T(5.2, -7.6, 0.9, 1.0, -1, 0.70, 0);
  for (let i = 0; i < 46; i++) { const a = h(i, 20) * TAU, r = lerp(13, TOR.r * 0.86, sqrt(h(i, 21))), x = TOR.x + sin(a) * r, z = TOR.z + cos(a) * r, w = 0.32 + 0.85 * h(i, 22) ** 2; if (covered(x, z, waves) > 0.75 && slope(x, z).x ** 2 < 0.02) continue; rock(add, x, z, w, w * (0.7 + 0.5 * h(i, 23)), w * (0.55 + 0.35 * h(i, 24)), { yaw: h(i, 25) * 6, n: 2.4 + h(i, 26) }); }
  // The Nine Stones: a ring of them, each a little taller than the last.
  for (let i = 0; i < 9; i++) { const a = 1.1 + i * TAU / 9 * 0.985, r = 3.75, x = -150 + sin(a) * r, z = 12 + cos(a) * r; rock(add, x, z, 0.66 - 0.012 * i, 0.58, 0.52 + 0.335 * i, { yaw: a + (h(i, 30) - 0.5) * 0.3, n: 4, moss: 0.5 }); } rock(add, -150, 12, 1.15, 1.0, 0.20, { yaw: 0.7, n: 3 });
  // The Old Fold, and walls across the way on from it.
  const fold = []; for (let i = 0; i <= 26; i++) { const a = -PI / 2 - 0.8 + i / 26 * (TAU - 0.0); fold.push([102 + sin(a) * 7.6, 28 + cos(a) * 7.6]); } wall(add, fold, { gaps: [[4.6, 7.2], [29.5, 31.4]] });
  for (const [x, z, half, gap] of [[114.5, 44, 7, [2.6, 3.6]], [121, 49.2, 8, [12.4, 13.6]], [127.5, 54, 6, [99, 99]]]) { const yaw = 2.35, s = sin(yaw), c = cos(yaw); wall(add, [-1, -0.33, 0.33, 1].map((t, i) => [x + s * half * t + (i % 3 ? 0.3 : 0), z + c * half * t]), { gaps: [gap] }); }
  wall(add, [[109.6, 27], [118, 22], [127, 20.5], [137, 22]], { gaps: [[9, 11.4]] });
  // Haymaker's Field: round bales that throw him back into the air, small square ones to get up by, and a stack of them.
  const hay = (x, z, yaw, on, o = {}) => { const y = on ?? g(x, z); return add(SLAB, x, z, { a: 0.29, b: 0.52, n: 9, top: y + 0.46, foot: y - 0.04, yaw, tone: 3, moss: 0, ...o }); };
  for (const [x, z, yaw] of [[133.5, 60, 0.9], [136.4, 62.4, 0.6], [139.5, 64, 1.2], [142.8, 64.6, 0.7], [146, 63, 0.2], [148.6, 60.2, 2.4], [139, 70.5, 1.9], [134.5, 69, 0.3]]) bale(add, x, z, yaw);
  hay(132.55, 59.3, 0.9, null, { a: 0.42 }); hay(131.5, 58.9, 0.3);
  { const x = 146.5, z = 72, y = g(x, z), s = sin(0.5), c = cos(0.5); for (const [k, up] of [[-1.28, 0], [0, 0], [1.28, 0], [-0.64, 1.08], [0.64, 1.08], [0, 2.16]]) bale(add, x + c * k, z - s * k, 0.5, { on: y + up - 0.02 }); hay(x - c * 2.35, z + s * 2.35, 0.5); hay(x - c * 2.35 + s * 1.05, z + s * 2.35 + c * 1.05, 0.5); }
  // The Fallen Giant: an old oak on its side, its roots in the air.
  { const x = -96, z = 97, yaw = 2.2, s = sin(yaw), c = cos(yaw), b = 8.2, y = g(x, z), crown = g(x + s * b, z + c * b) - 0.36, root = g(x - s * b, z - c * b) + 1.25, tilt = (crown - root) / (2 * b); trunk(add, x, z, yaw, 0.82, b, (crown + root) / 2, tilt); add(TRUNK, x - s * (b + 0.15), z - c * (b + 0.15), { a: 1.75, b: 0.36, yaw, mid: root - 0.1, tilt: 0, tone: 5.5, moss: 0.5 }); trunk(add, x + s * 5.2 + c * 2.0, z + c * 5.2 - s * 2.0, yaw + 0.9, 0.34, 2.6, y + 0.42, 0.10); trunk(add, x + s * 3.0 - c * 2.1, z + c * 3.0 + s * 2.1, yaw - 0.8, 0.30, 2.4, y + 0.40, 0.14); }
  // Tussocks across the marsh.
  for (let i = 0; i < 9; i++) { const t = i / 8, x = lerp(-167.5, -189, t) + (h(i, 40) - 0.5) * 1.2, z = lerp(-72, -83, t) + (h(i, 41) - 0.5) * 1.2; rock(add, x, z, 0.62 + 0.2 * h(i, 42), 0.58, 0, { top: MARSH.level + 0.18 + 0.16 * h(i, 43), foot: MARSH.level - 1.2, n: 2.2, moss: 1.6, yaw: i }); }
}

// Out in the open: one in about half the squares of CELL metres, on short grass, clear of woods, logs and the places where the games are played.
const CELL = 130, cells = new Map(), SITES = [[MOWN.x, MOWN.z, 75], [CUT.x, CUT.z, 110], [GROWN.x, GROWN.z, 130], [LAWN.x, LAWN.z, 75], [FOLD.x, FOLD.z, 340], [KITE.x, KITE.z, 420]];
const room = (x, z, r) => { for (let k = 0; k < 9; k++) { const q = k ? r : 0, X = x + sin(k * PI / 4) * q, Z = z + cos(k * PI / 4) * q; if (deep(X, Z) > 0.02 || woods(X, Z) > 0.05) return false; } return true; };
function outcrop(i, j) {
  const h = (k) => hash(i, j, 5200 + k), list = []; if (h(0) > 0.62) return list;
  for (let k = 0; k < 14; k++) {
    const x = (i + 0.1 + 0.8 * h(k * 2 + 1)) * CELL, z = (j + 0.1 + 0.8 * h(k * 2 + 2)) * CELL; if (inVale(x, z, -14) || hypot(x - OPEN.x, z - OPEN.z) < 75 || SITES.some(([X, Z, r]) => hypot(x - X, z - Z) < r) || nearest(x, z)[0]?.d < 24 || !room(x, z, 6)) continue;
    const add = (kind, X, Z, o) => { const s = make(kind, X, Z, o); list.push(s); return s; }, yaw = h(60) * TAU, s = sin(yaw), c = cos(yaw), at = (u, v) => [x + c * u + s * v, z - s * u + c * v], pick = h(61);
    if (pick < 0.30) { const a = 1.7 + 1.2 * h(62), up = 1.35 + 0.5 * h(63); rock(add, x, z, a, a * 0.8, up, { yaw, n: 3 }); rock(add, ...at(a + 0.7, 0.3), 0.9, 1.0, up - 0.66, { yaw: yaw + 0.6, n: 2.8 }); rock(add, ...at(-a * 0.7, a * 0.9), 0.7, 0.8, 0.5, { yaw: yaw + 2, n: 2.6 }); if (h(64) < 0.6) add(SLAB, ...at(-0.3, -0.1), { a: a * 0.66, b: a * 0.52, top: g(x, z) + up + 0.66, foot: g(x, z) + up - 0.12, yaw: yaw + 0.5, n: 3 }); for (let q = 0; q < 4; q++) rock(add, ...at((h(70 + q) - 0.5) * 9, (h(80 + q) - 0.5) * 9), 0.28 + 0.3 * h(90 + q), 0.3, 0.3, { yaw: q, n: 2.4 }); }
    else if (pick < 0.52) { const pts = [-2, -1, 0, 1, 2].map((t) => at(t * t * 0.5 * (h(62) - 0.5), t * 5.2)); wall(add, pts, { gaps: [[5 + 3 * h(63), 7 + 3 * h(63)]] }); }
    else if (pick < 0.70) columns(add, x, z, { rings: h(62) < 0.5 ? 2 : 3, tall: 1.5 + h(63) * 0.5, seed: i * 7 + j, fall: 0.42 });
    else if (pick < 0.82) { const a = 0.36 + 0.14 * h(62); trunk(add, x, z, yaw, a, 3.2 + 1.5 * h(63), g(x, z) + a * 0.8, slope(x, z).x * s + slope(x, z).z * c); }
    else if (pick < 0.92) for (let q = 0; q < 6; q++) { const a = yaw + q * 0.72; rock(add, x + sin(a) * 3.4, z + cos(a) * 3.4, 0.56, 0.5, 0.5 + 0.3 * q, { yaw: a, n: 4 }); }
    else for (let q = 0; q < 5; q++) bale(add, ...at((h(70 + q) - 0.5) * 3, (q - 2) * 2.9), yaw + h(75 + q));
    list.x = x; list.z = z; break;
  }
  return list;
}
function near(i, j) { const k = at(i, j); let c = cells.get(k); if (!c) { cells.set(k, c = outcrop(i, j)); for (const s of c) put(s); } return c; }
let laid = false; function ready() { if (laid) return; laid = true; byHand((kind, x, z, o) => { const s = make(kind, x, z, o); every.push(s); put(s); return s; }); }
// Everything within r metres of a place, for drawing.
export function around(x, z, r, f) { ready(); for (const s of every) if (abs(s.x - x) < r && abs(s.z - z) < r) f(s); for (let i = floor((x - r) / CELL); i <= floor((x + r) / CELL); i++) for (let j = floor((z - r) / CELL); j <= floor((z + r) / CELL); j++) for (const s of near(i, j)) if (abs(s.x - x) < r && abs(s.z - z) < r) f(s); }
// The outcrops of the open meadow within r metres: where each is.
export function outcrops(x, z, r) { const out = []; for (let i = floor((x - r) / CELL); i <= floor((x + r) / CELL); i++) for (let j = floor((z - r) / CELL); j <= floor((z + r) / CELL); j++) { const c = near(i, j); if (c.length && hypot(c.x - x, c.z - z) < r) out.push(c); } return out; }
let seenI = NaN, seenJ = NaN;
const here = (x, z) => { const i = floor(x / CELL), j = floor(z / CELL); if (i !== seenI || j !== seenJ) { ready(); seenI = i; seenJ = j; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) near(i + a, j + b); } return squares.get(at(floor(x / NEAR), floor(z / NEAR))) ?? none; };

// ---- for him ------------------------------------------------------------------------------
// The highest top over a place that is no higher than `y`, or null.
export function under(x, z, y) { let best = null, high = -Infinity; for (const s of here(x, z)) { if (s.foot > y) continue; const t = topOf(s, x, z); if (t !== null && t <= y && t > high) { high = t; best = s; } } return best && { s: best, y: high }; }
export const floorAt = (x, z, y) => { let high = height(x, z); for (const s of here(x, z)) { if (s.top <= high && s.kind < TRUNK) continue; const t = topOf(s, x, z); if (t !== null && t <= y && t > high) high = t; } return high; };
// The highest top of all over a place, for the lens to keep clear of.
export const over = (x, z) => { let high = -Infinity; for (const s of here(x, z)) { const t = topOf(s, x, z); if (t !== null && t > high) high = t; } return high; };
// What stops a round thing whose feet are at `y`. Returns the shove out of it, or null; `top` is the height of what it has met.
export function stop(x, z, r, y, tall = 0.5) {
  let out = null; for (const s of here(x, z)) { if (s.top <= y + STEP || s.foot > y + tall || hypot(x - s.x, z - s.z) > s.reach + r) continue; const e = beside(s, x, z), gap = r - e.d; if (gap <= 0 || (out && gap <= out.gap)) continue; const edge = s.kind >= TRUNK ? topOf(s, x - e.x * max(0, e.d + 0.05), z - e.z * max(0, e.d + 0.05)) ?? s.top : s.top; if (edge <= y + STEP) continue; out = { gap, x: e.x, z: e.z, top: edge, s }; }
  return out;
}
// Whether nothing stands, and no water runs, within r metres of a place, so that something else may be put there.
export function free(x, z, r = 2) { if (inVale(x, z)) for (let k = 0; k < 9; k++) if (covered(x + (k ? sin(k * PI / 4) * r : 0), z + (k ? cos(k * PI / 4) * r : 0), waves) > 0.25) return false; const c = r + 2.5; for (const [a, b] of [[0, 0], [c, 0], [-c, 0], [0, c], [0, -c]]) for (const s of here(x + a, z + b)) if (hypot(x - s.x, z - s.z) < s.reach + r) return false; return true; }
export { water };
