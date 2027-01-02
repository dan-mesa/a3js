// Grass pressed down by paws, by his body and by his toy, drawn from above into a small map that the grass shader reads.
// It is worked out from the performance for any moment t, so the grass scrubs back and forth along with him.
import * as THREE from 'three';
import { U } from './shared.js';
import { pawAt } from './actor.js';

const SIZE = 14, RES = 512, MAX = 400;
const { clamp } = THREE.MathUtils;

// The map itself: call begin(), add() some presses, then draw(). `origin` is taken off every place, for the endless world.
export class Press {
  constructor(renderer, center = [0, 0]) {
    this.renderer = renderer; this.center = center; this.n = 0;
    this.target = new THREE.WebGLRenderTarget(RES, RES, { type: THREE.HalfFloatType, depthBuffer: false });
    const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2); g.index = quad.index; g.setAttribute('position', quad.attributes.position);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
    g.setAttribute('aA', this.a); g.setAttribute('aB', this.b); this.geometry = g;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: `attribute vec4 aA, aB; varying vec2 vQ; varying vec4 vB; varying float vH;
        void main(){ vQ=position.xy; vB=aB; vH=aB.w; float c=cos(aB.w), s=sin(aB.w); vec2 q=position.xy*aA.zw; // x across him, y along him
          vec2 p=aA.xy+vec2(c*q.x+s*q.y,-s*q.x+c*q.y); gl_Position=vec4(p,0.,1.); }`,
      fragmentShader: `varying vec2 vQ; varying vec4 vB; varying float vH;
        void main(){ float r=length(vQ); if(r>1.) discard; float w=smoothstep(1.,.35,r), c=cos(vH), s=sin(vH);
          vec2 out1=vec2(c*vQ.x+s*vQ.y,-s*vQ.x+c*vQ.y)*smoothstep(1.,.7,r)*abs(vB.z)*.7;   // edges lean outward
          gl_FragColor=vec4(vB.xy*w+out1, vB.z*w, 1.); }` }));
    this.mesh.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.cam = new THREE.Camera();
  }
  // Middle of the map, held to whole texels so prints do not shimmer as it moves.
  begin(x = this.center[0], z = this.center[1]) { const p = SIZE / RES; this.n = 0; this.center = [Math.round(x / p) * p, Math.round(z / p) * p]; }
  // A press at x, z: half-width, half-length, turn, how flat, and which way the tips are pushed.
  add(x, z, rx, rz, h, flat, px = 0, pz = 0) {
    if (this.n >= MAX) return; const k = 2 / SIZE, o = this.n++ * 4;
    this.a.array.set([(x - this.center[0]) * k, (z - this.center[1]) * k, rx * k, rz * k], o); this.b.array.set([px, pz, flat, h], o);
  }
  draw(origin = { x: 0, z: 0 }) {
    this.a.needsUpdate = this.b.needsUpdate = true; this.geometry.instanceCount = this.n;
    const r = this.renderer; r.setRenderTarget(this.target); r.clear(); r.render(this.scene, this.cam); r.setRenderTarget(null);
    U.uTread.value = this.target.texture; U.uTreadAt.value.set(this.center[0] - origin.x, this.center[1] - origin.z, SIZE);
  }
  off() { U.uTreadAt.value.z = 0; }
}
// Grass springs partway up at once, shivers, then takes its time over the rest. `age` is seconds since it was let go.
export const spring = (age) => 0.62 * Math.exp(-age / 7) + 0.38 * Math.exp(-age * 3.2) * Math.cos(age * 13);

// The same, worked out from a recorded performance.
export class Tread extends Press {
  constructor(renderer, perf, center) {
    super(renderer, center); this.perf = perf;
    this.beds = this.#beds(); this.paw = { pos: new THREE.Vector3() }; this.was = { pos: new THREE.Vector3() };
  }
  // Places where he lay or sat long enough to flatten the grass.
  #beds() {
    const beds = [], pose = {}, P = this.perf;
    for (let t = 0; t <= P.seconds; t += 0.1) for (const [i, at] of P.low(t).entries()) {
      if (at.press < 0.03) continue;
      let b = beds.find((q) => q.i === i && Math.hypot(q.x - at.x, q.z - at.z) < 0.12);
      if (!b) beds.push(b = { i, x: at.x, z: at.z, h: at.h, log: [] });
      b.log.push([t, at.press]);
    }
    return beds;
  }
  // `patches`: [x, z, half-width, half-length, turn, how flat], thinner grass a shot asks for.
  update(t, toy, patches = []) {
    const size = this.perf.size; this.n = 0; for (const p of patches) this.add(...p);
    for (const b of this.beds) {
      let s = 0; for (const [u, press] of b.log) if (u <= t) s = Math.max(s, press * Math.exp(-Math.max(0, t - u - 0.1) / 9));
      if (s > 0.02) this.add(b.x, b.z, size * (b.i ? 0.25 : 0.24), size * (b.i ? 0.34 : 0.36), b.h, s * 0.8);
    }
    this.perf.steps.forEach((list, li) => {
      for (let i = 0; i < list.length; i++) {
        const s = list[i], next = list[i + 1]; if (t < s.t1 - 0.04) break;
        const left = next ? next.t0 : 1e9, k = clamp((t - s.t1 + 0.04) / 0.06, 0, 1) * (t < left ? 1 : spring(t - left));
        if (Math.abs(k) > 0.02) this.add(s.pos.x + Math.sin(s.yaw) * 0.012, s.pos.z + Math.cos(s.yaw) * 0.012, 0.055 * size, 0.072 * size, s.yaw, 0.85 * k);
      }
      // A leg swinging through pushes the tips ahead of it.
      pawAt(list, t, this.paw, true); pawAt(list, t - 1 / 60, this.was, true);
      const vx = (this.paw.pos.x - this.was.pos.x) * 60, vz = (this.paw.pos.z - this.was.pos.z) * 60, v = Math.hypot(vx, vz);
      if (v > 0.1) { const k = Math.min(1, v / 2.5) * 0.9 / v; this.add(this.paw.pos.x + vx * 0.012, this.paw.pos.z + vz * 0.012, 0.075, 0.10, Math.atan2(vx, vz), 0.18 * Math.min(1, v), vx * k, vz * k); }
    });
    for (const p of this.perf.tail(t)) if (p.y < 0.13) { const k = 0.5 * clamp((0.13 - p.y) / 0.06, 0, 1), v = clamp(Math.hypot(p.vx, p.vz), 0.01, 9); this.add(p.x, p.z, 0.09, 0.09, 0, k, p.vx / v * k * Math.min(1, v), p.vz / v * k * Math.min(1, v)); }
    if (toy && toy.pos.y < 0.12) this.add(toy.pos.x, toy.pos.z, 0.125, 0.125, 0, 0.74 * clamp((0.12 - toy.pos.y) / 0.08, 0, 1));
    this.draw();
  }
}
