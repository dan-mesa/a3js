// Reads his real markings off the reference photos: projects each photo through its solved
// camera onto the sculpted head and writes the blended colours to bake/arlo/coat-map.bin.
// Run: node tools/sample-coat.mjs   (macOS; uses sips to decode). The bake only needs the map.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { headShutSdf as headSdfLocal, noseSdf, eyeLocal, almond } from '../bake/sculpt.mjs';
import { MAP, mapPoint } from '../bake/arlo/coat-map.mjs';
import { ss, mix, clamp, norm, dot, mad, sub } from '../bake/math.mjs';
import { gradient } from '../bake/sculpt.mjs';

const { marks, views } = JSON.parse(readFileSync(new URL('./poses.json', import.meta.url)));
// Which photos to trust: soft, even light. white = a patch of clean white fur [x, y, radius] in photo pixels.
const USE = {
  E: { white: [2140, 1028, 40], q: 1.0 }, A: { white: [1400, 1112, 58], q: 0.9 },
  I: { white: [2280, 1160, 40], q: 1.0 }, H: { white: [1950, 1254, 60], q: 0.45 },
  F: { white: [2140, 1085, 14], q: 0.5 },
};
const lin = Float32Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const dir = mkdtempSync(join(tmpdir(), 'coat-'));
const mul3 = (A, B) => A.map((r) => B[0].map((_, j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const photos = Object.entries(USE).map(([key, u]) => {
  const v = views[key], out = join(dir, `${key}.bmp`);
  execFileSync('sips', ['-s', 'format', 'bmp', new URL(`../reference-photos/Arlo/${v.photo}.jpg`, import.meta.url).pathname, '--out', out], { stdio: 'ignore' });
  const b = readFileSync(out), start = b.readUInt32LE(10), W = b.readInt32LE(18), h = b.readInt32LE(22), H = Math.abs(h);
  const bytes = b.readUInt16LE(28) / 8, row = Math.ceil((W * bytes) / 4) * 4;
  if (W !== v.W || H !== v.H) throw new Error(`${v.photo}: expected ${v.W}x${v.H}, got ${W}x${H}`);
  // Average over a small disc; r in photo pixels.
  const px = (x, y, r) => {
    const c = [0, 0, 0]; let n = 0; const st = Math.max(1, Math.floor(r / 3));
    for (let j = -r; j <= r; j += st) for (let i = -r; i <= r; i += st) {
      const X = Math.round(x + i), Y = Math.round(y + j); if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const o = start + (h < 0 ? Y : H - 1 - Y) * row + X * bytes;
      c[0] += lin[b[o + 2]]; c[1] += lin[b[o + 1]]; c[2] += lin[b[o]]; n++;
    }
    return n ? c.map((q) => q / n) : null;
  };
  const [a, be, g] = v.pose, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(be), sb = Math.sin(be), cc = Math.cos(g), sc = Math.sin(g);
  const R = mul3([[cc, -sc, 0], [sc, cc, 0], [0, 0, 1]], mul3([[1, 0, 0], [0, ca, -sa], [0, sa, ca]], [[cb, 0, sb], [0, 1, 0], [-sb, 0, cb]]));
  const raw = (X) => { const q = R.map((r, i) => dot(r, X) + v.pose[3 + i]); return [(-v.f * q[0]) / q[2] + W / 2, (v.f * q[1]) / q[2] + H / 2, -q[2]]; };
  // What the solve could not fit is taken up by a smooth warp pinned at the landmarks.
  const pins = Object.entries(v.marks).map(([l, m]) => { const q = raw(marks[l]); return { at: marks[l], d: [m[0] - q[0], m[1] - q[1]] }; });
  const project = (X) => {
    const q = raw(X); let w = 0.35, dx = 0, dy = 0;
    for (const p of pins) { const k = Math.exp(-dot(sub(X, p.at), sub(X, p.at)) / (2 * 0.02 ** 2)); w += k; dx += k * p.d[0]; dy += k * p.d[1]; }
    return [q[0] + dx / w, q[1] + dy / w, q[2]];
  };
  const col = (k) => [R[0][k], R[1][k], R[2][k]];
  const eye = [0, 1, 2].map((k) => -dot(col(k), v.pose.slice(3)));
  const up = [0, 1, 2].map((k) => R[1][k]);
  const white = px(...u.white).map((c) => c / 0.72);
  return { key, ...u, px, project, eye, up, white, f: v.f };
});

const rims = [];
const { W, H } = MAP, map = new Uint8Array(W * H * 4), tally = {};
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const p = mapPoint(i, j, (q) => Math.min(headSdfLocal(...q), noseSdf(...q)));
  if (!p) continue;
  const n = gradient(headSdfLocal, ...p), ax = Math.abs(p[0]);
  const [u, v, w] = eyeLocal(...p), er = Math.hypot(u, v, w);
  let keep = ss(0.0010, 0.0030, noseSdf(...p));                        // not his nose
  if (er < 0.024 && w > 0) { const k = ss(0.0030, 0.0050, almond(u, v)); if (k < 1) rims.push([j, i]); keep *= k; } // nor his eyes
  // Nor an open mouth: he is panting in most of these.
  const round = Math.abs(((i + 0.5) / W) * 2 - 1) * Math.PI, limit = p[0] < 0 ? 1.70 : 1.84;
  keep *= ss(0.34, 0, round - (limit - 0.30) - 0.40 * ss(0.085, 0.05, p[2]) - 0.10 * Math.sin(p[2] * 330));
  keep *= ss(-0.012, 0.012, p[2] + 0.024 * ss(0.03, 0.01, ax));         // nor his ears
  if (keep <= 0) continue;
  const s = [0, 0, 0]; let sum = 0, best = 0;
  for (const P of photos) {
    const V = norm(sub(P.eye, p)), f = dot(n, V);
    if (f < 0.22) continue;
    let hidden = false;
    for (let t = 0.005; t < 0.12; t += 0.004) if (headSdfLocal(...mad(p, V, t)) < Math.min(0.0025, t * 0.12)) { hidden = true; break; }
    if (hidden) continue;
    const [x, y, z] = P.project(p), c = P.px(x, y, Math.max(1, Math.round((0.0006 * P.f) / z)));
    if (!c) continue;
    if (p[1] < -0.018 && p[2] < 0.1 && c[2] / P.white[2] > (c[1] / P.white[1]) * 0.97) continue;  // gums and tongue, not fur
    const k = (P.q * ss(0.18, 0.75, f)) ** 4;
    const light = 0.70 + 0.30 * dot(n, P.up);                          // even out the light from the sky
    for (let m = 0; m < 3; m++) s[m] += (k * c[m]) / P.white[m] / light;
    sum += k; best = Math.max(best, ss(0.22, 0.45, f));
    tally[P.key] = (tally[P.key] ?? 0) + (k > 0.1 ? 1 : 0);
  }
  if (!sum) continue;
  const o = (j * W + i) * 4;
  const c = s.map((v) => v / sum), top = Math.max(...c);
  if (top > 0.6) { const k = (0.6 + 0.2 * (1 - Math.exp(-(top - 0.6) / 0.2))) / top; for (let m = 0; m < 3; m++) c[m] *= k; } // sunlit whites keep their shape
  const lum = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1, deep = mix(mix(0.95, 0.53, ss(0.03, 0.25, lum)), 1, ss(0.42, 0.66, lum)) * Math.max(1, 0.024 / Math.max(lum, 0.006)); // deepen the midtones: the scene's sun is far stronger than the photos'
  for (let m = 0; m < 3; m++) c[m] *= deep;
  c[1] = Math.min(c[1], (c[0] + c[2]) * 0.505);                       // no green cast from the grass
  c[2] = Math.min(c[2], c[1] * mix(0.86, 1, ss(0.2, 0.55, lum)));       // nor blue from the shade
  c[0] = Math.max(c[0], c[1] * mix(1.16, 1, ss(0.2, 0.55, lum)));
  for (let m = 0; m < 3; m++) map[o + m] = Math.round(255 * Math.sqrt(clamp(c[m])));
  map[o + 3] = Math.round(255 * keep * best);
}
// Carry the fur colour around his eyes in to the lid.
for (let left = rims, pass = 0; left.length && pass < 40; pass++) {
  const snap = map.slice(), next = [];
  for (const [j, i] of left) {
    const o = (j * W + i) * 4, s = [0, 0, 0]; let n = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = ((j + b) * W + i + a) * 4; if (snap[q + 3] > 200) { n++; for (let m = 0; m < 3; m++) s[m] += snap[q + m]; } }
    if (n < 2) { next.push([j, i]); continue; }
    for (let m = 0; m < 3; m++) map[o + m] = Math.round((s[m] / n) * 0.985);
    map[o + 3] = 255;
  }
  left = next;
}
// A small median takes out the whiskers and single bright strands but keeps the merle.
const src = map.slice(), box = [];
for (let j = 2; j < H - 2; j++) for (let i = 2; i < W - 2; i++) {
  const o = (j * W + i) * 4; if (!src[o + 3]) continue;
  box.length = 0;
  for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const q = ((j + b) * W + i + a) * 4; if (src[q + 3]) box.push(q); }
  box.sort((a, b) => src[a + 1] - src[b + 1]);
  const lo = box.length >> 2, hi = Math.max(lo + 1, box.length - lo);
  for (let m = 0; m < 3; m++) { let t = 0; for (let k = lo; k < hi; k++) t += src[box[k] + m]; map[o + m] = Math.round(t / (hi - lo)); }
}
writeFileSync(new URL('../bake/arlo/coat-map.bin', import.meta.url), map);
rmSync(dir, { recursive: true });
console.log('texels lit by each photo', tally);
