// Draws the water in the land round the start (vale.js): the brook from its spring, the mere, and the marsh it ends in. It mirrors the sky, darkens as it deepens, whitens where it falls, and carries rings from his paws.
import * as THREE from 'three';
import { COMMON, SKY_GLSL } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless } from './world.js';
import { height, waves, origin } from './terrain.js';
import { BROOK, MERE, MARSH } from './vale.js';
import { around, TRUNK } from './stones.js';

const { sin, cos, hypot, max, min, atan2, PI } = Math, RINGS = 12;
const rim = (p, a) => p.r * (1 + 0.10 * sin(a * 2 + 1) + 0.07 * sin(a * 3 + 2.4) + 0.03 * sin(a * 7)) + 0.7;      // as in vale.js, and a little under the bank
const FRAG = /* glsl */ `varying vec3 vP; varying vec4 vFlow; varying vec3 vAt; ${COMMON}${SKY_GLSL}${FIELD_GLSL}
uniform vec4 uRings[${RINGS}]; uniform float uBob;
float rip(vec2 p){ return vnoise(p)*.65+vnoise(p*2.3+11.)*.35; }
void main(){ vec3 V=cameraPosition-vP; float l=length(V); V/=l; float depth=vP.y-vAt.z-landAt(vP.xz).x, run=vFlow.w, near=smoothstep(60.,8.,l); if(depth<-.02) discard;
  // Ripples: blown about on still water, drawn out down the stream where it runs.
  vec2 q=vAt.xy, e=vec2(.06,0.), n; float t=uTime;
  if(run>.02){ vec2 s=vFlow.xy*vec2(2.3,6.)-vec2(t*(1.3+run*2.6),0.), o=vFlow.xy*vec2(6.5,13.)-vec2(t*(3.1+run*5.),t*.4); float h=rip(s), k=vnoise(o); n=vec2(h-rip(s+e.xy*2.),h-rip(s+e.yx*3.))*(1.1+run*3.4)+vec2(k-vnoise(o+e.xy*3.),k-vnoise(o+e.yx*3.))*(.35+run*.9); }
  else { vec2 a=q*1.15+vec2(t*.20,t*.13), b=q*2.9-vec2(t*.31,-t*.22); float h=rip(a), k=vnoise(b); n=vec2(h-rip(a+e.xy),h-rip(a+e.yx))*2.3+vec2(k-vnoise(b+e.xy),k-vnoise(b+e.yx))*1.1; n*=.45+.55*smoothstep(.2,.8,vnoise(q*.09+t*.05)); }
  float wake=0.; if(distance(vP.xz,uDog.xy)<14.) for(int i=0;i<${RINGS};i++){ vec4 r=uRings[i]; float age=t-r.z; if(r.w<=0.||age>3.5) continue; vec2 d=vP.xz-r.xy; float D=length(d), w=(D-age*.95)*(7.-age); w=sin(w*2.6)*exp(-w*w*.55)*exp(-age*1.25)*r.w; n-=d/max(D,.05)*w*.9; wake=max(wake,w*(1.-age)); }
  n*=mix(.35,1.,near); vec3 N=normalize(vec3(n.x,1.,n.y)), R=reflect(-V,N); R.y=abs(R.y)+.02;
  float f=.02+.98*pow(1.-sat(dot(N,V)),5.); f=mix(f,min(f,.72),run);
  float sh=treeShade(vP.xz)*sunThrough(vP,20.,.0,.01), ds=dogShade(vP.xz), thick=1.-exp(-max(0.,depth)*mix(3.4,2.2,run));
  vec3 sky=skyAt(normalize(R)).rgb, body=mix(vec3(.085,.080,.045),vec3(.014,.040,.036),smoothstep(.05,.9,depth))*(uSunCol*sat(uSunDir.y+.15)*.55*sh+uSkyAmb*1.15);
  vec3 H=normalize(V+uSunDir); float glint=pow(sat(dot(N,H)),420.)*6.5+pow(sat(dot(N,H)),70.)*.25;
  // Foam: where it is thin at the edge, where it falls, and round him.
  float lace=rip(run>.02?vFlow.xy*vec2(2.2,8.)-vec2(t*(1.+run*2.2),0.):q*7.+vec2(t*.3,0.)), foam=smoothstep(.52,.80,lace+smoothstep(.035,.0,depth)*.26)*smoothstep(.055,.004,depth)*.38; foam=max(foam,smoothstep(.62-.50*vFlow.z,.92-.42*vFlow.z,lace)*vFlow.z);
  vec2 dq=besideDog(vP.xz)/vec2(.23,.50); float ring=length(dq-vec2(0.,-.1)); foam=max(foam,uBob*.62*smoothstep(1.26,1.02,ring)*smoothstep(.40,.86,rip(q*11.+vec2(t*.7,-t*.3))*.6+rip(q.yx*29.+t*.5)*.4)); foam=max(foam,sat(wake)*.35);
  vec3 c=body*thick*(1.-f)+sky*f*mix(.55,1.,ds)+uSunCol*glint*sh*near; float a=max(thick*(1.-f)+f,0.); vec3 white=vec3(.80,.84,.84)*(uSunCol*sat(uSunDir.y*.8+.25)*sh*.62+uSkyAmb*1.1); c=mix(c,white,foam); a=mix(a,1.,foam);
  float edge=smoothstep(-.02,.012,depth); c=haze(c/max(a,.001),vP)*a; gl_FragColor=vec4(c,a)*edge; }`;
