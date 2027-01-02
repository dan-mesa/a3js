// The land round the circle he sets out from, shaped by hand where everything else is left to waves: a brook that falls from a spring to a mere, cuts a gorge
// through the ridge beyond and ends in a marsh; a tor; and trodden trails to them and to the other places worth the run. Nothing here draws.
// It is worked out once into a map, half a metre to the square, which JavaScript and the shaders read alike: how far the land is raised or cut, and what it is covered with.
import { DataTexture, RGBAFormat, HalfFloatType, LinearFilter, DataUtils, MathUtils, Vector3 } from 'three';

const { clamp, lerp } = MathUtils, { hypot, sin, cos, abs, min, max, floor, sqrt, atan2 } = Math;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };     // from 0 at a to 1 at b, whichever is the larger

// The square it covers: the middle, and metres from there to an edge.
export const VALE = { x: 10, z: -70, half: 256 };
const N = 1024, CELL = (VALE.half * 2) / N, WEST = VALE.x - VALE.half, NORTH = VALE.z - VALE.half;
export const inVale = (x, z, by = 0) => abs(x - VALE.x) < VALE.half - by && abs(z - VALE.z) < VALE.half - by;

// A wandering line to spoil a straight edge with, about -1 to 1.
const rag = (x, z) => 0.5 * sin(0.61 * x + 0.37 * z) + 0.3 * sin(1.13 * z - 0.72 * x + 2) + 0.2 * sin(2.3 * x + 1.9 * z + 4);

// A smooth line through points, as a list of points a metre or so apart. Whatever else a point carries is carried along.
function thread(points, every = 1.5) {
  const out = []; for (let i = 0; i < points.length - 1; i++) {
    const p = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]], n = Math.ceil(hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) / every);
    for (let k = 0; k < n; k++) { const t = k / n; out.push(p[1].map((_, j) => (j < 2 ? 0.5 * (2 * p[1][j] + (p[2][j] - p[0][j]) * t + (2 * p[0][j] - 5 * p[1][j] + 4 * p[2][j] - p[3][j]) * t * t + (3 * p[1][j] - p[0][j] - 3 * p[2][j] + p[3][j]) * t ** 3) : lerp(p[1][j], p[2][j], t)))); }
  }
  out.push(points.at(-1)); return out;
}
// The nearest place on such a line: how far off it is, which point, and how far past that point.
function beside(line, x, z, from = 0, to = line.length - 2) {
  let best = 1e9, at = 0, part = 0; for (let i = from; i <= to; i++) { const a = line[i], b = line[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1), d = (x - a[0] - dx * t) ** 2 + (z - a[1] - dz * t) ** 2; if (d < best) { best = d; at = i; part = t; } }
  return { d: sqrt(best), i: at, t: part };
}

