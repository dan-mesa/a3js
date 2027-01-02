// The endless meadow. Ground, grass, flowers and trees are laid out around him as he goes and taken up again behind him,
// so it costs the same however far he runs. What grows where comes from terrain.js; how it looks comes from field.js.
import * as THREE from 'three';
import { COMMON, SUN_DIR, material } from './shared.js';
import { ribbonBatch, dataTexture } from './batch.js';
import { fieldMaterial, FIELD_GLSL, GROUND_VERT, GROUND_FRAG, GRASS_VERT, SEED_FRAG, DAISY_VERT, PLAIN, daisy, pollen } from './field.js';
import { TERRAIN, CUT, LAWN, HUE_TILE, TALL, height, waves, origin, centreOn, hash, woods, deep, beyond } from './terrain.js';
import { paintVale } from './vale.js';
import { around, free, TRUNK } from './stones.js';
import { PARTING } from './parting.js';
import { nearest, within, OPEN } from './hollow.js';
import { FOLD, WAY as FOLD_WAY } from './herd.js';
import { RING, WAY as RING_WAY } from './ring.js';
import { WAY as KITE_WAY } from './chase.js';
import { WAY as THROW_WAY } from './throw.js';
import { WAY as BRAMBLE_WAY } from './search.js';
import { WAY as PICNIC_WAY } from './picnic.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
let seed = 23; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const EARTH = 860;            // how far the ground reaches
const SHADE = { size: 320, res: 1024, step: 10 };
export const own = { ...TERRAIN, ...PARTING, uHue: { value: null }, uShade: { value: null }, uShadeAt: { value: new THREE.Vector3(0, 0, 1 / SHADE.size) }, uCentre: { value: new THREE.Vector2() }, uSee: { value: new THREE.Vector2() }, // uSee.x: the height of his back
  uCast: { value: null }, uCastAt: { value: new THREE.Vector3() }, uRing: { value: new THREE.Vector4(0, 0, 0, 0) }, uLead: { value: new THREE.Vector4() }, uBend: { value: new THREE.Vector4(0, 0, 0, 0) }, uWind: { value: new THREE.Vector4() }, uWinds: { value: new THREE.Vector4() }, uWound: { value: 0 },  // shadows of what a game has put out, and its chalk ring: sheep.js, hurdles.js and kite.js set them
  uWatch: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uWary: { value: Array.from({ length: 6 }, () => new THREE.Vector2()) }, uFar: { value: Array.from({ length: 24 }, () => new THREE.Vector4()) }, uWatching: { value: 0 },  // what the geese can see: geese.js
  uLog: { value: new THREE.Vector4() }, uLogSun: { value: new THREE.Vector4(0, 0, 0, 0) } };                                                               // the nearest hollow log: log.js
export const endless = (o) => fieldMaterial({ ...o, defines: { ENDLESS: 1, ...o.defines }, uniforms: { ...own, ...o.uniforms } });

// Fireflies over the grass, from dusk until it begins to get light. Each wanders about a place of its own and glows for a second or so at a time.
function fireflies() {
  const n = 220, g = new THREE.BufferGeometry(), at = new Float32Array(n * 3), luck = new Float32Array(n * 2); for (let i = 0; i < n * 3; i++) at[i] = rand(); for (let i = 0; i < n * 2; i++) luck[i] = rand(); g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setAttribute('aLuck', new THREE.BufferAttribute(luck, 2));
  const m = new THREE.Points(g, endless({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec2 aLuck; uniform float uFlies; varying float vA; ${COMMON}${FIELD_GLSL}
    void main(){ float t=uTime*.35+aLuck.x*40.; vec2 p=position.xz*25.+vec2(sin(t)+.6*sin(t*2.3+1.),cos(t*.83)+.6*sin(t*1.9))*.9; p=mod(p-cameraPosition.xz+12.5,25.)-12.5+cameraPosition.xz;
      vec3 w=vec3(p.x,height(p)+.35+.55*deep(p)+position.y*1.1+.15*sin(t*1.7),p.y); float l=distance(w,cameraPosition), blink=pow(max(0.,sin(uTime*(.9+aLuck.y*.6)+aLuck.x*60.)),3.);
      vA=blink*uFlies*smoothstep(.8,1.8,l)*smoothstep(12.5,9.,l); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=clamp(.11/(uPixel*l),4.,90.); }`,
    fragmentShader: 'varying float vA; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(1.5,1.75,.35)*vA*(exp(-r*r*40.)*3.+exp(-r*4.5)*.35*smoothstep(1.,.7,r)),1.); }' }));
  m.frustumCulled = false; m.renderOrder = 12; return m;
}

// The same patches of colour as the portrait's field, made to tile.
function paintHue(renderer) {
  const rt = new THREE.WebGLRenderTarget(2048, 2048, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material({ vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 vUv; ${COMMON}
    float tiled(float cells, float k){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*lattice(vUv*cells+k*float(i+1),vec2(cells)); cells*=2.; a*=.5; } return s/.9375; }
    void main(){ float a=tiled(32.,0.), b=tiled(140.,9.), s=smoothstep(.62,.82,tiled(66.,31.));
      vec3 c=mix(vec3(.085,.2,.018), vec3(.235,.385,.036), smoothstep(.25,.75,a*.6+b*.4));
      gl_FragColor=vec4(sqrt(mix(c, vec3(.33,.31,.09), s*.35)), tiled(260.,5.)); }` }));
  q.frustumCulled = false; renderer.setRenderTarget(rt); renderer.render(q, new THREE.Camera()); renderer.setRenderTarget(null);
  own.uHue.value = rt.texture;
}

