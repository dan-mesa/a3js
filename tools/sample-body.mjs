// Reads his body markings off the photos listed in body-pins.json and writes bake/arlo/body-map.bin.
// He stands differently in every photo, so each is bent onto the model through paired landmarks
// (a thin-plate spline) instead of solved as a rigid camera. Run: node tools/sample-body.mjs  (macOS; uses sips)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { bodySdf, headSdf, parts, gradient } from '../bake/sculpt.mjs';
import { BODY, bodyPoint } from '../bake/arlo/coat-map.mjs';
import { ss, mix, clamp, norm, dot, mad, sub, cross } from '../bake/math.mjs';

const { note, ...VIEWS } = JSON.parse(readFileSync(new URL('./body-pins.json', import.meta.url)));
const FUR = 0.016;                                                      // what the camera sees floats this far off the skin
const furSdf = (p) => Math.min(bodySdf(...p), headSdf(...p)) - FUR;
const lin = Float32Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const dir = mkdtempSync(join(tmpdir(), 'coat-'));

function solve(A, B) {                                                  // Gaussian elimination, several right-hand sides
  const n = A.length;
  for (let i = 0; i < n; i++) {
    let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
    [A[i], A[p]] = [A[p], A[i]]; [B[i], B[p]] = [B[p], B[i]];
    for (let j = 0; j < n; j++) if (j !== i) {
      const f = A[j][i] / A[i][i]; if (!f) continue;
      for (let k = i; k < n; k++) A[j][k] -= f * A[i][k];
      for (let k = 0; k < B[0].length; k++) B[j][k] -= f * B[i][k];
    }
  }
  return B.map((r, i) => r.map((v) => v / A[i][i]));
}
function spline(pins) {
  const n = pins.length, U = (a, b) => { const r = ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) / 1e5; return r > 0 ? r * Math.log(r) : 0; };
  const A = Array.from({ length: n + 3 }, () => new Array(n + 3).fill(0)), B = [];
  pins.forEach((p, i) => {
    pins.forEach((q, j) => { A[i][j] = U(p, q); }); A[i][i] += 0.02;    // a little slack: my landmarks are not perfect
    [1, p[0] / 300, p[1] / 300].forEach((v, k) => { A[i][n + k] = v; A[n + k][i] = v; }); B.push([p[2], p[3]]);
  });
  B.push([0, 0], [0, 0], [0, 0]);
  const w = solve(A, B);
  return (x, y) => {
    const o = [0, 1].map((k) => w[n][k] + (w[n + 1][k] * x) / 300 + (w[n + 2][k] * y) / 300);
    pins.forEach((p, i) => { const u = U([x, y], p); o[0] += w[i][0] * u; o[1] += w[i][1] * u; });
    return o;
  };
}
const photos = Object.entries(VIEWS).map(([key, v]) => {
  const out = join(dir, `${key}.bmp`);
  execFileSync('sips', ['-s', 'format', 'bmp', new URL(`../reference-photos/Arlo/${v.photo}.jpg`, import.meta.url).pathname, '--out', out], { stdio: 'ignore' });
  const b = readFileSync(out), start = b.readUInt32LE(10), W = b.readInt32LE(18), h = b.readInt32LE(22), H = Math.abs(h);
  const bytes = b.readUInt16LE(28) / 8, row = Math.ceil((W * bytes) / 4) * 4;
  const px = (gx, gy, r) => {                                           // mean colour of a small disc, in grid pixels
    const x = v.offset[0] + gx * v.scale, y = v.offset[1] + gy * v.scale, R = Math.max(1, Math.round(r * v.scale)), c = [0, 0, 0]; let n = 0;
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const X = Math.round(x + i), Y = Math.round(y + j); if (X < 0 || Y < 0 || X >= W || Y >= H || i * i + j * j > R * R + 1) continue;
      const o = start + (h < 0 ? Y : H - 1 - Y) * row + X * bytes;
      c[0] += lin[b[o + 2]]; c[1] += lin[b[o + 1]]; c[2] += lin[b[o]]; n++;
    }
    return n ? c.map((q) => q / n) : null;
  };
  const a = (v.angle * Math.PI) / 180, [d, hgt, tx, ty, tz, fov] = v.cam;
  const eye = [tx + Math.sin(a) * d, hgt, tz + Math.cos(a) * d], f = norm(sub([tx, ty, tz], eye)), r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
  const k = 860 / 2 / Math.tan((fov * Math.PI) / 360) / 1.125;
  const model = (p) => { const q = sub(p, eye), z = dot(q, f); return [640 + (k * dot(q, r)) / z, 382.2 - (k * dot(q, u)) / z]; };
  const white = px(...v.white).map((c) => c / 0.72 / (v.gain ?? 1));    // gain: he stood in dimmer light than his collar did
  const skip = (v.skip ?? []).map((s) => (x, y) => s.reduce((on, [ax, ay], i) => { const [bx, by] = s[(i + 1) % s.length]; return (ay > y) !== (by > y) && x < ax + ((bx - ax) * (y - ay)) / (by - ay) ? !on : on; }, false));
  return { key, skip: (x, y) => skip.some((f) => f(x, y)), side: Math.sign(eye[0]), q: v.q, eye, model, warp: spline(v.pins), px, white, mm: k / d / 1000 };
});