// ---- water --------------------------------------------------------------------------
// Still water: the middle, about how wide, and its level. `rim` is how far out a shore is in a direction.
export const MERE = { x: 40, z: -152, r: 25, level: -8.0, deep: 1.7, isle: { x: 43, z: -154, r: 5.2, h: 1.15 } }, MARSH = { x: -178, z: -79, r: 13, level: -8.7, deep: 0.75 };
const rim = (p, a) => p.r * (1 + 0.10 * sin(a * 2 + 1) + 0.07 * sin(a * 3 + 2.4) + 0.03 * sin(a * 7));
// The brook: x, z, half the width of its bed, how far its banks take to rise to the land, and how much of a gorge it is.
const SPRING = [[170, -70, 0.7, 5, 0], [152, -83, 0.9, 7, 0], [135, -91, 1.1, 8, 0], [122, -107, 1.3, 9, 0], [104, -115, 1.4, 9, 0], [88, -130, 1.6, 9, 0], [64, -138, 2.4, 9, 0], [50, -145, 3, 9, 0]];
const GORGE = [[28, -150, 3, 9, 0], [14, -149, 2.2, 8, 0], [-8, -145, 1.9, 4.4, 0.6], [-32, -151, 1.9, 2.9, 1], [-58, -141, 1.7, 2.5, 1], [-84, -130, 2.0, 2.9, 1], [-108, -112, 2.0, 5, 0.5], [-134, -98, 1.8, 9, 0], [-158, -85, 2.4, 9, 0], [-172, -80, 3, 9, 0]];
export const BROOK = [];                                                     // what becomes of it: [x, z, half width, bank, gorge, level], spring to marsh in two parts
// ---- the tor -------------------------------------------------------------------------
export const TOR = { x: -78, z: -222, r: 54, h: 13.5 };
// ---- trails --------------------------------------------------------------------------
// Each sets out between two of the logs, or from another trail, and how well trodden it is.
const TRAILS = [
  { to: 'the mere', worn: 0.8, points: [[10.5, 6.6], [17, -18], [24.7, -46], [25, -72], [30, -98], [35, -124]] },
  { to: 'the leap, and up the tor', worn: 0.8, points: [[24.7, -62], [8, -88], [-22, -112], [-48, -126], [-55.5, -133.5]] },
  { to: 'the top', worn: 0.85, points: [[-61, -149], [-66, -163], [-52, -178], [-40, -196], [-48, -212], [-66, -205], [-88, -198], [-106, -208], [-108, -226], [-94, -236], [-80, -233], [-76, -226]] },
  { to: 'the stones', worn: 0.7, points: [[3.8, 13.4], [-22, 20], [-49, 27], [-84, 24], [-118, 16], [-140, 14]] },
  { to: 'the fold and the hay', worn: 0.75, points: [[14.2, 10.6], [40, 4], [67, -1], [84, 12], [97, 27], [112, 42], [128, 54]] },
  { to: 'the fallen giant', worn: 0.6, points: [[-49, 27], [-66, 46], [-80, 68], [-90, 88]] },
].map((t) => ({ ...t, line: thread(t.points, 2) }));
const UP = TRAILS[2].line;
// Where long grass is kept down so that what stands there can be seen and run at: x, z, how far.
const LOW = [[102, 28, 11], [121, 47, 12], [142, 65, 20], [-150, 12, 8], [-96, 97, 13], [170, -70, 8], [-57, -141, 13]];

// ---- the map ---------------------------------------------------------------------------
// raised: metres added to the waves. cover: 0 grass, 1 bare earth, 2 the bed of a stream. tall: 1 where long grass is kept down, -1 where reeds stand, 2 for heather.
let raised = null, cover, tall, base;
export const uLand = { value: null }, uVale = { value: new Vector3(0, 0, 1 / (VALE.half * 2)) };
const X = (i) => WEST + (i + 0.5) * CELL, Z = (j) => NORTH + (j + 0.5) * CELL;
// Goes through every square within `by` metres of a box.
function over(x0, z0, x1, z1, by, f) { const a = max(1, floor((min(x0, x1) - by - WEST) / CELL)), b = min(N - 2, floor((max(x0, x1) + by - WEST) / CELL)), c = max(1, floor((min(z0, z1) - by - NORTH) / CELL)), d = min(N - 2, floor((max(z0, z1) + by - NORTH) / CELL)); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) f(j * N + i, X(i), Z(j)); }

