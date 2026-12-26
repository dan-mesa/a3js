// Skin weights: how strongly each point of him follows each bone.
// Heat is spread from the bones through the inside of his body, so a thigh never drags the belly beside it
// just because they are close in the air. One field serves skin and hair, so they always move together.
import { fullSdf, headSdfLocal, neckSdf } from './sculpt.mjs';
import { worldToHead } from '../src/anatomy.js';
import { BONES, BONE } from '../src/skeleton.js';
import { cone } from './math.mjs';

const H = 0.008, LO = [-0.176, -0.012, -0.66], N = [45, 100, 148];
const [NX, NY, NZ] = N, at = (i, j, k) => i + NX * (j + NY * k), COUNT = NX * NY * NZ, B = BONES.length;
const SHARPEN = 2.2;
let W = null;

function solve() {
  const inside = new Uint8Array(COUNT), pin = new Int16Array(COUNT).fill(-1), cells = [];
  for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const p = [LO[0] + i * H, LO[1] + j * H, LO[2] + k * H], c = at(i, j, k);
    if (i === 0 || j === 0 || k === 0 || i === NX - 1 || j === NY - 1 || k === NZ - 1 || fullSdf(...p) > 0.006) continue;
    inside[c] = 1; cells.push(c);
    let best = 0;
    BONES.forEach((b, bi) => { for (const [a, e, r] of b.cores) { const d = cone(...p, a, e, 0, 0) - Math.max(r, H * 0.75); if (d < best) { best = d; pin[c] = bi; } } });
    if (p[1] > 0.5 && p[2] > 0.2) { const h = worldToHead(p); if (headSdfLocal(...h) < 0.004 && (neckSdf(...p) > 0.012 || h[2] > 0.03 || h[1] > 0.012)) pin[c] = BONE.head; }
  }
  W = new Float32Array(COUNT * B);
  const seeded = new Uint8Array(COUNT);
  for (const c of cells) if (pin[c] >= 0) { W[c * B + pin[c]] = 1; seeded[c] = 1; }
  // Start every free cell from its nearest pinned one, then relax.
  let edge = cells.filter((c) => seeded[c]);
  const near = [1, -1, NX, -NX, NX * NY, -NX * NY];
  while (edge.length) { const next = []; for (const c of edge) for (const o of near) { const q = c + o; if (!inside[q] || seeded[q]) continue; seeded[q] = 1; for (let b = 0; b < B; b++) W[q * B + b] = W[c * B + b]; next.push(q); } edge = next; }
  const free = Int32Array.from(cells.filter((c) => pin[c] < 0)), links = new Int32Array(free.length * 6), count = new Uint8Array(free.length);
  free.forEach((c, i) => { for (const o of near) if (inside[c + o]) links[i * 6 + count[i]++] = (c + o) * B; });
  const over = 1.75;
  for (let it = 0; it < 90; it++) for (let i = 0; i < free.length; i++) {
    const n = count[i], c = free[i] * B; if (!n) continue;
    for (let b = 0; b < B; b++) { let s = 0; for (let k = 0; k < n; k++) s += W[links[i * 6 + k] + b]; W[c + b] += over * (s / n - W[c + b]); }
  }
  // Let the field spill a little past the skin so surface points can be sampled smoothly.
  for (let step = 0; step < 5; step++) {
    const add = [];
    for (let k = 1; k < NZ - 1; k++) for (let j = 1; j < NY - 1; j++) for (let i = 1; i < NX - 1; i++) {
      const c = at(i, j, k); if (inside[c]) continue;
      const n = near.map((o) => c + o).filter((q) => inside[q]); if (n.length) add.push([c, n]);
    }
    for (const [c, n] of add) { for (let b = 0; b < B; b++) { let s = 0; for (const q of n) s += W[q * B + b]; W[c * B + b] = s / n.length; } }
    for (const [c] of add) inside[c] = 1;
  }
  solve.inside = inside;
}

// The four strongest bones at a point, as [bones, weights] in bytes.
export function weightsAt(p, headOnly = false) {
  if (headOnly) return [[BONE.head, 0, 0, 0], [255, 0, 0, 0]];
  if (!W) solve();
  const g = p.map((v, i) => Math.max(0, Math.min(N[i] - 1.001, (v - LO[i]) / H))), f = g.map(Math.floor), t = g.map((v, i) => v - f[i]);
  const w = new Float64Array(B); let sum = 0;
  for (let c = 0; c < 8; c++) {
    const o = [c & 1, (c >> 1) & 1, c >> 2], q = at(f[0] + o[0], f[1] + o[1], f[2] + o[2]);
    if (!solve.inside[q]) continue;
    const k = o.reduce((a, v, i) => a * (v ? t[i] : 1 - t[i]), 1); sum += k;
    for (let b = 0; b < B; b++) w[b] += k * W[q * B + b];
  }
  if (sum < 1e-6) throw new Error(`no weights at ${p}`);
  const top = [...w].map((v, b) => [Math.max(0, v / sum) ** SHARPEN, b]).sort((a, b) => b[0] - a[0]).slice(0, 4), total = top.reduce((a, v) => a + v[0], 0);
  const bytes = top.map((v) => Math.round((v[0] / total) * 255)); bytes[0] += 255 - bytes.reduce((a, v) => a + v, 0);
  return [top.map((v) => v[1]), bytes];
}
