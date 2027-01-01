// Show-day things that the games share (sheep.js, hurdles.js and kite.js): painted posts, cords of pennants, flags that stream in the wind,
// petals thrown up when something goes well, the gold arrow that shows him the way, and the map of shadows they cast.
import * as THREE from 'three';
import { SUN_DIR, COMMON, material } from './shared.js';
import { FIELD_GLSL, PLAIN } from './field.js';
import { endless, own } from './world.js';
import { origin, hash } from './terrain.js';

const { lerp, clamp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, sqrt, abs, max, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), f = (x) => x.toFixed(4);
export const WOOD = [0.24, 0.165, 0.10], PAINT = [0.72, 0.68, 0.60];
export const BUNTING = [[0.62, 0.060, 0.045], [0.80, 0.72, 0.55], [0.74, 0.40, 0.045], [0.10, 0.25, 0.40]];

// Gathers posts, cords and flags into one mesh. aSway: how far a point is blown about, and when. aWho: a number of your own for each part, set with `who`.
export function sew() {
  const pos = [], nor = [], col = [], sway = [], who = [], idx = []; let tint = 0;
  const put = (p, n, c, s = 0, k = 0) => { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); col.push(...c); sway.push(s, k); who.push(out.who); return pos.length / 3 - 1; };
  const pole = (x, z, y0, y1, r0, r1, c) => { const m = 10, n = 5, o = pos.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = (j / m) * PI * 2, u = i / n, r = lerp(r0, r1, u), q = V(cos(a), 0, sin(a)); put(V(x + q.x * r, lerp(y0, y1, u), z + q.z * r), q, c.map((k) => k * (0.8 + 0.35 * hash(j, i, 3)))); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = o + i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  // A sagging cord with pennants along it.
  const cord = (a, b, sag, every, size = 1) => {
    const l = a.distanceTo(b), n = max(4, Math.round(l / 0.4)), at = (u) => a.clone().lerp(b, u).add(V(0, -sag * 4 * u * (1 - u), 0)), side = V().subVectors(b, a).setY(0).normalize(), N = V(-side.z, 0.05, side.x).normalize();
    for (let i = 0; i < n; i++) { const p = at(i / n), q = at((i + 1) / n), up = V(0, 0.007, 0), s = (u) => 0.35 * sin(PI * u); const o = put(p, N, PAINT, s(i / n), i * 0.3); put(p.clone().add(up), N, PAINT, s(i / n), i * 0.3); put(q, N, PAINT, s((i + 1) / n), i * 0.3 + 0.3); put(q.clone().add(up), N, PAINT, s((i + 1) / n), i * 0.3 + 0.3); idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    const m = Math.floor((l - 0.2) / every); for (let i = 0; i < m; i++) { const u = (i + 0.5) / m, w = 0.115 * size / l, p = at(u - w), q = at(u + w), r = at(u).add(V(0, -0.30 * size, 0)), c = BUNTING[tint++ % BUNTING.length], k = tint * 1.7, s = 0.35 * sin(PI * u); const o = put(p, N, c, s, u * m * 0.3); put(q, N, c, s, u * m * 0.3); put(r, N, c.map((x) => x * 0.94), s + 1, k); idx.push(o, o + 1, o + 2); }
  };
  // A flag streaming from the top of a pole at x, y, z.
  const flag = (x, y, z, long, high, [edge, middle]) => {
    const W = long > 1 ? 14 : 6, H = long > 1 ? 8 : 4, o = pos.length / 3; for (let i = 0; i <= W; i++) for (let j = 0; j <= H; j++) { const u = i / W, v = j / H, c = abs(v - 0.5) < 0.17 ? middle : edge; put(V(x + 0.03 + u * long * 0.80, y - 0.06 - v * high * (1 - 0.35 * u) - 0.107 * long * u, z + u * long * 0.60), V(-0.6, 0, 0.8), c, -u * long / 1.5, u * 5); }
    for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const a = o + i * (H + 1) + j, b = a + H + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  };
  // A plank: its middle, half its size, and which way it is turned.
  const plank = (c, [X, Y, Z], turn, tone) => {
    const q = (x, y, z) => V(cos(turn) * x + sin(turn) * z, y, -sin(turn) * x + cos(turn) * z);
    for (const [n, u, v] of [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]]]) { const o = pos.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 1, 2].map((d) => n[d] + u[d] * i + v[d] * j); put(q(p[0] * X, p[1] * Y, p[2] * Z).add(c), q(...n), tone); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  };
  const mesh = (centre, radius) => { const g = new THREE.BufferGeometry(); for (const [k, d, n] of [['position', pos, 3], ['normal', nor, 3], ['aCol', col, 3], ['aSway', sway, 2], ['aWho', who, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(d, n)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(centre, radius); return g; };
  const out = { who: -1, pole, cord, flag, plank, mesh }; return out;
}
export const BLOW = /* glsl */ `attribute vec3 aCol; attribute vec2 aSway; uniform vec3 uAt;
vec3 blown(vec3 p){ vec3 w=windAt(p.xz+uAt.xz); if(aSway.x>=0.) return p+vec3(w.x,.12*length(w.xz)*step(1.,aSway.x),w.z)*aSway.x*.10+vec3(1.,0.,.6)*max(aSway.x-.4,0.)*.05*sin(uTime*5.+aSway.y);
  float u=-aSway.x; return p+vec3(-.6,.12,.8)*u*.17*sin(aSway.y*1.5-uTime*6.5)+vec3(0.,.10,0.)*u*sin(uTime*1.7); }`;

// ---- petals ------------------------------------------------------
const PETALS = 720;
export function petals() {
  const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1, 2, 1); { const P = q.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, 0.35 * P.getX(i) ** 2 * 4 * 0.5); } g.index = q.index; g.setAttribute('position', q.attributes.position);
  const a = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 4).fill(-99), 4), c = new THREE.InstancedBufferAttribute(new Float32Array(PETALS * 3), 3); g.setAttribute('aFrom', a); g.setAttribute('aGo', b); g.setAttribute('aCol', c); g.instanceCount = PETALS;
  const m = new THREE.Mesh(g, endless({ side: THREE.DoubleSide, fragmentShader: PLAIN, uniforms: { uOrigin: { value: new THREE.Vector2() } }, vertexShader: `attribute vec4 aFrom, aGo; attribute vec3 aCol; uniform vec2 uOrigin; varying vec3 vC; ${COMMON}${FIELD_GLSL}
    void main(){ float t=uTime-aGo.w, end=2.6+aFrom.w*1.6; if(t<0.||t>end){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; }
      float k=1.7, e=(1.-exp(-k*t))/k; vec3 p=aFrom.xyz-vec3(uOrigin.x,0.,uOrigin.y)+aGo.xyz*e+vec3(.35,0.,.26)*t; p.y-=1.15*(t-e)*1.05; float s=aFrom.w*40.; p.xz+=vec2(sin(t*3.+s),cos(t*2.6+s*1.3))*.12*min(t,1.);
      float a=t*(3.+aFrom.w*5.)+s, b=t*2.3+s*2.; vec3 u=vec3(cos(a),sin(a)*.6,sin(b)*.5), v=normalize(cross(u,vec3(sin(b),.4,cos(a)))); u=normalize(u); float w=.055*(.7+.6*aFrom.w)*smoothstep(end,end-.5,t); float away=distance(p,cameraPosition); w=max(w,uPixel*away*1.6*step(.001,w))*smoothstep(.5,1.6,away); // gone before one can fill the lens
      vec3 q=p+(u*position.x+v*position.y+cross(u,v)*position.z)*w, N=cross(u,v), V=normalize(cameraPosition-q); float g=height(q.xz); q.y=max(q.y,g+.10);
      vC=haze(aCol*(uSunCol*(.30+.5*abs(dot(N,uSunDir))+.35*pow(sat(dot(-V,uSunDir)),2.))+ambient(N)),q); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 7; let next = 0;
  // Throws n of them up from x, y, z (world metres) at time t, over a patch `wide` metres across.
  m.throwUp = (x, y, z, t, n, wide = 0.5, strong = 1) => {
    for (let i = 0; i < n; i++) { const k = next++ % PETALS, d = Math.random() * PI * 2, r = sqrt(Math.random()) * wide, o = sqrt(Math.random()) * 1.7 * strong; a.setXYZW(k, x + sin(d) * r, y, z + cos(d) * r, Math.random()); b.setXYZW(k, sin(d) * o, (2.6 + Math.random() * 3.2) * strong, cos(d) * o, t + Math.random() * 0.12); c.setXYZ(k, ...(Math.random() < 0.55 ? [0.86, 0.83, 0.78] : BUNTING[Math.floor(Math.random() * 4)])); }
    a.needsUpdate = b.needsUpdate = c.needsUpdate = true;
  };
  m.clear = () => { b.array.fill(-99); b.needsUpdate = true; };
  return m;
}

// ---- the way ---------------------------------------------------------------------------
// An arrow in gold light on the grass (`guided` in field.js), ahead of him and bending towards where he should go.
// It reaches well past him, because the lens is low behind him and he hides the first few metres.
export function createArrow() {
  let bend = 0, bright = 0;
  return {
    point(him, to, dt, on = 1) {
      const ease = (rate) => 1 - Math.exp(-rate * dt); let turn = Math.atan2(to.x - him.x, to.z - him.z) - him.heading; turn -= PI * 2 * Math.round(turn / (PI * 2));
      if (abs(turn) > 2.5 && turn * bend < 0) turn = -turn; bend += (clamp(turn, -2.3, 2.3) - bend) * ease(9); bright += (on - bright) * ease(6); const fast = smoothstep(abs(him.v), 1, 7);
      own.uLead.value.set(him.x - origin.x, him.z - origin.z, sin(him.heading), cos(him.heading)); own.uBend.value.set(bend, lerp(4.3, 5.0, fast), lerp(1.0, 1.5, fast), bright < 0.01 ? 0 : bright);
    },
    off() { own.uBend.value.w = bend = bright = 0; },
  };
}

// ---- shadows ---------------------------------------------------------------------------
// Things are laid flat along the sun, as seen from above, into one map that ground and grass read (`openTo` in field.js). Red is sun lost, green is sky lost.
const CAST = { size: 64, res: 1024 }; let target = null;
const away = [-SUN_DIR.x / SUN_DIR.y, -SUN_DIR.z / SUN_DIR.y];
export const LAY = `uniform vec3 uSpot; vec4 lay(vec3 p, float ground){ return vec4((p.xz+vec2(${f(away[0])},${f(away[1])})*max(0.,p.y-ground)-uSpot.xy)*uSpot.z,0.,1.); }`;
const spot = { value: new THREE.Vector3(0, 0, 2 / CAST.size) };
// A material that leaves the darker of what it draws and what is there.
export const dark = (o) => material({ side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, ...o, uniforms: { ...o.uniforms, uSpot: spot } });
export function createCast(renderer) {
  target ??= new THREE.WebGLRenderTarget(CAST.res, CAST.res, { format: THREE.RGFormat, depthBuffer: false }); own.uCast.value = target.texture; const below = new THREE.Scene(), eye = new THREE.Camera();
  return { below,
    // To be called before anything is posed, so that everything lands on whole texels round x, z.
    centre(x, z) { const p = CAST.size / CAST.res; spot.value.x = Math.round((x - origin.x) / p) * p; spot.value.y = Math.round((z - origin.z) / p) * p; own.uCastAt.value.set(spot.value.x, spot.value.y, 1 / CAST.size); },
    draw() { renderer.setRenderTarget(target); renderer.clear(); renderer.render(below, eye); renderer.setRenderTarget(null); },
    off() { own.uCastAt.value.z = 0; } };
}
