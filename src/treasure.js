// How buried things look (bury.js): the patch of bare earth each lies under, the hole he makes of it, the earth that flies out behind him, the scent that leads him there, and what he brings up in his teeth.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COMMON } from './shared.js';
import { FIELD_GLSL, PLAIN } from './field.js';
import { endless } from './world.js';
import { height, origin, hash } from './terrain.js';
import { petals } from './bunting.js';
import { wisps } from './wool.js';
import { pose } from './stage.js';
import { BONE } from './skeleton.js';
import { SIZE } from './anatomy.js';
import { MOUTH } from './actor.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, hypot, abs, max, exp, floor, PI } = Math, TAU = PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---- what he finds -------------------------------------------------------------------
// Each is held across his mouth, which is at 0, and points along x. Metres. aCol is its colour and how much it shines.
const part = (g, [r, b, c], shine = 0) => { const n = g.attributes.position.count, col = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const k = 0.88 + 0.24 * hash(i, 5, 9) * (shine ? 0.3 : 1); col.set([r * k, b * k, c * k, shine], i * 4); } const o = g.index ? g.toNonIndexed() : g; o.setAttribute('aCol', new THREE.BufferAttribute(g.index ? Float32Array.from({ length: o.attributes.position.count * 4 }, (_, i) => col[g.index.array[i >> 2] * 4 + (i & 3)]) : col, 4)); o.deleteAttribute('uv'); return o; };
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 20, 14).scale(sx, sy, sz).translate(x, y, z), tube = (pts, r, n = 28, m = 10, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed), n, r, m, closed), box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const IVORY = [0.66, 0.57, 0.41], GOLD = [0.86, 0.50, 0.07], IRON = [0.20, 0.125, 0.085], LEATHER = [0.155, 0.072, 0.032];
const MAKE = {
  bone: () => [part(new THREE.CylinderGeometry(0.0115, 0.0115, 0.15, 14, 6).rotateZ(PI / 2), IVORY), ...[1, -1].flatMap((s) => [1, -1].map((t) => part(ball(0.0195, s * 0.083, t * 0.014, 0, 1, 0.95, 0.9), IVORY)))],
  ball: () => [part(ball(0.036, 0, -0.006, 0.014), [0.50, 0.60, 0.05]), part(tube(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU, y = 0.5 * sin(2 * a), q = V(cos(a) + 0.28 * cos(3 * a), y * 1.25, sin(a) - 0.28 * sin(3 * a)).normalize().multiplyScalar(0.0355); return [q.x, q.y - 0.006, q.z + 0.014]; }), 0.0018, 90, 6, true), [0.85, 0.82, 0.72])],
  shoe: () => [part(tube(Array.from({ length: 15 }, (_, i) => { const a = lerp(-0.72, PI + 0.72, i / 14); return [cos(a) * 0.060, 0, sin(a) * 0.066 - 0.004]; }), 0.0095, 40, 10).scale(1, 0.62, 1), IRON, 0.5), ...[-1, 1].flatMap((s) => [0.2, 0.75, 1.3].map((a) => part(ball(0.0035, s * cos(a) * 0.060, 0.0055, sin(a) * 0.066 - 0.004), [0.05, 0.035, 0.03])))],
  boot: () => [part(new THREE.CylinderGeometry(0.036, 0.030, 0.10, 20, 4, false).rotateZ(PI / 2).translate(0.005, 0, 0.004), LEATHER, 0.25), part(ball(0.033, -0.050, -0.006, 0.006, 1, 1.05, 0.95), LEATHER, 0.25), part(ball(0.030, -0.052, -0.055, 0.006, 0.95, 1.75, 1), LEATHER, 0.35), part(box(0.014, 0.135, 0.058, -0.086, -0.040, 0.006), [0.045, 0.030, 0.022]), part(new THREE.TorusGeometry(0.0365, 0.005, 8, 24).rotateY(PI / 2).translate(0.055, 0, 0.004), [0.24, 0.13, 0.06]), ...[0, 1, 2, 3].map((i) => part(box(0.005, 0.005, 0.034, -0.022 - i * 0.008, -0.034 - i * 0.013, 0.006), [0.60, 0.50, 0.34]))],
  key: () => [part(new THREE.CylinderGeometry(0.0062, 0.0062, 0.13, 12).rotateZ(PI / 2), GOLD, 1), part(new THREE.TorusGeometry(0.024, 0.0062, 10, 28).translate(0.088, 0, 0), GOLD, 1), part(ball(0.0095, -0.062, 0, 0), GOLD, 1), part(box(0.011, 0.032, 0.007, -0.052, -0.018, 0), GOLD, 1), part(box(0.011, 0.024, 0.007, -0.032, -0.014, 0), GOLD, 1)],
  crown: () => { const R = 0.054, up = (a, y, r = R) => [cos(a) * r, y, sin(a) * r + 0.030], out = [part(new THREE.CylinderGeometry(R, R, 0.022, 40, 1, true).translate(0, 0, 0.030), GOLD, 1), part(new THREE.CylinderGeometry(R - 0.004, R - 0.004, 0.022, 40, 1, true).translate(0, 0, 0.030), GOLD.map((c) => c * 0.6), 1)];
    for (const y of [-0.011, 0.011]) out.push(part(new THREE.TorusGeometry(R, 0.0035, 8, 40).rotateX(PI / 2).translate(0, y, 0.030), GOLD, 1)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.26, c = new THREE.ConeGeometry(0.017, 0.044, 12).scale(1, 1, 0.35).rotateY(PI / 2 - a); out.push(part(c.translate(...up(a, 0.032, R - 0.002)), GOLD, 1), part(ball(0.0062, ...up(a, 0.056)), [0.72, 0.70, 0.64], 1), part(ball(0.0062, ...up(a + PI / 6, 0)), i % 2 ? [0.55, 0.015, 0.03] : [0.03, 0.09, 0.50], 1)); } return out; },
};
const shape = (kind) => { const g = mergeGeometries(MAKE[kind]()); g.boundingSphere = new THREE.Sphere(V(), 0.3); return g; };