const { W, H } = BODY, map = new Uint8Array(W * H * 2 * 4), tally = {}, masked = new Uint8Array(W * H * 2);
for (const side of [1, -1]) for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const p = bodyPoint(i, j, side, furSdf); if (!p) continue;
  const d = parts(...p), leg = Math.min(...d.legs), trunk = Math.min(d.torso, d.neck), n = gradient((...q) => furSdf(q), ...p);
  let keep = ss(0.002, 0.014, d.tail - Math.min(trunk, leg) + 0.008 * (p[2] > -0.3));           // the tail hangs differently in every photo
  keep *= ss(0.004, 0.02, headSdf(...p) - FUR);                                                 // leave the face alone
  keep *= p[2] > -0.1 ? ss(0.10, 0.15, p[1]) : ss(0.17, 0.25, p[1]);                            // lower legs are lost in the grass
  if (keep <= 0) continue;
  const s = [0, 0, 0]; let sum = 0, best = 0;
  for (const P of photos) {
    if (P.side !== side) continue;
    const V = norm(sub(P.eye, p)), f = dot(n, V); if (f < 0.2) continue;
    let hidden = false;
    for (let t = 0.02; t < 0.3; t += 0.012) if (furSdf(mad(p, V, t)) < -0.004) { hidden = true; break; }
    if (hidden) continue;
    const at = P.warp(...P.model(p)); if (P.skip(...at)) { masked[((side > 0 ? 0 : H) + j) * W + i] = 1; continue; }
    const c = P.px(...at, 1.1 * P.mm); if (!c) continue;
    const a = c.map((v, m) => v / P.white[m]);
    if (a[1] > a[0] * 1.03 || a[2] > a[0] * 1.12) continue;                                     // grass, collar or harness, not fur
    const k = (P.q * ss(0.15, 0.7, f)) ** 4, light = 0.72 + 0.28 * n[1];
    for (let m = 0; m < 3; m++) s[m] += (k * a[m]) / light;
    sum += k; best = Math.max(best, ss(0.2, 0.42, f)); tally[P.key] = (tally[P.key] ?? 0) + 1;
  }
  if (!sum) continue;
  const c = s.map((v) => v / sum), top = Math.max(...c);
  if (top > 0.6) { const k = (0.6 + 0.2 * (1 - Math.exp(-(top - 0.6) / 0.2))) / top; for (let m = 0; m < 3; m++) c[m] *= k; }
  // Same toning as the head map, so the two meet without a seam.
  const lum = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1, deep = mix(mix(0.95, 0.53, ss(0.03, 0.25, lum)), 1, ss(0.42, 0.66, lum)) * Math.max(1, 0.024 / Math.max(lum, 0.006));
  for (let m = 0; m < 3; m++) c[m] *= deep;
  c[1] = Math.min(c[1], (c[0] + c[2]) * 0.505);
  c[2] = Math.min(c[2], c[1] * mix(0.86, 1, ss(0.2, 0.55, lum)));
  c[0] = Math.max(c[0], c[1] * mix(1.16, 1, ss(0.2, 0.55, lum)));
  // Warm outdoor colour reads as rust next to his face, so bring it most of the way back to the same brown.
  const red = c[0] / c[1], blue = c[2] / c[1];
  if (red > 1.40) c[0] = c[1] * (1.40 + (red - 1.40) * 0.4);
  if (blue < 0.84) c[2] = c[1] * (0.84 - (0.84 - blue) * 0.4);
  const o = ((side > 0 ? 0 : H) + j) * W * 4 + i * 4;
  for (let m = 0; m < 3; m++) map[o + m] = Math.round(255 * Math.sqrt(clamp(c[m])));
  map[o + 3] = Math.round(255 * keep * best);
}
// Close small holes where the harness, collar or a blade of grass was thrown out.
// Masked patches are real coat with something in front, so they are filled all the way in from their edges.
for (let pass = 0; pass < 70; pass++) {
  const src = map.slice();
  for (let half = 0; half < 2; half++) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) {
    const o = ((half * H + j) * W + i) * 4; if (src[o + 3] || (pass >= 14 && !masked[o / 4])) continue;
    const s = [0, 0, 0, 0]; let n = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = o + (b * W + a) * 4; if (src[q + 3] > 60) { n++; for (let m = 0; m < 4; m++) s[m] += src[q + m]; } }
    if (n >= 4) for (let m = 0; m < 4; m++) map[o + m] = Math.round(s[m] / n);
  }
}
// Hairs average the map as they cross it, which flattens the merle, so lift light streaks and deepen dark ones first.
{
  const L = new Float32Array(W * H * 2), R = 16;
  const at = (o) => (map[o] ** 2 * 0.3 + map[o + 1] ** 2 * 0.6 + map[o + 2] ** 2 * 0.1) / 65025;
  for (let k = 0; k < L.length; k++) L[k] = map[k * 4 + 3] ? at(k * 4) : -1;
  for (let half = 0; half < 2; half++) for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = (half * H + j) * W + i, l = L[k]; if (l < 0 || l > 0.4) continue;
    let s = 0, n = 0;
    for (let b = -R; b <= R; b += 2) for (let a = -R; a <= R; a += 2) {
      const X = i + a, Y = j + b; if (X < 0 || Y < 0 || X >= W || Y >= H || a * a + b * b > R * R) continue;
      const v = L[(half * H + Y) * W + X]; if (v >= 0 && v < 0.4) { s += v; n++; }                    // white fur does not count
    }
    const g = Math.sqrt(mix(clamp((l / (s / n)) ** 0.65, 0.6, 1.7), 1, ss(0.22, 0.4, l)));
    for (let m = 0; m < 3; m++) map[k * 4 + m] = Math.min(255, Math.round(map[k * 4 + m] * g));
  }
}
writeFileSync(new URL('../bake/arlo/body-map.bin', import.meta.url), map);
rmSync(dir, { recursive: true });
console.log('texels lit by each photo', tally);
