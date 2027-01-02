// What his feet throw up: water, blades of grass, dust off bare earth and stone, and wisps of hay. A few hundred specks, each flung, pulled down and gone within a second or two.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless } from './world.js';
import { origin } from './terrain.js';

const MAX = 420, { random, sin, cos, sqrt, exp, PI } = Math, any = (a, b) => a + (b - a) * random();
export const WATER = 0, GRASS = 1, DUST = 2, HAY = 3;
// How big each is, how long it lasts, how hard it is pulled down and how much the air holds it back.
const KIND = [{ size: [0.006, 0.017], life: [0.5, 1.0], pull: 9, air: 0.6 }, { size: [0.010, 0.022], life: [0.6, 1.3], pull: 6, air: 3.2 }, { size: [0.10, 0.26], life: [0.5, 1.1], pull: -0.25, air: 3.5 }, { size: [0.010, 0.024], life: [0.8, 1.7], pull: 3.6, air: 3.4 }];

export function createSpray() {
  const g = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(new Float32Array(MAX * 3), 3), look = new THREE.BufferAttribute(new Float32Array(MAX * 4), 4); at.setUsage(THREE.DynamicDrawUsage); look.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', at); g.setAttribute('aLook', look); g.setDrawRange(0, 0);
  const m = new THREE.Points(g, endless({ transparent: true, depthWrite: false, vertexShader: `attribute vec4 aLook; varying vec4 vLook; varying vec3 vP; varying float vS; void main(){ vLook=aLook; vP=position; vec4 p=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; vS=aLook.x; gl_PointSize=clamp(aLook.x/(uPixel*max(.2,-p.z)),1.,220.); }`.replace('varying float vS;', 'varying float vS; uniform float uPixel;'),
    fragmentShader: `varying vec4 vLook; varying vec3 vP; varying float vS; ${COMMON}${FIELD_GLSL}
    void main(){ vec2 q=gl_PointCoord*2.-1.; float kind=vLook.y, a=vLook.z, r=length(q), s=vLook.w*6.283; vec3 c; float sun=treeShade(vP.xz);
      if(kind<.5){ if(r>1.) discard; vec3 n=vec3(q.x,-q.y,sqrt(max(0.,1.-r*r))); c=uSkyAmb*(.7+.9*smoothstep(.2,1.,r))+uSunCol*sun*(pow(sat(dot(normalize(vec3(-.4,.6,.7)),n)),24.)*1.6+.10); a*=mix(.55,.9,r); }
      else if(kind<1.5||kind>2.5){ vec2 p=mat2(cos(s),sin(s),-sin(s),cos(s))*q; if(abs(p.y)>.22||abs(p.x)>1.) discard; vec3 g=kind<1.5?mix(vec3(.10,.20,.02),vec3(.30,.38,.05),vLook.w):mix(vec3(.42,.30,.09),vec3(.70,.54,.22),vLook.w); c=g*(uSunCol*.6*sun+ambient(vec3(0.,1.,0.))); }
      else { if(r>1.) discard; float n=vnoise(q*2.2+vLook.w*40.); a*=smoothstep(1.,.1,r+(n-.5)*.7)*.30; c=vec3(.30,.235,.16)*(uSunCol*.55*sun+ambient(vec3(0.,1.,0.))); }
      gl_FragColor=vec4(haze(c,vP),a); }` })); m.frustumCulled = false; m.renderOrder = 12; m.name = 'spray';
  const bits = []; for (let i = 0; i < MAX; i++) bits.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 9, life: 0, size: 0, kind: 0, luck: 0 }); let next = 0;
  // Flings `n` specks from about a place (world metres): `out` sideways and `up`, metres a second, all drifting with vx, vz. They die on reaching `floor`.
  m.fling = (kind, n, x, y, z, { out = 1, up = 1.5, wide = 0.1, vx = 0, vz = 0, floor = -1e9, high = 0 } = {}) => { const K = KIND[kind]; for (let i = 0; i < n; i++) { const b = bits[next = (next + 1) % MAX], a = random() * PI * 2, q = sqrt(random()); Object.assign(b, { kind, x: x + sin(a) * q * wide, y: y + random() * high, z: z + cos(a) * q * wide, vx: vx * any(0.5, 1.1) + sin(a) * out * any(0.3, 1), vy: up * any(0.35, 1), vz: vz * any(0.5, 1.1) + cos(a) * out * any(0.3, 1), t: 0, life: any(...K.life), size: any(...K.size), luck: random(), floor }); } };
  m.step = (dt) => { let n = 0; for (const b of bits) { if ((b.t += dt) > b.life) continue; const K = KIND[b.kind], slow = exp(-K.air * dt); b.vx *= slow; b.vz *= slow; b.vy = (b.vy - K.pull * dt) * (K.air > 1 ? exp(-K.air * 0.5 * dt) : 1); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < b.floor && b.vy < 0) { b.t = 99; continue; }
      const u = b.t / b.life; at.array.set([b.x - origin.x, b.y, b.z - origin.z], n * 3); look.array.set([b.kind === DUST ? b.size * (0.6 + 1.5 * u) : b.size, b.kind, b.kind === DUST ? (1 - u) * Math.min(1, u * 8) : 1 - u * u * u, (b.luck + (b.kind & 1 ? b.t * 1.5 * (b.luck - 0.5) : 0)) % 1], n * 4); n++; }
    g.setDrawRange(0, n); m.visible = n > 0; at.needsUpdate = look.needsUpdate = n > 0; };
  m.clear = () => { for (const b of bits) b.t = 99; m.step(0); }; return m;
}