// The ground is a quilt of square patches, each a grid of the same few hundred squares: small patches near him, and each ring of patches beyond twice the size of the last. They lie at fixed places
// in the world, so the land never crawls as he goes over it, and the corners of each slide on to the coarser grid before that takes over, so nothing is seen to change.
const QUILT = { n: 24, size: 6, levels: 7, reach: 2.6 };      // squares along a side; metres across the smallest; how many sizes; how far each goes, in its own widths
class Ground {
  constructor() {
    const n = QUILT.n, pos = [], idx = [], MAX = 420; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) pos.push(i, 0, j);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; if ((i + j) & 1) idx.push(a, b, a + 1, a + 1, b, b + 1); else idx.push(a, b, b + 1, a, b + 1, a + 1); }
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    this.at = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); this.at.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aPatch', this.at); this.max = MAX; this.lies = new Map(); this.ball = new THREE.Sphere();
    this.mesh = new THREE.Mesh(g, endless({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, side: THREE.DoubleSide, defines: { QUILT: QUILT.n.toFixed(1) } })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6;
  }
  update(x, z, frustum) {
    const top = QUILT.levels - 1, s = QUILT.size * 2 ** top; this.n = 0; if (this.lies.size > 6000) this.lies.clear();
    for (let i = Math.floor((x - EARTH) / s); i <= Math.floor((x + EARTH) / s); i++) for (let j = Math.floor((z - EARTH) / s); j <= Math.floor((z + EARTH) / s); j++) this.#lay(i, j, top, x, z, frustum);
    this.g.instanceCount = this.n; this.at.clearUpdateRanges(); this.at.addUpdateRange(0, this.n * 4); this.at.needsUpdate = true;
  }
  #lay(i, j, level, x, z, frustum) {
    const s = QUILT.size * 2 ** level, near = Math.hypot(Math.max(0, i * s - x, x - (i + 1) * s), Math.max(0, j * s - z, z - (j + 1) * s)); if (near > EARTH) return;
    const key = (level * 65536 + (i & 65535)) * 65536 + (j & 65535); let lie = this.lies.get(key); if (lie === undefined) this.lies.set(key, lie = height((i + 0.5) * s, (j + 0.5) * s));
    this.ball.center.set((i + 0.5) * s - origin.x, lie, (j + 0.5) * s - origin.z); this.ball.radius = s * 0.71 + Math.min(26, 3 + s * 0.5); if (!frustum.intersectsSphere(this.ball)) return;
    if (level && near < QUILT.reach * s / 2) { for (let k = 0; k < 4; k++) this.#lay(i * 2 + (k & 1), j * 2 + (k >> 1), level - 1, x, z, frustum); return; }
    if (this.n < this.max) this.at.array.set([i * s - origin.x, j * s - origin.z, s / QUILT.n, QUILT.reach * s], this.n++ * 4);
  }
}

// ---- things laid out in square patches -------------------------------------
// A layer keeps a grid of patches around him. A patch he leaves behind is picked up and laid down again in front.
class Patches {
  constructor({ size, near = 0, far, kinds, mat, order, tall, grows }) {
    this.grows = grows; this.size = size; this.near = near; this.far = far; this.kinds = kinds; this.tall = tall; this.group = new THREE.Group();
    this.across = Math.ceil((2 * far) / size) + 1;
    this.slots = Array.from({ length: this.across ** 2 }, () => { const m = new THREE.Mesh(kinds[0], mat); m.renderOrder = order; this.group.add(m); return m; });
    const r = size * Math.SQRT1_2; for (const g of kinds) g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), r + size * 0.12 + tall);
  }
  // Draws only this share of what grows here, a little wider to cover the same ground.
  thin(share) { this.full ??= this.kinds.map((g) => g.instanceCount); this.kinds.forEach((g, i) => { g.instanceCount = Math.ceil(this.full[i] * share); }); const u = this.slots[0].material.uniforms.uW; if (u) { this.wide ??= u.value; u.value = this.wide * share ** -0.45; } }
  update(x, z) {
    const { size: s, across: n } = this, i0 = Math.floor((x - this.far) / s), j0 = Math.floor((z - this.far) / s);
    for (let i = i0; i < i0 + n; i++) for (let j = j0; j < j0 + n; j++) {
      const m = this.slots[(((i % n) + n) % n) * n + (((j % n) + n) % n)], cx = (i + 0.5) * s, cz = (j + 0.5) * s;
      const dx = Math.abs(cx - x), dz = Math.abs(cz - z), h = s / 2;                                                  // nearest and farthest points of the patch
      m.visible = Math.hypot(Math.max(0, dx - h), Math.max(0, dz - h)) < this.far && Math.hypot(dx + h, dz + h) > this.near * 0.78;
      if (!m.visible) continue;
      if (m.i !== i || m.j !== j) { m.i = i; m.j = j; m.lie = height(cx, cz); m.geometry = this.kinds[Math.floor(hash(i, j, 7) * this.kinds.length)]; m.bare = this.grows ? !this.grows(cx, cz, s) : false; }
      if (m.bare) { m.visible = false; continue; }
      m.position.set(cx - origin.x, m.lie, cz - origin.z);
    }
  }
}