const VERT = /* glsl */ `attribute vec4 aFlow; attribute float aWaves; varying vec3 vP; varying vec4 vFlow; varying vec3 vAt; void main(){ vAt=vec3(position.xz,aWaves); vFlow=aFlow; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;

export function createBrook() {
  // aFlow: metres down the stream, and across it; how white it is there; and how fast it runs, 0 for still.
  const pos = [], flow = [], wav = [], idx = [], group = new THREE.Group(), put = (x, y, z, f) => { pos.push(x, y, z); flow.push(...f); wav.push(waves(x, z)); return pos.length / 3 - 1; };
  for (const line of BROOK) {
    const ACROSS = 6; let s = 0, before = null; line.forEach((p, i) => {
      const a = line[max(0, i - 1)], b = line[min(line.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = hypot(dx, dz) || 1, wide = p[2] + 1.1, drop = max(0, a[5] - b[5]) / l; if (i) s += hypot(p[0] - a[0], p[1] - a[1]);
      const still = Math.min(...[MERE, MARSH].map((q) => hypot(p[0] - q.x, p[1] - q.z) - rim(q, atan2(p[0] - q.x, p[1] - q.z)))), run = min(1, 0.22 + drop * 3.2) * min(1, max(0, (still + 1.2) / 3)), row = []; if (still < -1.2) { before = null; return; }
      for (let k = 0; k <= ACROSS; k++) { const t = k / ACROSS * 2 - 1, x = p[0] - dz / l * t * wide, z = p[1] + dx / l * t * wide; row.push(put(x, p[5], z, [s, t * wide, min(1, drop * 2.6) * (1 - t * t * 0.4), max(0.03, run)])); }
      if (before) for (let k = 0; k < ACROSS; k++) idx.push(before[k], before[k + 1], row[k], before[k + 1], row[k + 1], row[k]); before = row;
    });
  }
  for (const p of [MERE, MARSH]) { const A = 64, RINGS_ = 9, mid = put(p.x, p.level, p.z, [0, 0, 0, 0]); let was = null; for (let j = 1; j <= RINGS_; j++) { const row = []; for (let i = 0; i < A; i++) { const a = i / A * PI * 2, r = rim(p, a) * (j / RINGS_); row.push(put(p.x + sin(a) * r, p.level, p.z + cos(a) * r, [0, 0, 0, 0])); } for (let i = 0; i < A; i++) { const n = (i + 1) % A; if (was) idx.push(was[i], row[i], was[n], was[n], row[i], row[n]); else idx.push(mid, row[i], row[n]); } was = row; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 4)); g.setAttribute('aWaves', new THREE.Float32BufferAttribute(wav, 1)); g.setIndex(idx);
  const rings = { value: Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, -9, 0)) }, bob = { value: 0 }, blend = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide };
  const water = new THREE.Mesh(g, endless({ ...blend, vertexShader: VERT, fragmentShader: FRAG, uniforms: { uRings: rings, uBob: bob } })); water.renderOrder = 11; water.name = 'water'; water.frustumCulled = false;
  // Water laps round whatever stands in it.
  const set = []; for (const [x, z, r] of [[MERE.x, MERE.z, 34], [MARSH.x, MARSH.z, 20]]) around(x, z, r, (s) => { if (s.soft || s.kind >= TRUNK) return; const p = x === MERE.x ? MERE : MARSH; if (s.foot < p.level - 0.1 && s.top > p.level + 0.02 && height(s.x, s.z) < p.level - 0.08) set.push([s.x, p.level + 0.008, s.z, s.yaw, s.a * 1.04, s.b * 1.04 || s.a, s.seed]); if (s.kind === 1) set.at(-1)?.splice(5, 1, s.a * 1.04); });
  const c = new THREE.InstancedBufferGeometry(), cp = [], ci = []; for (const r of [0.94, 1.16, 1.5]) for (let i = 0; i <= 24; i++) cp.push(sin(i / 24 * PI * 2) * r, r, cos(i / 24 * PI * 2) * r); for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) { const a = j * 25 + i, b = a + 25; ci.push(a, b, a + 1, a + 1, b, b + 1); }
  c.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); c.setIndex(ci); c.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(set.flatMap((s) => s.slice(0, 4))), 4)); c.setAttribute('aIs', new THREE.InstancedBufferAttribute(new Float32Array(set.flatMap((s) => s.slice(4, 7))), 3)); c.instanceCount = set.length;
  const collars = new THREE.Mesh(c, endless({ ...blend, vertexShader: `attribute vec4 aAt; attribute vec3 aIs; varying vec3 vP; varying vec2 vQ; varying float vR, vI; void main(){ float c=cos(aAt.w), s=sin(aAt.w); vec2 p=position.xz*aIs.xy; vec4 w=modelMatrix*vec4(aAt.x+c*p.x+s*p.y,aAt.y,aAt.z-s*p.x+c*p.y,1.); vP=w.xyz; vQ=position.xz; vR=position.y; vI=aIs.z; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `varying vec3 vP; varying vec2 vQ; varying float vR, vI; ${COMMON}${FIELD_GLSL} void main(){ float a=atan(vQ.x,vQ.y), lap=sin(uTime*1.6+vI*40.+a*2.)*.05+sin(uTime*2.7+vI*9.-a*3.)*.03, n=vnoise(vQ*9.+vI*30.+uTime*.25), k=smoothstep(1.17+lap,1.06+lap,vR+(n-.5)*.10)*.55+smoothstep(.035,.0,abs(vR-1.27-lap*1.4+(n-.5)*.05))*.22; k*=smoothstep(.25,.55,n+.2); gl_FragColor=vec4(haze(vec3(.78,.82,.82)*(uSunCol*.34*treeShade(vP.xz)+uSkyAmb),vP)*k,k); }` })); collars.renderOrder = 11; collars.frustumCulled = false; collars.name = 'water-laps';
  group.name = 'brook'; group.add(water, collars); let next = 0;
  // A ring spreads from a place, `strong` from 0 to 1. `t` is the picture's own clock.
  group.ring = (x, z, t, strong) => { const r = rings.value[next = (next + 1) % RINGS]; r.set(x - origin.x, z - origin.z, t, strong); };
  group.place = (swim) => { if (group.position.x !== -origin.x || group.position.z !== -origin.z) { for (const r of rings.value) r.w = 0; group.position.set(-origin.x, 0, -origin.z); } bob.value = swim; };
  return group;
}