function shape() {
  const ground = new Float32Array(N * N).fill(NaN), now = (k, x, z) => (ground[k] === ground[k] ? ground[k] : (ground[k] = base(x, z))); raised = new Float32Array(N * N); cover = new Float32Array(N * N); tall = new Float32Array(N * N);
  const bare = (k, v) => { if (v > cover[k]) cover[k] = v; }, low = (k, v) => { if (v > abs(tall[k])) tall[k] = v; };
  // The tor: a broad hill, stepped into terraces except along the way up, and heather on its upper slopes.
  over(TOR.x, TOR.z, TOR.x, TOR.z, TOR.r + 8, (k, x, z) => {
    const a = atan2(x - TOR.x, z - TOR.z), q = hypot(x - TOR.x, z - TOR.z) / (TOR.r * (1 + 0.10 * sin(a * 3 + 1) + 0.06 * sin(a * 5))); if (q >= 1) return;
    let h = TOR.h * (1 - q * q) ** 1.6; const way = beside(UP, x, z), step = 2.5, u = h / step + 0.16 * rag(x * 0.35, z * 0.35), f = u - floor(u), ledge = (floor(u) + ss(0.60, 0.97, f) - 0.16 * rag(x * 0.35, z * 0.35)) * step, keep = ss(2.2, 6.5, way.d) * ss(0, 2.4, h) * ss(TOR.h, TOR.h - 1.6, h);
    h = lerp(h, ledge, 0.72 * keep); ground[k] = now(k, x, z) + h; bare(k, keep * ss(0.62, 0.72, f) * ss(1.0, 0.92, f) * 0.95); const moor = ss(0.86, 0.55, q + 0.12 * rag(x * 0.3, z * 0.3)); tall[k] = max(tall[k], ss(1, 0.9, q), 1 + moor);
  });
  // The brook. Its level only ever falls: in steps with a pool above each on the way down from the spring, and hardly at all through the gorge.
  const stream = (line, level) => {
    const pts = thread(line); let low_ = 1e9; pts.forEach((p, i) => { low_ = level(p, i / (pts.length - 1), low_); p.push(low_); }); pts.forEach((p, i) => { let sum = 0, n = 0; for (let k = max(0, i - 7); k <= min(pts.length - 1, i + 7); k++) { sum += pts[k][5]; n++; } p.push(sum / n); }); BROOK.push(pts);      // the level, and the same without its steps, which is what the banks follow
    const R = 20, seen = new Uint8Array(N * N);
    for (let i = 0; i < pts.length - 1; i += 4) { const a = pts[i], b = pts[min(pts.length - 1, i + 4)]; over(a[0], a[1], b[0], b[1], R, (k, x, z) => {
      if (seen[k]) return; seen[k] = 1; const n = beside(pts, x, z, max(0, i - 16), min(pts.length - 2, i + 20)); if (n.d > R) return; const p = pts[n.i], q = pts[n.i + 1], m = (j) => lerp(p[j], q[j], n.t), [half, bank, g, w, ease] = [2, 3, 4, 5, 6].map(m), d = max(0, n.d + 0.35 * (1 - 0.5 * g) * rag(x, z));
      const land = now(k, x, z), deepest = lerp(0.34, 0.42, g), bed = w - deepest * (1 - min(1, (d / half) ** 2)), out = d - half, v = lerp(w, max(ease, w - 0.3), ss(0.2, 3, out)), side = lerp(max(land, v + 0.10 + 0.05 * out), land, ss(5, R - 3, out));
      let up = clamp(out / bank, 0, 1); up = lerp(up * up * (3 - 2 * up), up < 0.5 ? up * 1.05 : 0.525 + (up - 0.5) * 0.95, g); ground[k] = out <= 0 ? bed : lerp(w + 0.02, side, up);
      if (g < 0.5) bare(k, 2 * ss(0.5, -0.1, out) + 0); bare(k, out < 0 ? 2 : g > 0.2 ? g * ss(bank + 0.7, bank - 0.3, out + 0.5 * rag(x * 1.7, z * 1.7)) : 0.9 * ss(0.9, 0.2, out)); low(k, ss(7, 3.5, out + rag(x, z)));
    }); }
  };
  stream(SPRING, (p, u, last) => { const w = min(last, lerp(base(p[0], p[1]) - 0.45, MERE.level, ss(0.72, 0.97, u))), step = 0.85, s = w / step, k = floor(s); return u > 0.96 ? MERE.level : min(last, lerp(step * (k + ss(0, 0.22, s - k)), w, ss(0.75, 0.95, u))); });
  stream(GORGE, (p, u) => lerp(MERE.level, MARSH.level, ss(0.03, 0.97, u)));
  // Still water, with its island and its reeds.
  for (const p of [MERE, MARSH]) over(p.x, p.z, p.x, p.z, p.r + 24, (k, x, z) => {
    const a = atan2(x - p.x, z - p.z), R = rim(p, a), d = hypot(x - p.x, z - p.z), out = d - R; if (out > 20) return; const land = now(k, x, z), wet = cover[k] >= 1.5;
    let h = out < 0 ? min(wet ? land : 1e9, p.level - p.deep * ss(0, p.r * 0.45, -out) - 0.10 * min(1, -out)) : wet && land < p.level ? land : lerp(p.level + 0.02 + out * 0.03, lerp(max(land, p.level + 0.1 + 0.04 * out), land, ss(6, 16, out)), ss(0, 11, out));
    if (p.isle) { const q = hypot(x - p.isle.x, z - p.isle.z) / (p.isle.r * (1 + 0.14 * rag(x * 0.5, z * 0.5))); if (q < 1.9) h = max(h, p.level - 1.8 + (p.isle.h + 1.8) * ss(1.9, 0.35, q)); }
    ground[k] = h; const under = p.level - h; bare(k, 2 * ss(-0.05, 0.12, under)); bare(k, 0.9 * ss(0.9, 0.1, out + 0.6 * rag(x * 1.3, z * 1.3)) * (out > 0 ? 1 : 0)); low(k, ss(8, 4, out + rag(x, z)));
    const thick = ss(-0.15, 0.30, sin(a * 3 + (p === MARSH ? 0 : 2.2)) + 0.35 * rag(x * 0.4, z * 0.4) - (p === MARSH ? -0.45 : 0.35)) * ss(-3.6, -2.2, out) * ss(1.3, 0.4, out) * ss(0.75, 0.5, under); if (thick > 0.02) { tall[k] = -thick; cover[k] = min(cover[k], lerp(cover[k], 0.35, thick)); }
  });
  // Trails, worn into it last. They keep clear of water.
  for (const t of TRAILS) for (let i = 0; i < t.line.length - 1; i += 4) { const a = t.line[i], b = t.line[min(t.line.length - 1, i + 4)]; over(a[0], a[1], b[0], b[1], 4, (k, x, z) => { const n = beside(t.line, x, z, max(0, i - 3), min(t.line.length - 2, i + 7)), d = n.d + 0.28 * rag(x * 1.9, z * 1.9); if (cover[k] < 1.2) bare(k, t.worn * ss(0.62, 0.22, d)); if (tall[k] >= 0 && tall[k] < 1) low(k, ss(2.3, 1.5, d)); if (tall[k] > 1) tall[k] = min(tall[k], 1 + ss(0.6, 1.6, d)); if (tall[k] < 0) tall[k] *= ss(1.6, 3.2, d); }); }
  for (const [x0, z0, r] of LOW) over(x0, z0, x0, z0, r + 3, (k, x, z) => low(k, ss(r + 2, r - 2, hypot(x - x0, z - z0) + 1.5 * rag(x * 0.6, z * 0.6))));
  for (let k = 0; k < N * N; k++) if (ground[k] === ground[k]) { raised[k] = ground[k] - base(X(k % N), Z(floor(k / N))); }
}
// Worked out the first time anybody asks. `waves` is the land without it.
function ready(waves) { if (!raised) { base = waves; shape(); } }
const read = (of, x, z) => { const u = (x - WEST) / CELL - 0.5, v = (z - NORTH) / CELL - 0.5, i = floor(u), j = floor(v); if (i < 0 || j < 0 || i >= N - 1 || j >= N - 1) return 0; const a = u - i, b = v - j, k = j * N + i; return (of[k] * (1 - a) + of[k + 1] * a) * (1 - b) + (of[k + N] * (1 - a) + of[k + N + 1] * a) * b; };
export function lie(x, z, waves) { if (!inVale(x, z)) return 0; ready(waves); return read(raised, x, z); }
export function covered(x, z, waves) { if (!inVale(x, z)) return 0; ready(waves); return read(cover, x, z); }
export function kept(x, z, waves) { if (!inVale(x, z)) return 0; ready(waves); return read(tall, x, z); }