// Blades per square metre, then the share of them that grow long in tall stands and how much stouter those are, the band each layer covers (metres from him), its patch size, and the blades themselves.
const GRASS = [
  { dense: 1450, share: 0.24, stout: 1.05, near: 0, far: 3.6, size: 1.8, seg: 3, w: 0.0062, h: 0.125, tuft: 0.11 },
  { dense: 700, share: 0.36, stout: 1.05, near: 3.6, far: 8, size: 4, seg: 2, w: 0.0092, h: 0.155, tuft: 0.16 },
  { dense: 180, share: 0.72, stout: 0.95, near: 8, far: 17, size: 8, seg: 1, w: 0.018, h: 0.17, tuft: 0.21 },
  { dense: 38, share: 1, near: 17, far: 38, size: 17, seg: 1, w: 0.041, h: 0.22 },
  { dense: 5.2, share: 1, near: 38, far: 95, size: 40, seg: 1, w: 0.12, h: 0.32 },
];
// Seed heads on thin stalks, only in tall stands.
const SEEDS = [{ dense: 20, near: 0, far: 18, size: 5, seg: 7, w: 0.0068 }, { dense: 4, near: 18, far: 58, size: 14.5, seg: 3, w: 0.015 }].map((L) => ({ ...L, h: 1, share: 1, defines: { SEEDS: 1 },
  grows: (x, z, s) => { for (const i of [-0.5, -0.17, 0.17, 0.5]) for (const j of [-0.5, -0.17, 0.17, 0.5]) if (deep(x + i * s, z + j * s) > 0.01) return true; return false; } }));
function grass() {
  const KINDS = 3;
  return [...GRASS, ...SEEDS].map((L, li) => {
    const n = Math.round((L.dense * L.size ** 2) / 128) * 128, B = new Float32Array(n * KINDS * 4), Q = new Uint8Array(n * KINDS * 4);
    for (let i = 0; i < n * KINDS; i++) {
      let x = rand() * L.size, z = rand() * L.size;
      if (L.tuft && rand() < 0.6) { const c = L.tuft, j = () => (rand() - 0.5) * c * 0.75, u = Math.round(x / c), v = Math.round(z / c); x = (u + Math.sin(v * 7.1) * 0.35) * c + j(); z = (v + Math.sin(u * 5.3) * 0.35) * c + j(); }
      B.set([x - L.size / 2, z - L.size / 2, 0, 0], i * 4); for (let k = 0; k < 4; k++) Q[i * 4 + k] = rand() * 255;
    }
    const mat = endless({ vertexShader: GRASS_VERT, fragmentShader: L.defines ? SEED_FRAG : PLAIN, side: THREE.DoubleSide, defines: L.defines,
      uniforms: { uShare: { value: L.share }, uStout: { value: L.stout ?? 0.7 }, uW: { value: L.w }, uH: { value: L.h }, uB: { value: dataTexture(B) }, uR: { value: dataTexture(Q) }, uBand: { value: new THREE.Vector2(L.near, L.far) } } });
    return new Patches({ ...L, mat, kinds: Array.from({ length: KINDS }, (_, k) => ribbonBatch(L.seg, k * n, n)), order: 2 + (li % 5), tall: TALL * 1.5 });
  });
}
function daisies() {
  const base = daisy(), size = 7, n = 480;
  const kinds = Array.from({ length: 5 }, () => {
    const g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k of ['position', 'aK']) g.setAttribute(k, base.attributes[k]);
    const B = new Float32Array(n * 4), need = new Float32Array(n);
    for (let i = 0; i < n;) { const x = (rand() - 0.5) * size, z = (rand() - 0.5) * size, rare = rand(); for (let k = 0, m = 1 + Math.floor(rand() * 9); k < m && i < n; k++, i++) { B.set([x + (rand() - 0.5) * 0.7, z + (rand() - 0.5) * 0.7, rand(), rand()], i * 4); need[i] = rare; } }
    g.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute('aY', new THREE.InstancedBufferAttribute(need, 1)); g.instanceCount = n; return g;
  });
  const far = 21; return new Patches({ size, far, kinds, order: 2, tall: 0.8, mat: endless({ side: THREE.DoubleSide, vertexShader: DAISY_VERT, fragmentShader: PLAIN, uniforms: { uBand: { value: new THREE.Vector2(0, far) } } }) });
}

