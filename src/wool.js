// How Lost Bramble looks: wisps of scent that drift over the grass on the wind, tufts of blue wool caught on the stems, and Bramble himself (toy.js), lying in a gap in the grass and then
// hanging from his mouth. Wisps can be made out only round him, so they show which way the scent comes from and not where it ends. search.js says where it all is.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless, own } from './world.js';
import { height, origin, NEST, TALL, settleNest } from './terrain.js';
import { petals } from './bunting.js';
import { toy, pose } from './stage.js';
import { BONE } from './skeleton.js';
import { REST, GRIP, MOUTH, CARRY, Spring } from './actor.js';
import { LOG } from './hollow.js';
import { WIND, FAR, WAY } from './search.js';

const { clamp, smoothstep } = THREE.MathUtils, { sin, cos, exp, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), f = (x) => x.toFixed(3);

// ---- scent ------------------------------------------------------------------
// A wisp is a ribbon laid along the band of scent and carried down it. They fill a stretch of the band about him, and come round again from the other end of it.
const WISPS = 340, SPAN = 44, SPEED = 2.3;
export function wisps() {
  const n = 12, pos = [], idx = []; for (let i = 0; i <= n; i++) pos.push(i / n, -1, 0, i / n, 1, 0); for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.InstancedBufferGeometry(), luck = new Float32Array(WISPS * 4).map(() => Math.random()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('aLuck', new THREE.InstancedBufferAttribute(luck, 4)); g.instanceCount = WISPS;
  const u = { uFrom: { value: V() }, uHim: { value: V() }, uBand: { value: V() }, uGlow: { value: 0 } };       // where the scent comes from, and its luck; where he is, and how far off he can make it out; the time, and how far down the wind he is
  const m = new THREE.Mesh(g, endless({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: `attribute vec4 aLuck; uniform vec3 uFrom, uHim, uBand; uniform float uGlow; varying float vA, vX, vK; varying vec3 vP; ${COMMON}${FIELD_GLSL}
    const vec2 WIND=vec2(${f(WIND.x)},${f(WIND.z)});
    float winding(float d){ float t=uBand.x; return min(1.,d/12.)*(1.7*sin(d*.19-t*.35+uFrom.z)+1.1*sin(d*.083-t*.17+uFrom.z*2.3)); }   // the same as winding() in search.js
    vec3 along(float d, float q, float s){ float w=.9+.095*d; vec2 p=uFrom.xy+WIND*d+vec2(-WIND.y,WIND.x)*(winding(d)+q*w+.16*sin(d*1.1-uBand.x*1.3+s*20.)); float tall=deep(p);
      return vec3(p.x, height(p)+mix(.30,${f(TALL * 0.86)},tall)*mix(.45,1.,smoothstep(0.,3.,d))+.10+.55*s*mix(.3,1.,smoothstep(0.,6.,d))+.10*sin(d*.9-uBand.x*1.7+s*31.), p.y); }
    void main(){ float span=${f(SPAN)}, mid=uBand.y+(fract(aLuck.x+uBand.x*${f(SPEED)}*(.8+.4*aLuck.w)/span-uBand.y/span+.5)-.5)*span, run=mix(1.1,2.3,aLuck.z), d=mid+(position.x-.5)*run, q=(aLuck.y*2.-1.); q*=.35+.65*abs(q);
      vec3 p=along(max(d,0.),q,aLuck.z), t=normalize(along(max(d,0.)+.15,q,aLuck.z)-along(max(d-.15,0.),q,aLuck.z)+vec3(1e-4)), to=cameraPosition-p; float away=length(to), off=distance(p.xz,uHim.xy);
      vP=p; vX=position.y; vK=exp(-max(d,0.)/15.); float ends=sin(3.14159*position.x);
      vA=uGlow*ends*smoothstep(uHim.z,uHim.z*.45,off)*smoothstep(0.,.8,d)*smoothstep(${f(FAR)},${f(FAR - 10)},d)*(1.-.55*abs(q))*mix(.62,1.,vK)*smoothstep(1.4,3.6,away);
      if(vA<.004){ gl_Position=vec4(2.,2.,2.,1.); return; }
      p+=normalize(cross(t,to))*position.y*max(mix(.016,.036,aLuck.w)*(1.+.4*vK)*(.25+.75*ends),uPixel*away); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vA, vX, vK; varying vec3 vP; void main(){ float e=1.-vX*vX; gl_FragColor=vec4(mix(vec3(.05,.34,1.25),vec3(.75,1.65,2.9),e*e*e*(.45+.55*vK)),min(1.,vA*2.1)*smoothstep(0.,.7,e)); }` }));
  m.frustumCulled = false; m.renderOrder = 9; m.u = u; return m;
}

// ---- a tuft of wool ---------------------------------------------------------
function tuft() {
  const g = new THREE.IcosahedronGeometry(1, 12);
  const u = { uAt: { value: V() }, uBig: { value: 0 } };
  const m = new THREE.Mesh(g, endless({ uniforms: u, vertexShader: `uniform vec3 uAt; uniform float uBig; varying vec3 vN, vP, vL; varying float vO; ${COMMON}${FIELD_GLSL}
    void main(){ vec3 n=normalize(position); float a=0.; vec3 q=n; for(int i=0;i<3;i++){ float k=5.+float(i)*6.; a+=sin(q.x*k+float(i)*2.)*sin(q.y*k+1.3)*sin(q.z*k+float(i))/(1.+float(i)*.7); } vO=a; vec3 p=n*(1.+.30*a)*vec3(1.25,.85,1.); p+=vec3(.35,-.30,.2)*max(0.,-n.y)*n.x;
      vN=normalize(n+.25*a*n.yzx); vL=n; vP=uAt+p*uBig+windAt(uAt.xz)*.10; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec3 vN, vP, vL; varying float vO; ${COMMON}${FIELD_GLSL}
    void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP), q=vL*9.; float c=.5+.5*sin(q.x*3.+sin(q.y*4.)*1.5+vO*9.)*sin(q.z*3.+sin(q.x*3.)); N=normalize(N+(c-.5)*.6*vL.zxy);
      vec3 alb=vec3(.17,.33,.52)*mix(.55,1.35,c)*mix(.6,1.1,smoothstep(-.8,.8,vO)); float rim=pow(1.-sat(dot(N,V)),2.);
      gl_FragColor=vec4(haze(alb*(uSunCol*(sat(dot(N,uSunDir)*.75+.25)+rim*.5)+ambient(N)),vP),1.); }` }));
  m.frustumCulled = false; m.renderOrder = 1; m.u = u; return m;
}

export function createWool(renderer, search) {
  const group = new THREE.Group(), scent = wisps(), wool = tuft(), confetti = petals(); group.add(scent, wool, confetti); group.visible = false;
  const flop = new Spring(2.4, 0.26, 3), b = { pos: V(), rot: new THREE.Quaternion(), flop: V(), squeeze: 0 }, lie = { pos: V(), rot: new THREE.Quaternion() }, was = V(), vel = V(), pull = V(), q = new THREE.Quaternion(), hold = V(); let then = 0, grown = 0, glow = 0, reach = 7, carried = false;

  // Bramble: on the ground until he has his teeth in him, then across his mouth, legs swinging.
  function bramble(rules, dt) {
    const o = rules.thing, t = rules.since; lie.pos.set(o.x - origin.x, o.y + REST + 0.045, o.z - origin.z); lie.rot.setFromAxisAngle(UP, o.facing);
    if (t < 0.34) { carried = false; b.pos.copy(lie.pos); b.rot.copy(lie.rot); b.flop.set(0, 0, 0); b.squeeze = 0; flop.x.fill(0); flop.v.fill(0); return toy.show(b, null, o.y); }
    const head = pose.rot[BONE.head], k = smoothstep(t, 0.34, 0.56); b.rot.copy(head).multiply(CARRY); b.pos.copy(pose.point(BONE.head, hold.set(0, 0, -0.014).add(MOUTH))).sub(hold.copy(GRIP).applyQuaternion(b.rot));
    const x = b.pos.x + origin.x, z = b.pos.z + origin.z; if (!carried) { carried = true; was.set(x, b.pos.y, z); vel.set(0, 0, 0); } pull.set(0, -1, 0);
    if (dt > 0) { const vx = (x - was.x) / dt, vy = (b.pos.y - was.y) / dt, vz = (z - was.z) / dt; hold.set(vel.x - vx, vel.y - vy, vel.z - vz).divideScalar(dt * 9.8).clampLength(0, 1.6); pull.addScaledVector(hold, 0.8); vel.set(vx, vy, vz); was.set(x, b.pos.y, z); }
    pull.applyQuaternion(q.copy(b.rot).invert()); if (dt > 0) [pull.x, pull.y, pull.z].forEach((v, i) => flop.step(i, v, dt)); b.flop.set(...flop.x); b.squeeze = 0.36 + 0.46 * (rules.him?.bite ?? 0);
    if (k < 1) { b.pos.lerpVectors(lie.pos, b.pos, k); b.rot.slerpQuaternions(lie.rot, b.rot, k); } toy.show(b, head, height(x, z));
  }

  group.show = (rules, x, z, camera) => {
    const dt = clamp(rules.time - then, 0, 0.1), ease = (rate) => 1 - exp(-rate * dt), o = rules.thing, d = Math.hypot(o.x - x, o.z - z), looking = rules.since < 0, out = Math.hypot(x - WAY.x, z - WAY.z) > LOG.half + 1; then = rules.time; settleNest(); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
    const s = scent.u; reach += (rules.reach - reach) * ease(4); if (s.n !== o.n) { s.n = o.n; glow = 0; } glow += ((looking && out ? 1 : 0) - glow) * ease(looking ? 1.1 : 6); scent.visible = glow > 0.01;
    s.uFrom.value.set(o.x - origin.x, o.z - origin.z, o.luck); s.uHim.value.set(x - origin.x, z - origin.z, reach); s.uBand.value.set(rules.time, rules.drift(x, z).down, 0); s.uGlow.value = glow * 0.85;
    // A tuft cannot be picked out from far off.
    wool.visible = looking && !rules.ram; if (wool.visible) { grown = 1 - smoothstep(d, 5.5, 9); wool.u.uBig.value = 0.11 * grown; wool.u.uAt.value.set(o.x - origin.x, o.y + 1.12 + 0.03 * sin(rules.time * 1.7), o.z - origin.z); wool.visible = grown > 0; }
    if (rules.ram && (d < 30 || !looking)) bramble(rules, dt); else toy.hide();
  };
  group.cheer = (e, t) => {
    if (e.type === 'clear') confetti.throwUp(e.x, e.y - 0.2, e.z, t, e.ram ? 50 : 22 + 6 * e.times, 0.4); else if (e.type === 'done') for (let i = 0; i < 6; i++) { const a = i * PI / 3, x = e.x + sin(a) * 2, z = e.z + cos(a) * 2; confetti.throwUp(x, height(x, z) + 1, z, t + 0.2 + i * 0.25, 60, 1.2, 1.2); }
  };
  group.hide = () => { group.visible = false; then = glow = 0; reach = 7; carried = false; toy.hide(); confetti.clear(); if (!search.on) NEST.r = 0; settleNest(); };
  return group;
}