// ---- the hole --------------------------------------------------------------------------------
// A ring of thrown-up earth about a dark middle, more of it on the side behind him. aIn: 1 at the bottom of the hole, 0 outside it.
function buildHole() {
  const pos = [], deep = [], idx = [], M = 14, N = 36, lump = (x, z, k) => { const i = floor(x), j = floor(z), u = x - i, v = z - j; return lerp(lerp(hash(i, j, k), hash(i + 1, j, k), u), lerp(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v) - 0.5; };
  for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) { const a = j / N * TAU, u = i / M, r = u * (0.36 + 0.05 * sin(a * 3 + 1) + 0.03 * sin(a * 7)), x = sin(a) * r, z = cos(a) * r, into = smoothstep(0.17 - r, 0, 0.06); pos.push(x, ((0.068 + 0.03 * sin(a * 2 + 2)) * exp(-(((r - 0.215) / 0.08) ** 2)) + (0.055 * lump(x * 16 + 50, z * 16 + 50, 4) + 0.03 * lump(x * 40 + 90, z * 40 + 90, 6)) * smoothstep(1 - u, 0, 0.3)) - 0.03 * smoothstep(u, 0.9, 1) + 0.012, z); deep.push(into); }
  for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aIn', new THREE.Float32BufferAttribute(deep, 1)); g.setIndex(idx); g.computeVertexNormals(); g.boundingSphere = new THREE.Sphere(V(), 0.8); return g;
}