// ---- trees ------------------------------------------------------------------
// Each kind is grown once at three levels of detail that share a shape, then planted many times. Leaves swell as one level takes over from another.
const TREE_RANGE = 430, LEVELS = [{ near: 0, far: 24, leaves: 4200, size: [0.115, 0.115] }, { near: 24, far: 110, leaves: 760, size: [0.28, 0.24] }, { near: 110, far: TREE_RANGE, leaves: 105, size: [0.80, 0.62] }];
const KINDS = [ // height, crown width, where the crown starts, all in metres for a tree of average size
  { H: 9.2, W: 3.3, low: 0.26 }, { H: 11, W: 3.6, low: 0.30 }, { H: 7.6, W: 3.4, low: 0.25 }, { H: 10, W: 2.7, low: 0.22 },
  { H: 2.3, W: 1.35, low: 0, shrub: true }, { H: 1.6, W: 1.2, low: 0, shrub: true },
];
function growTree({ H, W, low, shrub }) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), lobes = [];
  const count = shrub ? 9 : 15;
  for (let i = 0; i < count; i++) {
    const q = shrub ? rand() * 0.6 + 0.12 : lerp(low + 0.10, 0.90, Math.pow((i + rand()) / count, 0.9)), a = i * 2.4 + rand(), wide = shrub ? 0.62 : Math.sin(Math.PI * Math.min(1, Math.max(0.12, (q - low + 0.12) / (1.12 - low)))) ** 0.7;
    lobes.push([Math.cos(a) * W * 0.62 * wide * (0.45 + rand() * 0.55), H * q, Math.sin(a) * W * 0.62 * wide * (0.45 + rand() * 0.55), W * (0.30 + rand() * 0.2)]);
  }
  // Leaves come in sprays of four, scattered over the lobes.
  const spray = []; for (let i = 0; i < 4; i++) { const a = i * 1.62, c = Math.cos(a), s = Math.sin(a), w = 0.27; spray.push([c * 0.12, s * 0.12, 0.12], [c * 0.6 - s * w, s * 0.6 + c * w, 0], [c * 1.08, s * 1.08, -0.2], [c * 0.6 + s * w, s * 0.6 - c * w, 0]); }
  const leaf = ({ leaves, size }) => {
    const n = shrub ? Math.round(leaves * 0.36) : leaves, big = shrub ? 0.62 : 1, at = [], off = [], nrm = [], q2 = [], deep = [], idx = [], u = V(), v = V(), N = V();
    for (let k = 0; k < n; k++) {
      const [lx, ly, lz, lr] = lobes[k % count], y = rand() * 2 - 1, b = rand() * 6.283, q = Math.sqrt(1 - y * y), d = lr * (0.62 + rand() * 0.46), s = (size[0] + rand() * size[1]) * big;
      N.set(q * Math.cos(b), y * 0.9 + 0.12, q * Math.sin(b)).normalize(); const spin = rand() * 6.283, tone = rand(), o = at.length / 3;
      const px = lx + N.x * d, py = Math.max(ly + y * d * 0.85, 0.1), pz = lz + N.z * d;
      u.crossVectors(N, V(Math.sin(spin), 0.35, Math.cos(spin))).normalize(); v.crossVectors(u, N);
      for (const [a, c, e] of spray) { at.push(px, py, pz); off.push((u.x * a + v.x * c + N.x * e) * s, (u.y * a + v.y * c + N.y * e) * s, (u.z * a + v.z * c + N.z * e) * s); nrm.push(N.x, N.y, N.z); q2.push(py / H, tone); }
      for (let i = 0; i < 4; i++) { const own = rand(); for (let c = 0; c < 4; c++) deep.push(Math.min(1, (d / lr - 0.62) / 0.40), own + (c === 2 ? 0.25 : c === 0 ? -0.2 : 0)); }
      for (let i = 0; i < 4; i++) { const f = o + i * 4; idx.push(f, f + 1, f + 3, f + 1, f + 2, f + 3); }
    }
    return { position: [at, 3], aOff: [off, 3], aNrm: [nrm, 3], aQ: [q2, 2], aLeaf: [deep, 2], idx };
  };
  // Trunk and limbs: tapering tubes along bent lines.
  const wood = (sides, limbs) => {
    const pos = [], nrm = [], idx = [], up = V(0, 1, 0);
    const tube = (pts, r0, r1, flare = 0) => {
      const o = pos.length / 3, m = pts.length;
      pts.forEach((p, i) => { const t = i / (m - 1), dir = pts[Math.min(m - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), a = V().crossVectors(dir, Math.abs(dir.y) > 0.9 ? V(1, 0, 0) : up).normalize(), b = V().crossVectors(dir, a);
        for (let k = 0; k <= sides; k++) { const w = (k / sides) * Math.PI * 2, r = lerp(r0, r1, t) * (1 + flare * Math.exp(-t * 14) * (1 + 0.35 * Math.sin(w * 3))), n = a.clone().multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w)); pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); nrm.push(n.x, n.y, n.z); } });
      for (let i = 0; i < m - 1; i++) for (let k = 0; k < sides; k++) { const p = o + i * (sides + 1) + k, q = p + sides + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
    };
    const R = shrub ? 0.03 : H * 0.021, bend = (t) => V(Math.sin(t * 2.6 + H) * H * 0.018, t * H * 0.82, Math.sin(t * 3.3 + W) * H * 0.018).sub(V(Math.sin(H) * H * 0.018 * (1 - t), 0.25 * (1 - t), Math.sin(W) * H * 0.018 * (1 - t)));
    if (!shrub) tube(Array.from({ length: limbs ? 11 : 4 }, (_, i, n = limbs ? 10 : 3) => bend(i / n)), R, R * 0.2, limbs ? 0.7 : 0.2);
    lobes.slice(0, limbs).forEach(([x, y, z]) => { const t0 = shrub ? 0 : Math.max(0.16, (y / H - 0.17) / 0.82), a = shrub ? V(0, -0.05, 0) : bend(t0), c = V(x * 0.85, y, z * 0.85), mid = a.clone().lerp(c, 0.5); mid.y -= shrub ? 0 : H * 0.022; tube([a, mid, c], R * (shrub ? 0.9 : 0.42), R * 0.12); });
    return { position: [pos, 3], aNrm: [nrm, 3], idx };
  };
  const pack = ({ idx, ...o }) => { const g = new THREE.InstancedBufferGeometry(); for (const k in o) g.setAttribute(k, new THREE.Float32BufferAttribute(...o[k])); g.setIndex(idx); g.instanceCount = 0; return g; };
  return LEVELS.map((L, i) => [pack(leaf(L)), pack([() => wood(9, count), () => wood(6, shrub ? 3 : 7), () => wood(4, 0)][i]())]);
}

