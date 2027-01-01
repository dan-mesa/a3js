// How the runaway kite looks: a patched diamond with a snapped string and a long tail of bows, the lowest of which shines when he could leap for it. A ring round that bow closes
// as the tail dips, and turns gold when a leap would reach it. The arrow on the grass points the way. chase.js says where it all is.
import * as THREE from 'three';
import { COMMON, U } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless, own } from './world.js';
import { height, origin } from './terrain.js';
import { LAY, petals, dark, createCast, createArrow } from './bunting.js';
import { BOWS } from './chase.js';

const { clamp, lerp } = THREE.MathUtils, { max, hypot, exp, cos, sin, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const CLOTH = 0, TAIL = 1, STRING = 2, BOW = 3, RING = 4;

// Flat pieces, put in place by the shader. aK: what a point is part of, and for a bow, which one, counting up from the end of the tail.
function buildKite() {
  const pos = [], kind = [], idx = [], strip = (m, n, k, which, at) => { const o = pos.length / 3; for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { pos.push(...at(i / m, j / n)); kind.push(k, which); } for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = o + i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  // The diamond runs from -1.15 to 0.85 up, and is widest at 0.25.
  strip(16, 10, CLOTH, 0, (u, v) => { const y = lerp(-1.15, 0.85, u), w = 0.82 * (y > 0.25 ? (0.85 - y) / 0.60 : (y + 1.15) / 1.40); return [(v * 2 - 1) * w, y, 0]; });
  strip(60, 1, TAIL, 0, (u, v) => [u, v - 0.5, 0]); strip(22, 1, STRING, 0, (u, v) => [u, v - 0.5, 0]);
  for (let b = 0; b < BOWS; b++) for (const s of [-1, 1]) { strip(10, 2, BOW, b, (u, v) => [s * u, (v - 0.5) * (0.20 + 1.05 * sin(PI * Math.min(1, 0.06 + 0.94 * u)) ** 0.7), u]); strip(3, 1, BOW, b, (u, v) => [s * (0.10 + 0.42 * u + (v - 0.5) * 0.26), -0.95 * u - 0.05, 2]); }
  strip(48, 1, RING, 0, (u, v) => [cos(u * PI * 2), sin(u * PI * 2), v - 0.5]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(kind, 2)); g.setIndex(idx); return g;
}
// It shows its face to whoever is looking. uLie lays it flat on the grass.
const PLACE = /* glsl */ `attribute vec2 aK; uniform vec3 uKite, uEnd, uEye; uniform float uSize, uLie, uRoll, uLeft, uFlap; uniform vec3 uRound; varying vec3 vP, vQ, vN; varying vec2 vK;
vec3 placed(){ vK=aK; vQ=position; vec3 to=normalize(vec3(uEye.x-uKite.x,0.,uEye.z-uKite.z)), R=normalize(cross(vec3(0.,1.,0.),to)); float roll=uRoll+.10*sin(uTime*1.9)+.05*sin(uTime*4.3)*uFlap; R=normalize(R+vec3(0.,roll*(1.-uLie),0.));
  vec3 up=normalize(cross(to,R)-to*.22), U=normalize(mix(up,normalize(vec3(.5,.0,.85)),uLie)); R=normalize(mix(R,normalize(vec3(.85,0.,-.5)),uLie)); vec3 F=normalize(cross(R,U)); if(uLie>.5) F*=sign(F.y+.001);
  if(aK.x>3.5){ if(uRound.y<.02) return vec3(0.,-999.,0.); vec3 look=normalize(uEye-uEnd), A=normalize(cross(vec3(0.,1.,0.),look)), B=cross(look,A); vN=look; return uEnd+look*.35+(A*position.x+B*position.y)*(uRound.x+position.z*max(mix(.045,.10,uRound.z),uPixel*distance(uEnd,uEye)*3.)*uRound.y); }
  vec3 foot=uKite-U*1.12*uSize; vec2 p=position.xy; vN=F; if(aK.x<.5){ float bulge=.20*(1.-dot(p,p)*.7)+(.02+.035*uFlap)*sin(uTime*13.+p.y*5.+p.x*3.)*length(p); vN=normalize(F+(R*p.x+U*p.y)*.45*(1.-uLie)); return uKite+(R*p.x+U*p.y+F*bulge*(1.-.7*uLie))*uSize; }
  if(aK.x>1.5&&aK.x<2.5){ float u=p.x, w=(1.-uLie)*(.10+.25*u)*u; vec3 c=uKite-U*.1*uSize+F*.12+normalize(vec3(.75,-.45,.55))*u*1.5*uSize*(1.-.6*uLie)+(R*sin(u*16.-uTime*7.)+U*cos(u*13.-uTime*6.))*w; if(uLie>0.) c.y=mix(c.y,uKite.y,uLie); return c+normalize(cross(U+R,to))*p.y*max(.012,uPixel*distance(c,uEye)*1.2); }
  // The tail hangs in a curve and ripples, but its end is where it is. Bows sit along it, closer together as they are lost.
  float u=aK.x<1.5?p.x:1.-aK.y/max(uLeft,1.)*.86, e=.004; vec3 side=normalize(cross(uEnd-foot,vec3(0.,1.,0.))+vec3(1e-4)), o[2];
  for(int i=0;i<2;i++){ float q=clamp(u+(i==0?0.:-.02),0.,1.), a=4.*q*(1.-q); o[i]=mix(foot,uEnd,q); o[i].y-=a*.10*distance(foot,uEnd)*(1.-uLie); o[i]+=(side*sin(q*11.-uTime*6.5)+vec3(0.,.6,0.)*sin(q*8.-uTime*5.3+1.))*a*(.16+.12*uFlap)*(1.-uLie); }
  vec3 c=o[0], T=normalize(o[0]-o[1]+vec3(0.,-e,0.)), look=normalize(uEye-c), A=normalize(cross(T,look)), B; if(aK.x>2.5&&aK.y<.5) A=normalize(cross(vec3(0.,1.,0.),look)+vec3(0.,.25*sin(uTime*3.1),0.)); B=cross(look,A); if(aK.x>2.5&&uLie>.5){ A=vec3(.91,.05,.41); B=vec3(-.41,.05,.91); } vN=look; float away=distance(c,uEye);
  if(aK.x<1.5) return c+A*p.y*max(.055,uPixel*away*2.);
  if(aK.y>uLeft-.5) return vec3(0.,-999.,0.); float big=(aK.y<.5?.30:.19)*(1.+.25*sin(uTime*9.+aK.y*2.)*uFlap*.4)*max(1.,away/24.); return c+(A*p.x+B*p.y*.9+look*.12*sin(position.x*3.)*(aK.y<.5?1.:.6))*big; }`;
const PAINTED = /* glsl */ `varying vec3 vP, vQ, vN; varying vec2 vK; uniform float uShine; ${COMMON}${FIELD_GLSL}
void main(){ if(distance(vP,cameraPosition)<.7) discard; vec3 N=normalize(vN), alb, glow=vec3(0.); const vec3 RED=vec3(.80,.060,.035), GOLD=vec3(.95,.56,.07), BLUE=vec3(.07,.22,.44), CREAM=vec3(.93,.88,.76);
  if(vK.x<.5){ vec2 p=vQ.xy; float e=max(fwidth(p.x),fwidth(p.y)), w=.82*(p.y>.25?(.85-p.y)/.60:(p.y+1.15)/1.40); bool right=p.x>0., top=p.y>.25; alb=right==top?RED:GOLD; if(!top&&p.y<-.45) alb=right?BLUE:CREAM;
    alb=mix(alb,CREAM,smoothstep(e+.045,.040,min(abs(p.x),abs(p.y-.25)))); alb=mix(alb,BLUE,smoothstep(.075+e,.070,w-abs(p.x))); alb*=.90+.10*sin(p.x*170.)*sin(p.y*170.)*smoothstep(.012,.004,e); }
  else if(vK.x<1.5) alb=mod(floor(vQ.x*14.),2.)<.5?RED:CREAM;
  else if(vK.x<2.5) alb=vec3(.62,.58,.48);
  else if(vK.x>3.5){ gl_FragColor=vec4(mix(vec3(.95,.93,.86),vec3(2.2,1.15,.08),uShine),1.); return; }
  else { float m=mod(vK.y,3.); alb=m<.5?RED:m<1.5?GOLD:BLUE; if(vQ.z<1.5) alb=mix(alb,CREAM,smoothstep(.05,.03,abs(abs(vQ.y)-.24))*.8); alb*=.62+.38*smoothstep(.0,.45,abs(vQ.x)); if(vK.y<.5){ alb=mix(alb,GOLD,uShine*.8); glow=mix(vec3(.10,.01,0.),vec3(.9,.42,.02),uShine); }; }
  float s=dot(N,uSunDir); vec3 c=alb*(uSunCol*(max(sat(s),sat(-s)*.75)*.72+.24)+ambient(vec3(0.,.4,0.)))+glow; gl_FragColor=vec4(haze(c,cameraPosition+(vP-cameraPosition)*.4),1.); }`;

export function createKite(renderer, chase) {
  const group = new THREE.Group(), cast = createCast(renderer), arrow = createArrow(), shape = buildKite();
  const u = { uKite: { value: V() }, uEnd: { value: V() }, uEye: { value: V() }, uSize: { value: 1 }, uLie: { value: 0 }, uRoll: { value: 0 }, uLeft: { value: BOWS }, uFlap: { value: 0 }, uShine: { value: 0 }, uRound: { value: V() } };
  const kite = new THREE.Mesh(shape, endless({ side: THREE.DoubleSide, uniforms: u, vertexShader: `${COMMON}${PLACE} void main(){ vP=placed(); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, fragmentShader: PAINTED })); kite.frustumCulled = false; kite.renderOrder = 7; group.add(kite);
  const shadow = new THREE.Mesh(shape, dark({ defines: { ENDLESS: 1 }, uniforms: { ...own, ...u }, vertexShader: `${COMMON}${PLACE}${FIELD_GLSL}${LAY} void main(){ vP=placed(); gl_Position=lay(vP,height(vP.xz)); }`, fragmentShader: 'void main(){ gl_FragColor=vec4(.62,0.,0.,1.); }' })); shadow.frustumCulled = false; cast.below.add(shadow);
  const confetti = petals(); group.add(confetti); group.visible = false; let then = 0, ring = 0, shine = 0, roll = 0;

  group.show = (rules, x, z, camera) => {
    const dt = clamp(rules.time - then, 0, 0.1), ease = (rate) => 1 - exp(-rate * dt), { kite: k, tip: e, him } = rules, far = hypot(k.x - origin.x - camera.position.x, k.z - origin.z - camera.position.z); then = rules.time;
    cast.centre(x, z); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z); u.uKite.value.set(k.x - origin.x, k.y, k.z - origin.z); u.uEnd.value.set(e.x - origin.x, e.y, e.z - origin.z); u.uEye.value.copy(camera.position);
    u.uSize.value = k.size * max(1, far / 26) ** 0.8; u.uLie.value = k.flat; u.uLeft.value = rules.done ? 1 : rules.left; u.uFlap.value += ((rules.mode === 'gust' ? 1 : rules.mode === 'held' ? 0.9 : 0.3) * (1 - k.flat) - u.uFlap.value) * ease(4);
    const m = camera.matrixWorld.elements; roll += (clamp(-(k.vx * m[0] + k.vz * m[2]) * 0.06, -0.5, 0.5) - roll) * ease(3); u.uRoll.value = roll;
    shine += ((rules.ripe ? 1 : 0) - shine) * ease(rules.ripe ? 30 : 12); u.uShine.value = shine; ring += ((rules.mode === 'lull' ? 1 : 0) - ring) * ease(rules.mode === 'lull' ? 5 : 12);
    u.uRound.value.set(0.36 + 0.85 * rules.close, hypot(e.x - him?.x, e.z - him?.z) < 7 && rules.mode === 'lull' ? ring : 0, shine);              // as wide as the tail will be high when a leap is at its top
    if (him && !rules.done) arrow.point(him, rules.lead(him), dt, rules.mode === 'lull' && hypot(e.x - him.x, e.z - him.z) < 2.6 ? 0 : 1); else arrow.off();
    cast.draw();
  };
  group.cheer = (e, t) => {
    if (e.type === 'clear') confetti.throwUp(e.x, e.y - 0.5, e.z, t, e.neat ? 30 + 6 * e.times : 16 + 4 * e.times, 0.5); else if (e.type === 'done') for (let i = 0; i < 6; i++) { const a = i * PI / 3, x = e.x + sin(a) * 2.2, z = e.z + cos(a) * 2.2; confetti.throwUp(x, height(x, z) + 1, z, t + 0.2 + i * 0.25, 70, 1.4, 1.3); }
  };
  group.hide = () => { group.visible = false; then = ring = shine = roll = 0; arrow.off(); cast.off(); confetti.clear(); };
  return group;
}
