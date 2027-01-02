// Butterflies. Each keeps to its own spot above something he can climb or leap from, a little higher than he can reach without jumping, and there is only ever one of each: once he has met it, it dances round him and flies away for good.
// Those round the start are placed by hand over its named places; every wild outcrop has one more, and the rarest kind lives only there. What he has met is kept (finds.js). Flutter is the rules, and createFlutter draws them.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless } from './world.js';
import { height, hash, origin } from './terrain.js';
import { around, floorAt, outcrops, water } from './stones.js';
import { PLACES } from './vale.js';
import { note, taken, found } from './finds.js';
import { SIZE } from './anatomy.js';

const { sin, cos, hypot, abs, max, min, exp, floor, PI } = Math, TAU = PI * 2, clamp = (x, a, b) => min(b, max(a, x));
export const WINGS = [['brimstone', 'A brimstone'], ['blue', 'A common blue'], ['tip', 'An orange tip'], ['lady', 'A painted lady'], ['peacock', 'A peacock'], ['swallow', 'A swallowtail']];
const UP = 1.34;                                                     // how far above what he stands on, for a dog of ordinary size: out of reach until he jumps
const SHOW = 85, MET = 2.6, MAX = 28;                                // metres off that they are drawn, and seconds from being met to being gone

// ---- where they are --------------------------------------------------------------
// [place, how many of its tallest things have one, which kinds]. Then some that hang in the air where only a leap will do.
const OVER = [['mere', 3, 1], ['spout', 2, 0], ['tor', 3, 4], ['marsh', 1, 2], ['stones', 3, 3], ['fold', 2, 2], ['bales', 3, 0], ['giant', 2, 4]], LEAPS = [['leap', -58, -141, 1.62, 3], ['cross', -21, -148.4, null, 1], ['gap', 45.2, -168.6, null, 1], ['brook', 104.9, -114.4, null, 0]];
let fixed = null; function byHand() {
  const all = [], add = (id, x, z, y, kind) => all.push({ key: id, x, z, y, kind: WINGS[kind][0], luck: hash(floor(x * 9), floor(z * 9), 21) });
  for (const [id, n, kind] of OVER) { const p = PLACES.find((q) => q.id === id), on = [], tops = []; around(p.x, p.z, p.r + 6, (s) => { if (!s.soft && !s.small) tops.push(s); });
    const up = (s) => (s.up ??= floorAt(s.x, s.z, 1e6) - height(s.x, s.z)); for (const s of tops.sort((a, b) => up(b) - up(a))) { if (on.length >= n) break; if (on.some((o) => hypot(o.x - s.x, o.z - s.z) < p.r * 0.45)) continue; on.push(s); add(`${id}${on.length}`, s.x, s.z, floorAt(s.x, s.z, 1e6) + UP * SIZE, kind); } }
  for (const [id, x, z, y, kind] of LEAPS) add(id, x, z, y ?? max(floorAt(x, z, 1e6), water(x, z, height(x, z)) ?? -99) + UP * SIZE, kind); return all;
}
const home = () => (fixed ??= byHand());
export const COUNT = () => home().length;
// How many of those round the start he has met.
export const met = () => home().reduce((n, f) => n + (taken('wings', f.key) ? 1 : 0), 0);