// The same for the shaders. A height is split in two so that half floats keep it to a fraction of a millimetre.
export function paintVale(waves) {
  ready(waves); if (uLand.value) return; const d = new Uint16Array(N * N * 4), { toHalfFloat: half, fromHalfFloat: whole } = DataUtils;
  for (let k = 0; k < N * N; k++) { const h = raised[k]; if (h) { const a = half(h); d[k * 4] = a; d[k * 4 + 1] = half(h - whole(a)); } if (cover[k]) d[k * 4 + 2] = half(cover[k]); if (tall[k]) d[k * 4 + 3] = half(tall[k]); }
  const t = new DataTexture(d, N, N, RGBAFormat, HalfFloatType, undefined, undefined, undefined, LinearFilter, LinearFilter); t.needsUpdate = true; uLand.value = t;
}
export const centreVale = (origin) => { uVale.value.x = WEST - origin.x; uVale.value.y = NORTH - origin.z; };
export const VALE_GLSL = /* glsl */ `
uniform sampler2D uLand; uniform vec3 uVale;   // the land shaped by hand (vale.js), and the corner it starts from
vec3 landAt(vec2 p){ vec2 u=(p-uVale.xy)*uVale.z; if(any(lessThan(u,vec2(.001)))||any(greaterThan(u,vec2(.999)))) return vec3(0.); vec4 c=textureLod(uLand,u,0.); return vec3(c.r+c.g,c.b,c.a); }   // raised, what covers it, how tall the grass may grow
`;