// ---- flying earth -------------------------------------------------------------------------------
const CLODS = 260;
function clods() {
  const g = new THREE.InstancedBufferGeometry(), base = new THREE.IcosahedronGeometry(1, 0); g.setAttribute('position', base.attributes.position); g.setAttribute('normal', base.attributes.normal); const from = new THREE.InstancedBufferAttribute(new Float32Array(CLODS * 4), 4), go = new THREE.InstancedBufferAttribute(new Float32Array(CLODS * 4).fill(-99), 4); g.setAttribute('aFrom', from); g.setAttribute('aGo', go); g.instanceCount = CLODS;
  const m = new THREE.Mesh(g, endless({ uniforms: { uOrigin: { value: new THREE.Vector2() } }, fragmentShader: PLAIN, vertexShader: `attribute vec4 aFrom, aGo; uniform vec2 uOrigin; varying vec3 vC; ${COMMON}${FIELD_GLSL}
    void main(){ float t=uTime-aGo.w; if(t<0.||t>1.6){ gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); return; } vec3 c=aFrom.xyz-vec3(uOrigin.x,0.,uOrigin.y)+aGo.xyz*t; c.y-=4.9*t*t; float floor_=height(c.xz)+.01, s=(.010+.028*aFrom.w*aFrom.w)*smoothstep(1.6,1.2,t); c.y=max(c.y,floor_);
      float a=t*(6.+aFrom.w*9.)+aFrom.w*40.; vec3 n=normal; n.xy=vec2(cos(a)*n.x-sin(a)*n.y,sin(a)*n.x+cos(a)*n.y); vec3 p=position; p.xy=vec2(cos(a)*p.x-sin(a)*p.y,sin(a)*p.x+cos(a)*p.y); p=c+p*s*vec3(1.,.7,1.2);
      vC=haze(mix(vec3(.075,.047,.026),vec3(.21,.145,.085),fract(aFrom.w*7.3))*(uSunCol*sat(dot(n,uSunDir))+ambient(n)),p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }` })); m.frustumCulled = false; m.renderOrder = 7; let next = 0;
  // A pawful, thrown back between his legs.
  m.fling = (x, y, z, heading, t, n) => { for (let i = 0; i < n; i++) { const k = next++ % CLODS, a = heading + PI + (Math.random() - 0.5) * 1.0, v = 1.1 + Math.random() * 1.7; from.setXYZW(k, x + (Math.random() - 0.5) * 0.16, y + 0.05, z + (Math.random() - 0.5) * 0.16, Math.random()); go.setXYZW(k, sin(a) * v, 1.5 + Math.random() * 1.6, cos(a) * v, t + Math.random() * 0.06); } from.needsUpdate = go.needsUpdate = true; };
  m.clear = () => { go.array.fill(-99); go.needsUpdate = true; }; return m;
}