export class Flutter {
  constructor() { this.events = []; this.flies = []; this.look = 0; this.time = 0; }
  clear() { this.events.length = 0; this.flies = []; this.look = 0; }
  step(him, dt) {
    this.time += dt; if ((this.look -= dt) < 0) { this.look = 0.6; const was = this.flies, near = (f) => hypot(f.x - him.x, f.z - him.z) < SHOW; const now = home().filter((f) => near(f) && !taken('wings', f.key));
      for (const o of outcrops(him.x, him.z, SHOW)) { const key = `w${floor(o.x)},${floor(o.z)}`; if (taken('wings', key)) continue; const k = hash(floor(o.x), floor(o.z), 31), s = o.reduce((a, b) => (b.top > a.top ? b : a)); now.push({ key, x: s.x, z: s.z, y: floorAt(s.x, s.z, 1e6) + UP * SIZE, kind: WINGS[k < 0.3 ? 5 : floor((k - 0.3) / 0.7 * 5)][0], luck: k * 7 % 1, wild: true }); }
      this.flies = [...now.map((f) => was.find((w) => w.key === f.key) ?? { ...f, met: -1 }), ...was.filter((w) => w.met >= 0 && w.met < MET && !now.some((f) => f.key === w.key))]; }
    const hx = him.x + sin(him.heading) * 0.34 * SIZE, hz = him.z + cos(him.heading) * 0.34 * SIZE, hy = him.Y + 0.60 * SIZE;
    for (const f of this.flies) {
      const t = this.time * (0.8 + 0.4 * f.luck) + f.luck * 40; if (f.met >= 0) { f.met += dt; const u = f.met / MET, a = f.turn + f.met * 7.5, r = 0.45 + 0.9 * u * u; f.at = { x: him.x + sin(a) * r, y: him.Y + 0.55 * SIZE + 0.5 * u + 5 * u ** 4, z: him.z + cos(a) * r, heading: a + PI / 2 }; continue; }
      const sway = { x: f.x + 0.20 * sin(t * 0.9) + 0.07 * sin(t * 2.3), y: f.y + 0.06 * sin(t * 1.7) + 0.03 * sin(t * 4.1), z: f.z + 0.20 * sin(t * 0.7 + 2) + 0.07 * cos(t * 2.0) }; f.at = { ...sway, heading: t * 0.5 + sin(t * 0.8) * 1.4 };
      const near = min(hypot(sway.x - hx, sway.y - hy, sway.z - hz), hypot(sway.x - him.x, sway.y - him.Y - 0.42 * SIZE, sway.z - him.z)); if (near > 0.47 * SIZE) continue;
      f.met = 0; f.turn = Math.atan2(sway.x - him.x, sway.z - him.z); const n = note('wings', f.kind, f.key), fresh = n.kinds[f.kind] === 1; this.events.push({ type: 'met', kind: f.kind, fresh, n: f.wild ? null : met(), of: COUNT(), text: `${WINGS.find(([k]) => k === f.kind)[1]}!`, x: sway.x, y: sway.y, z: sway.z });
    }
  }
}