// No tree or bush grows on the paths and clearings where he sets out, the sheepfold, the show ring, the field where discs are thrown or the lawn of the picnic, or on the hollow logs and the ways in.
const besideLog = (h, x, z) => { const { along, across } = within(h, x, z); return Math.abs(along) < 13 && Math.abs(across) < 5.5; };
const clearHere = (x, z) => beyond(x, z) > 1.5 && Math.hypot(x - FOLD.x, z - FOLD.z) > 12 && Math.hypot(x - RING.x, z - RING.z) > RING.r + 3 && !besideLog(FOLD_WAY, x, z) && !besideLog(RING_WAY, x, z) && !besideLog(KITE_WAY, x, z) && Math.hypot(x - CUT.x, z - CUT.z) > CUT.r - 2 && !besideLog(THROW_WAY, x, z) && !besideLog(BRAMBLE_WAY, x, z) && Math.hypot(x - LAWN.x, z - LAWN.z) > LAWN.r + LAWN.band + 2 && !besideLog(PICNIC_WAY, x, z) && !nearest(x, z).some(({ h }) => besideLog(h, x, z));
const CHUNK = 72, SPACE = 8;    // trees are looked up in squares of CHUNK metres, at most one tree every SPACE metres
class Trees {
  constructor(renderer) {
    this.group = new THREE.Group(); this.chunks = new Map(); this.renderer = renderer; this.shadeAt = null;
    const sway = `vec3 spun(vec3 v){ float c=cos(aSpin.x), s=sin(aSpin.x); return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z); }`;
    const leafMat = (L, i) => endless({ side: THREE.DoubleSide, fragmentShader: PLAIN, uniforms: { uBand: { value: new THREE.Vector2(L.near, L.far) } }, vertexShader: `
      attribute vec4 aTree; attribute vec2 aSpin, aQ, aLeaf; attribute vec3 aOff, aNrm; uniform vec2 uCentre, uBand, uSee; varying vec3 vC; ${COMMON}${FIELD_GLSL}${sway}
      void main(){
        vec3 c0=aTree.xyz+spun(position)*aTree.w; float R=distance(aTree.xz,uCentre), late=mix(.80,.94,aQ.y);
        float grow=smoothstep(uBand.y*(late+.06),uBand.y*late,R)*(uBand.x>0.?smoothstep(uBand.x*late,uBand.x*(late+.06),R):1.);
        vec3 to=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition, q=c0-cameraPosition; float along=clamp(dot(q,to)/dot(to,to),0.,1.);
        grow*=smoothstep(.45,1.15,length(q-to*along));                              // nothing hangs between the lens and him
        if(grow<=0.){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
        vec3 N=spun(aNrm), p=c0+spun(aOff)*aTree.w*grow; p.x+=sin(uTime*1.3+c0.x+c0.y)*.035; p.z+=sin(uTime*1.7+c0.z)*.03; p.y+=sin(uTime*2.3+c0.x*3.+c0.z*2.)*.012;
        vec3 V=normalize(cameraPosition-p);
        float tone=sat(aSpin.y*.5+aQ.y*.25+aLeaf.y*.3); vec3 g=mix(vec3(.040,.098,.014), vec3(.150,.225,.028), tone); g=mix(g,g*vec3(1.5,1.12,.75),smoothstep(.75,1.,aSpin.y)*.8);
        float ao=mix(.42,1.,smoothstep(.12,.85,aQ.x))*mix(.55,1.,N.y*.5+.5)*mix(.55,1.05,aLeaf.x);
        float ndl=sat(dot(N,uSunDir)*.8+.2), back=pow(sat(dot(-V,uSunDir)),3.);
        vec3 c=g*(uSunCol*ndl*ao+ambient(N)*ao*1.05)+g*vec3(1.4,1.35,.4)*uSunCol*(back*.35+.07*sat(-dot(N,uSunDir)))*ao;
        vC=haze(c,p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` });
    const woodMat = endless({ side: THREE.DoubleSide, vertexShader: `
      attribute vec4 aTree; attribute vec2 aSpin; attribute vec3 aNrm; uniform vec2 uCentre; varying vec3 vP, vN, vL; ${sway}
      void main(){ vL=position*aTree.w+vec3(aSpin.y*40.,0.,0.); vN=spun(aNrm); vP=aTree.xyz+spun(position)*aTree.w*smoothstep(${(TREE_RANGE * 0.9).toFixed(1)},${(TREE_RANGE * 0.8).toFixed(1)},distance(aTree.xz,uCentre));   // gone by the time its leaves are
      gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `varying vec3 vP, vN, vL; uniform vec2 uSee; ${COMMON}${FIELD_GLSL}
      void main(){ vec3 V=cameraPosition-vP; float d=length(V); if(d<.55) discard;
        { vec3 to=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float k=clamp(dot(-V,to)/dot(to,to),0.,.92), o=length(-V-to*k); if(o<.5&&k>0.&&k<.9&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))>smoothstep(.28,.5,o)+.12) discard; } vec3 N=normalize(vN);
        float a=atan(vN.z,vN.x), ridge=vnoise(vec2(a*7.,vL.y*2.6+vL.x))*.6+vnoise(vec2(a*17.,vL.y*7.))*.4, near=smoothstep(40.,8.,d);
        vec3 c=mix(vec3(.10,.076,.054), mix(vec3(.034,.026,.020),vec3(.185,.150,.112),smoothstep(.22,.74,ridge)), near); c=mix(c,c*vec3(.7,1.05,.45),sat(.55-vL.y*.5)*near*.7);   // mossy at the foot
        N=normalize(N+(ridge-.5)*near*.5*vec3(-vN.z,0.,vN.x));
        gl_FragColor=vec4(haze(c*(uSunCol*sat(dot(N,uSunDir))*mix(.18,.62,smoothstep(3.2,1.2,vL.y))+ambient(N)*.8*mix(.55,1.,sat(vL.y*1.5+.2))),vP),1.); }` });
    const leaves = LEVELS.map(leafMat);
    this.sets = KINDS.map((K) => growTree(K).map(([leafG, woodG], li) => {
      const tree = new THREE.InstancedBufferAttribute(new Float32Array(4 * 900), 4), spin = new THREE.InstancedBufferAttribute(new Float32Array(2 * 900), 2); tree.setUsage(THREE.DynamicDrawUsage); spin.setUsage(THREE.DynamicDrawUsage);
      const parts = [[leafG, leaves[li]], [woodG, woodMat]].map(([g, m]) => { g.setAttribute('aTree', tree); g.setAttribute('aSpin', spin); const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; this.group.add(mesh); return mesh; });
      return { tree, spin, parts, n: 0 };
    }));
    this.#shadeSetup();
  }
  chunk(i, j) {
    const key = `${i},${j}`; let c = this.chunks.get(key); if (c) return c;
    const n = CHUNK / SPACE, trees = [];
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
      const u = i * n + a, v = j * n + b, x = (u + 0.12 + hash(u, v, 1) * 0.76) * SPACE, z = (v + 0.12 + hash(u, v, 2) * 0.76) * SPACE, w = woods(x, z), luck = hash(u, v, 3);
      const edge = w * (1 - w) * 4, tree = luck < w * 0.62 + 0.004, bush = !tree && hash(u, v, 4) < 0.006 + edge * 0.34;
      if ((!tree && !bush) || Math.hypot(x - OPEN.x, z - OPEN.z) < 16 || !clearHere(x, z) || !free(x, z, bush ? 1.4 : 2)) continue;                       // room to stand up at the start
      const kind = tree ? Math.floor(hash(u, v, 5) * 4) : 4 + Math.floor(hash(u, v, 5) * 2), K = KINDS[kind], scale = 0.72 + hash(u, v, 6) * 0.55;
      trees.push({ x, z, y: height(x, z) - 0.03, kind, scale, spin: hash(u, v, 8) * 6.283, hue: hash(u, v, 9), solid: K.shrub ? K.W * scale * 0.62 : K.H * scale * 0.024, H: K.H * scale, W: K.W * scale, low: K.low });
    }
    const cx = (i + 0.5) * CHUNK, cz = (j + 0.5) * CHUNK; c = { x: cx, z: cz, i, j, y: height(cx, cz), trees }; this.chunks.set(key, c); return c;
  }
  around(x, z, r, f) {
    for (let i = Math.floor((x - r) / CHUNK); i <= Math.floor((x + r) / CHUNK); i++) for (let j = Math.floor((z - r) / CHUNK); j <= Math.floor((z + r) / CHUNK); j++) f(this.chunk(i, j));
  }
  update(x, z, frustum) {
    if (this.chunks.size > 500) for (const [k, c] of this.chunks) if (Math.hypot(c.x - x, c.z - z) > TREE_RANGE + CHUNK * 2) this.chunks.delete(k);
    for (const s of this.sets.flat()) s.n = 0;
    const ball = new THREE.Sphere(), put = (t, li) => { const s = this.sets[t.kind][li], n = s.n; if (n >= 900) return; s.n++; const T = s.tree.array, S = s.spin.array; T[n * 4] = t.x - origin.x; T[n * 4 + 1] = t.y; T[n * 4 + 2] = t.z - origin.z; T[n * 4 + 3] = t.scale; S[n * 2] = t.spin; S[n * 2 + 1] = t.hue; };
    this.around(x, z, TREE_RANGE, (c) => {
      if (!c.trees.length) return; ball.center.set(c.x - origin.x, c.y + 4, c.z - origin.z); ball.radius = CHUNK * 0.75 + 10; if (!frustum.intersectsSphere(ball)) return;
      for (const t of c.trees) {
        const d = Math.hypot(t.x - x, t.z - z); if (d > TREE_RANGE) continue;
        ball.center.set(t.x - origin.x, t.y + t.H / 2, t.z - origin.z); ball.radius = t.H * 0.62 + 1; if (!frustum.intersectsSphere(ball)) continue;
        LEVELS.forEach((L, li) => { if (d < L.far * 1.01 && d > L.near * 0.79 && !(KINDS[t.kind].shrub && d > 240)) put(t, li); });
      }
    });
    for (const s of this.sets.flat()) for (const p of s.parts) { p.geometry.instanceCount = s.n; p.visible = s.n > 0; }
    for (const s of this.sets.flat()) if (s.n) for (const a of [s.tree, s.spin]) { a.clearUpdateRanges(); a.addUpdateRange(0, s.n * a.itemSize); a.needsUpdate = true; }
    this.#shade(x, z);
  }
  // Long soft shadows, painted from above into a map that the ground and grass read. A tree's shadow is its crown, laid out away from the sun.
  #cast(t) {
    const flat = Math.hypot(SUN_DIR.x, SUN_DIR.z), sx = -SUN_DIR.x / flat, sz = -SUN_DIR.z / flat, run = flat / SUN_DIR.y, lo = t.H * (t.low || 0.02), mid = (lo + t.H * 0.97) / 2, half = (t.H * 0.97 - lo) / 2;
    return { x: t.x + sx * mid * run, z: t.z + sz * mid * run, sx, sz, long: half * run + t.W * 0.35, wide: t.W * 0.95, stem: lo * run + 1 };
  }
  #shadeSetup() {
    this.shadeRT = new THREE.WebGLRenderTarget(SHADE.res, SHADE.res, { format: THREE.RGFormat, depthBuffer: false }); own.uShade.value = this.shadeRT.texture;
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2), MAX = 2000; g.index = q.index; g.setAttribute('position', q.attributes.position);
    this.sa = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); this.sb = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); g.setAttribute('aA', this.sa); g.setAttribute('aB', this.sb);
    const m = new THREE.Mesh(g, material({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `attribute vec4 aA, aB; varying vec2 vQ, vW; varying float vStem; void main(){ vQ=position.xy; vStem=aB.z; vec2 l=vec2(position.x*aA.w,position.y*aA.z); vW=l+aB.w; gl_Position=vec4(aA.xy+vec2(aB.y*l.x+aB.x*l.y,-aB.x*l.x+aB.y*l.y),0.,1.); }`,
      fragmentShader: `varying vec2 vQ, vW; varying float vStem; ${COMMON} void main(){ float r=length(vQ), n=fbm2(vW*150.);
        float a=vStem>.5&&vStem<1.5?smoothstep(1.,.3,abs(vQ.x))*.8:smoothstep(1.02,.62,r+(n-.5)*.75)*mix(.80,1.,smoothstep(.35,.6,n)); gl_FragColor=vStem>1.5?vec4(0.,smoothstep(1.02,.55,r+(n-.5)*.35)*.93,0.,1.):vec4(a*.93,0.,0.,1.); }` }));
    m.frustumCulled = false; this.shadeScene = new THREE.Scene(); this.shadeScene.add(m); this.shadeG = g; this.shadeMax = MAX;
  }
  // It is painted again when he has gone some way, and whenever the sun has moved a shadow by a few centimetres.
  #shade(x, z) {
    const at = this.shadeAt, ax = SUN_DIR.x / SUN_DIR.y, az = SUN_DIR.z / SUN_DIR.y, still = at && Math.hypot(at.ax - ax, at.az - az) < 0.008; if (at && (still || ++at.age < 4) && Math.abs(at.x - x) < SHADE.step && Math.abs(at.z - z) < SHADE.step && at.ox === origin.x && at.oz === origin.z) return;
    const p = SHADE.size / SHADE.res; x = Math.round(x / p) * p; z = Math.round(z / p) * p; this.shadeAt = { x, z, ox: origin.x, oz: origin.z, ax, az, age: 0 };
    const k = 2 / SHADE.size; let n = 0; const add = (X, Z, long, wide, s, stem, own) => { if (n >= this.shadeMax) return; this.sa.array.set([(X - x) * k, (Z - z) * k, long * k, wide * k], n * 4); this.sb.array.set([s.sx, s.sz, stem, own * 9], n * 4); n++; };
    this.around(x, z, SHADE.size / 2 + 30, (c) => { for (const t of c.trees) { const s = this.#cast(t); add(s.x, s.z, s.long, s.wide, s, 0, t.hue); if (!KINDS[t.kind].shrub) add(t.x + s.sx * s.stem / 2, t.z + s.sz * s.stem / 2, s.stem / 2, 0.42, s, 1, t.hue); } });
    { const flat = Math.hypot(SUN_DIR.x, SUN_DIR.z), sx = -SUN_DIR.x / flat, sz = -SUN_DIR.z / flat, run = Math.min(9, flat / SUN_DIR.y), way = { sx, sz };      // stones lay theirs in a channel of their own, so as not to be darkened by it themselves
      around(x, z, SHADE.size / 2, (s) => { if (s.soft) return; const t = s.kind >= TRUNK, a = s.a, e = Math.abs(sx * s.s + sz * s.c), f = Math.abs(sx * s.c - sz * s.s), long = Math.hypot(a * f, s.b * e), wide = Math.hypot(a * e, s.b * f), high = Math.max(0, (t ? s.mid + s.a * 0.7 : s.top) - (s.ground ??= height(s.x, s.z))) * run; add(s.x + sx * high / 2, s.z + sz * high / 2, long * 1.02 + high / 2, wide * 1.04, way, 2, s.seed); }); }
    this.sa.needsUpdate = this.sb.needsUpdate = true; this.shadeG.instanceCount = n;
    const r = this.renderer; r.setRenderTarget(this.shadeRT); r.clear(); r.render(this.shadeScene, new THREE.Camera()); r.setRenderTarget(null);
    own.uShadeAt.value.set(x - origin.x, z - origin.z, 1 / SHADE.size);
  }
  // How much sun reaches him at a spot: 1 in the open, little under a tree.
  sunAt(x, z) {
    let sun = 1; this.around(x, z, clamp(12 * Math.hypot(SUN_DIR.x, SUN_DIR.z) / SUN_DIR.y + 10, 45, 110), (c) => { for (const t of c.trees) { const s = this.#cast(t), dx = x - s.x, dz = z - s.z, l = (dx * s.sx + dz * s.sz) / s.long, w = (dx * s.sz - dz * s.sx) / s.wide; sun = Math.min(sun, 0.12 + 0.88 * smoothstep(Math.hypot(l, w), 0.72, 1.02)); } });
    return sun;
  }
  // Pushes a round thing out of trunks and bushes. Returns the shove, or null.
  block(x, z, r) {
    let out = null; this.around(x, z, 3, (c) => { for (const t of c.trees) { const dx = x - t.x, dz = z - t.z, d = Math.hypot(dx, dz), gap = t.solid + r - d; if (gap > 0 && (!out || gap > out.gap)) out = { gap, x: dx / (d || 1), z: dz / (d || 1) }; } });
    return out;
  }
}

export function createWorld(renderer) {
  paintHue(renderer); paintVale(waves);
  const group = new THREE.Group(), layers = [...grass(), daisies()], trees = new Trees(renderer), land = new Ground(), frustum = new THREE.Frustum(), m4 = new THREE.Matrix4();
  group.add(land.mesh, ...layers.map((l) => l.group), trees.group, pollen({ ENDLESS: 1 }), fireflies());
  return {
    group, trees, height, origin,
    // Lays everything out around x, z (where he is) for this camera. The camera must already be placed.
    update(x, z, camera, back = 0) {
      own.uSee.value.x = back;
      own.uCentre.value.set(x - origin.x, z - origin.z); for (const l of layers) l.update(x, z);
      frustum.setFromProjectionMatrix(m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); trees.update(x, z, frustum); land.update(x, z, frustum);
    },
    centreOn, thin: (share) => { for (const l of layers) l.thin(share); },
  };
}