// ---- everything together ---------------------------------------------------------------------------
const PATCHES = 5;
export function createTreasure() {
  const group = new THREE.Group(), hole = buildHole(), scent = wisps(), earth = clods(), confetti = petals(), made = {}; group.add(scent, earth, confetti); scent.visible = earth.visible = confetti.visible = false; let glow = 0, then = 0, flung = 0, thrown = 0, smelt = null;
  const patches = Array.from({ length: PATCHES }, () => { const u = { uAt: { value: V() }, uOpen: { value: 0 } }, m = new THREE.Mesh(hole, endless({ uniforms: u, side: THREE.DoubleSide, vertexShader: `attribute float aIn; uniform vec3 uAt; uniform float uOpen; varying vec3 vP, vN, vL; varying float vIn; ${COMMON}${FIELD_GLSL}
      void main(){ vIn=aIn*uOpen; vL=position; vP=uAt+vec3(position.x,position.y*mix(.42,1.,uOpen),position.z)*mix(.74,1.,uOpen); vP.y+=height(vP.xz)+.012*(1.-uOpen)*(1.-length(position.xz)/.36); vN=normal*vec3(mix(.42,1.,uOpen),1.,mix(.42,1.,uOpen)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec3 vP, vN, vL; varying float vIn; ${COMMON}${FIELD_GLSL} void main(){ float a=vnoise(vL.xz*30.+3.), b=vnoise(vL.xz*95.+vL.y*60.), r=length(vL.xz); vec3 N=normalize(normalize(vN)+(vec3(a,b,vnoise(vL.zx*60.))-.5)*.8); if(N.y<0.) N=-N; vec2 o=openTo(vP.xz);
      vec3 c=mix(vec3(.060,.037,.020),vec3(.20,.132,.074),a*.5+b*.5)*(1.-.96*smoothstep(.05,.8,vIn)); c*=uSunCol*sat(dot(N,uSunDir))*treeShade(vP.xz)*o.x*sunThrough(vP,34.,.01,.004)+ambient(N)*o.y*dogShade(vP.xz); gl_FragColor=vec4(haze(c,vP),1.); }` })); m.renderOrder = 1; group.add(m); return { u, m }; });
  const u = { uAt: { value: V() }, uRot: { value: new THREE.Matrix3() }, uBig: { value: 1 } }, item = new THREE.Mesh(made.bone = shape('bone'), endless({ uniforms: u, side: THREE.DoubleSide, vertexShader: `attribute vec4 aCol; uniform mat3 uRot; uniform vec3 uAt; uniform float uBig; varying vec4 vC; varying vec3 vP, vN, vL; void main(){ vC=aCol; vL=position; vN=uRot*normal; vP=uAt+uRot*position*uBig; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec4 vC; varying vec3 vP, vN, vL; ${COMMON}${FIELD_GLSL} void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; float dirt=smoothstep(.45,.75,vnoise(vL.xy*60.+vL.z*50.)*.6+vnoise(vL.zx*150.)*.4), sun=treeShade(vP.xz)*sunThrough(vP,30.,.01,.004); vec3 alb=mix(vC.rgb,vec3(.10,.065,.038),dirt*.45), H=normalize(V+uSunDir);
      vec3 c=alb*(uSunCol*sat(dot(N,uSunDir)*.85+.15)*sun+ambient(N)); c+=vC.a*(1.-dirt*.6)*(mix(vec3(1.),vC.rgb*1.5,.6)*uSunCol*sun*pow(sat(dot(N,H)),60.)*1.1+ambient(reflect(-V,N))*vC.rgb*.7); gl_FragColor=vec4(haze(c,vP),1.); }` })); item.frustumCulled = false; item.renderOrder = 1; item.visible = false; group.add(item);
  const at = V(), low = V(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4();
  // x, z is where he is.
  group.show = (bury, x, z) => {
    const dt = clamp(bury.time - then, 0, 0.1); then = bury.time; const near = bury.spots.filter((s) => s.near < 26).sort((a, b) => a.near - b.near);
    patches.forEach(({ u: p, m }, i) => { const s = near[i]; m.visible = !!s; if (!s) return; p.uAt.value.set(s.x - origin.x, 0, s.z - origin.z); p.uOpen.value = s.open; m.position.set(p.uAt.value.x, s.y, p.uAt.value.z); });
    // The scent of the one he has caught. When he loses it, it fades where it was.
    if (bury.on && bury.on !== smelt) { if (glow < 0.05 || !smelt) { smelt = bury.on; glow = 0; } } const on = bury.on && bury.on === smelt; glow += ((on ? 1 : 0) - glow) * (1 - exp(-dt * (on ? 2 : 4))); scent.visible = glow > 0.01 && !!smelt;
    if (scent.visible) { const s = scent.u; s.uFrom.value.set(smelt.x - origin.x, smelt.z - origin.z, smelt.luck); s.uHim.value.set(x - origin.x, z - origin.z, bury.reach); s.uBand.value.set(bury.time, bury.drift(x, z, smelt).down, 0); s.uGlow.value = glow * 0.85; }
    const t = bury.since, kind = bury.thing; item.visible = !!kind && t > 2.25;
    if (item.visible) { item.geometry = made[kind] ??= shape(kind); const head = pose.rot[BONE.head], k = smoothstep(t, 2.45, 2.75), a = bury.at; pose.point(BONE.head, at.set(0, 0.004, 0.006).add(MOUTH), at); low.set(a.x - origin.x, a.y + lerp(-0.02, 0.06, smoothstep(t, 2.25, 2.5)), a.z - origin.z); u.uAt.value.copy(low).lerp(at, k); u.uRot.value.setFromMatrix4(m4.makeRotationFromQuaternion(q.copy(head))); u.uBig.value = 1.12 * SIZE * (1 - smoothstep(t, 8.2, 8.5)); }
    earth.visible = bury.time < flung; earth.material.uniforms.uOrigin.value.set(origin.x, origin.z); confetti.visible = bury.time < thrown; confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
  };
  group.cheer = (e, t) => { if (e.type === 'claw') { earth.fling(e.x, e.y, e.z, e.heading, t, 14); flung = then + 3; } else if (e.type === 'dug' && e.fresh) { confetti.throwUp(e.x, e.y + 0.3, e.z, t, e.thing === 'crown' ? 120 : 50, 0.4, 0.85); thrown = then + 5; } };
  // Shows one of everything, or stops, so that the GPU has it all ready beforehand.
  group.ready = (on) => { for (const m of [scent, earth, confetti, item, patches[0].m]) m.visible = on; patches[0].m.frustumCulled = !on; };
  group.hide = () => { group.visible = false; glow = 0; smelt = null; flung = thrown = 0; earth.clear(); confetti.clear(); };
  return group;
}