// ---- how they look -----------------------------------------------------------------
const COLOURS = { brimstone: 0, blue: 1, tip: 2, lady: 3, peacock: 4, swallow: 5 };
export function createFlutter() {
  // Two wings, each a square with its shape cut out of it below, and a body. x is out from the body, z along it.
  const g = new THREE.InstancedBufferGeometry(), pos = [], idx = []; for (const s of [-1, 1]) { const o = pos.length / 3; for (let i = 0; i <= 2; i++) for (let j = 0; j <= 1; j++) pos.push(s * i / 2, 1, j * 2 - 1); for (let i = 0; i < 2; i++) { const a = o + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } { const o = pos.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pos.push(x, 0, z); idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const at = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), is = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); for (const a of [at, is]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aAt', at); g.setAttribute('aIs', is); g.instanceCount = 0;
  const m = new THREE.Mesh(g, endless({ side: THREE.DoubleSide, vertexShader: `attribute vec4 aAt, aIs; varying vec3 vP, vN; varying vec2 vQ; varying vec3 vIs; void main(){ float t=aIs.y, beat=sin(t*17.)*.5+.5, rest=smoothstep(.55,.95,sin(t*.9+aIs.z*6.)), up=mix(mix(-.35,1.35,beat),.15,rest), s=aIs.w; vec3 p; vec3 n=vec3(0.,1.,0.);
      if(position.y>.5){ float x=abs(position.x), side=sign(position.x+1e-6); p=vec3(side*x*cos(up),x*sin(up),position.z*.92+x*.10); n=vec3(-side*sin(up),cos(up),0.); } else p=vec3(position.x*.055,.02,position.z*.62);
      p.y+=.10*sin(t*17.+1.6)*(1.-rest); float c=cos(aAt.w), k=sin(aAt.w), tip=.25; p=vec3(p.x,p.y*cos(tip)+p.z*sin(tip),p.z*cos(tip)-p.y*sin(tip)); p*=s; n=vec3(c*n.x+k*n.z,n.y,-k*n.x+c*n.z); vP=aAt.xyz+vec3(c*p.x+k*p.z,p.y,-k*p.x+c*p.z); vN=n; vQ=vec2(position.y>.5?abs(position.x):-1.-abs(position.x),position.z); vIs=aIs.xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec3 vP, vN; varying vec2 vQ; varying vec3 vIs; ${COMMON}${FIELD_GLSL} float egg(vec2 q,vec2 c,vec2 r,float a){ q-=c; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; return length(q/r); }
      void main(){ vec3 c; float k=vIs.x; if(vQ.x<-.5){ if(length(vec2(-1.-vQ.x,vQ.y))>1.) discard; c=vec3(.035,.026,.020); }
        else { vec2 q=vQ; float a=egg(q,vec2(.50,.34),vec2(.56,.36),.55), b=egg(q,vec2(.40,-.36),vec2(.44,.40),-.35), e=min(a,b); if(k>4.5&&q.x>.38&&q.x<.50&&q.y<-.55&&q.y>-.98) e=min(e,.9); if(e>1.) discard; float edge=smoothstep(.72,.90,e), out_=smoothstep(.55,.85,q.x), vein=smoothstep(.10,.02,abs(fract(atan(q.y,q.x+.08)*3.2)-.5));
          if(k<.5) c=mix(vec3(.90,.86,.10),vec3(.72,.78,.10),edge); else if(k<1.5) c=mix(mix(vec3(.16,.30,.92),vec3(.30,.50,1.),q.x),vec3(.03,.03,.10),smoothstep(.80,.90,e))+vec3(.8)*smoothstep(.95,.98,e); else if(k<2.5) c=mix(vec3(.90,.90,.84),vec3(.96,.40,.02),step(a,b)*smoothstep(.50,.60,q.x)); 
          else if(k<3.5){ c=mix(vec3(.86,.34,.07),vec3(.05,.03,.02),max(edge*.6,step(a,b)*smoothstep(.55,.62,q.x))); c=mix(c,vec3(.95),step(a,b)*step(length(fract(q*6.)-.5),.22)*smoothstep(.62,.68,q.x)); c=mix(c,vec3(.05,.03,.02),step(length(fract(q*4.5+.2)-.5),.16)*(1.-out_)); }
          else if(k<4.5){ c=mix(vec3(.52,.10,.03),vec3(.10,.06,.04),edge*.8); for(int i=0;i<2;i++){ float d=length(q-(i==0?vec2(.74,.52):vec2(.56,-.44))); c=mix(c,vec3(.92,.74,.24),smoothstep(.20,.17,d)); c=mix(c,vec3(.06,.10,.45),smoothstep(.15,.12,d)); c=mix(c,vec3(.02),smoothstep(.08,.05,d)); } }
          else { c=mix(vec3(.94,.84,.34),vec3(.04,.035,.03),max(vein*.7*step(.12,q.x),smoothstep(.70,.78,e))); c=mix(c,vec3(.10,.25,.75),(1.-step(a,b))*smoothstep(.72,.76,e)*smoothstep(.92,.86,e)); c=mix(c,vec3(.75,.10,.03),smoothstep(.10,.07,length(q-vec2(.20,-.62)))); } }
        vec3 N=normalize(vN); float l=abs(dot(N,uSunDir)), sh=treeShade(vP.xz); c=c*(uSunCol*(.30+.70*l)*sh+ambient(N)*1.2)+c*uSunCol*.18*sh; gl_FragColor=vec4(haze(c,vP),1.); }` })); m.frustumCulled = false; m.renderOrder = 1; m.name = 'butterflies';
  // x, z is where he is. One far off is drawn a little larger than it is, or it could not be made out at all.
  m.show = (flutter, camera) => { let n = 0; for (const f of flutter.flies) { if (!f.at || n >= MAX) continue; const p = f.at, x = p.x - origin.x, z = p.z - origin.z, d = hypot(x - camera.position.x, p.y - camera.position.y, z - camera.position.z), gone = f.met < 0 ? 1 : clamp((MET - f.met) / 0.5, 0, 1); at.setXYZW(n, x, p.y, z, p.heading); is.setXYZW(n, COLOURS[f.kind], flutter.time + f.luck * 30, f.luck, 0.075 * (1 + max(0, d - 4) * 0.035) * gone); n++; } g.instanceCount = n; m.visible = n > 0; at.needsUpdate = is.needsUpdate = n > 0; };
  return m;
}