// ---- water, for him ---------------------------------------------------------------------
// The level of the water over a place, or null where it is dry.
export function water(x, z, ground) {
  if (!inVale(x, z) || read(cover, x, z) < 0.9) return null;
  for (const p of [MERE, MARSH]) { const d = hypot(x - p.x, z - p.z); if (d < p.r * 1.3 && d < rim(p, atan2(x - p.x, z - p.z)) + 0.6 && ground < p.level) return p.level; }
  let out = null; for (const line of BROOK) { const near = beside(line, x, z); if (near.d < 4) { const a = line[near.i], b = line[near.i + 1], w = lerp(a[5], b[5], near.t); if (near.d < lerp(a[2], b[2], near.t) + 0.8 && ground < w) out = max(out ?? -1e9, w); } } return out;
}

// ---- places ------------------------------------------------------------------------------
// Each has a name that is his once he has been within `r` metres of it.
export const PLACES = [
  { id: 'mere', name: 'Heron Mere', x: MERE.x, z: MERE.z, r: 27 },
  { id: 'spout', name: 'The Spout', x: 166, z: -73, r: 10 },
  { id: 'leap', name: 'The Leap', x: -58, z: -141, r: 10 },
  { id: 'tor', name: 'Hob’s Tor', x: -77, z: -224, r: 9 },
  { id: 'marsh', name: 'Sinking Marsh', x: MARSH.x, z: MARSH.z, r: 17 },
  { id: 'stones', name: 'The Nine Stones', x: -150, z: 12, r: 13 },
  { id: 'fold', name: 'The Old Fold', x: 102, z: 28, r: 12 },
  { id: 'bales', name: 'Haymaker’s Field', x: 142, z: 64, r: 17 },
  { id: 'giant', name: 'The Fallen Giant', x: -96, z: 97, r: 13 },
];
export { TRAILS, beside };
// The running water that is loudest from a place: where it is, how far, and how much it falls there (0 to 1). For the ear.
export function murmur(x, z) { let best = null; if (!inVale(x, z)) return best; for (const line of BROOK) for (let i = 1; i < line.length; i++) { const p = line[i], q = line[i - 1], fall = min(1, 0.16 + max(0, q[5] - p[5]) / (hypot(p[0] - q[0], p[1] - q[1]) || 1) * 2.4), d = hypot(p[0] - x, p[1] - z), loud = fall / (1 + (d / 5) ** 2); if (d < 55 && (!best || loud > best.loud)) best = { x: p[0], z: p[1], d, fall, loud }; } return best; }
