// How the show ring looks: hurdles, weaving poles, the gates at the start and finish, and the fence of pennants round the edge. Everything that stands still is one mesh;
// the bars, which fall, and the poles, which shiver, are sticks of their own. Whatever he has to take next shines gold (uNext). ring.js says where it all is.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless, own } from './world.js';
import { height, origin } from './terrain.js';
import { LOG, spot, within } from './hollow.js';
import { RING, FENCE, OPENING, WING, GATE, BEGIN, FINISH, POLES, COUNT } from './ring.js';
import { BUNTING, PAINT, BLOW, LAY, sew, petals, dark, createCast } from './bunting.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils, { sin, cos, sqrt, exp, max, min, abs, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const [RED, CREAM, GOLD, BLUE] = BUNTING, PAIRS = [[RED, CREAM], [BLUE, CREAM], [GOLD, CREAM]];
const TOP = 1.02, THICK = 0.032, POLE = 1.05, ARCH = 2.9, RAIL = 0.95;   // heights of a hurdle's uprights, a bar's radius, and the heights of the weaving poles, the gates and the fence

function buildStill(course) {
  const made = sew(), { pole, cord, flag, plank } = made, base = height(RING.x, RING.z);
  const on = (o, along, across) => { const p = spot(o, along, across); return V(p.x - RING.x, height(p.x, p.z) - base, p.z - RING.z); };
  const posts = FENCE.map((p) => { const q = on(p, 0, 0); pole(q.x, q.z, q.y - 0.2, q.y + RAIL + 0.05, 0.035, 0.030, PAINT); return q.setY(q.y + RAIL); });
  posts.forEach((p, i) => { if (!FENCE[i].gap) cord(p, posts[(i + 1) % posts.length], 0.10, 0.62, 0.9); });
  course.forEach((o, n) => {
    made.who = n; const [paint, trim] = PAIRS[n % 3];
    if (o.kind === 'hurdle') for (const e of [-1, 1]) for (const along of new Set([o.from, o.to])) {
      const p = on(o, along, e * (OPENING + 0.04)), q = on(o, along, e * WING), mid = (a, y) => p.clone().lerp(q, a).add(V(0, y, 0)), half = (WING - OPENING) / 2;
      pole(p.x, p.z, p.y - 0.15, p.y + TOP, 0.042, 0.038, paint); pole(q.x, q.z, q.y - 0.15, q.y + TOP * 0.66, 0.036, 0.032, paint);
      for (const y of [0.16, 0.52]) plank(mid(0.5, y), [half, 0.032, 0.014], o.heading, trim); for (const a of [0.28, 0.52, 0.76]) plank(mid(a, 0.34 + 0.05 * (1 - a)), [0.034, 0.30 + 0.05 * (1 - a), 0.010], o.heading, a === 0.52 ? paint : trim);
      plank(p.clone().add(V(0, 0.03, 0)), [0.045, 0.03, 0.24], o.heading, paint); if (along === o.to) flag(p.x, p.y + TOP + 0.06, p.z, 0.42, 0.24, PAIRS[n % 3]);
    }
    if (o.kind === 'tunnel') for (const along of [-LOG.half - 0.45, LOG.half + 0.45]) for (const e of [-1, 1]) { const p = on(o, along, e * 1.95); pole(p.x, p.z, p.y - 0.15, p.y + 1.35, 0.034, 0.028, PAINT); flag(p.x, p.y + 1.38, p.z, 0.55, 0.32, PAIRS[n % 3]); }
    if (o.kind === 'weave') for (const along of [-1.1, o.to + 1.1]) { const p = on(o, along, 1.5); pole(p.x, p.z, p.y - 0.15, p.y + 1.25, 0.034, 0.028, PAINT); flag(p.x, p.y + 1.28, p.z, 0.55, 0.32, PAIRS[n % 3]); }
  });
  // The gates, strung with pennants. The start has the bigger flag.
  for (const [g, who, colours] of [[BEGIN, -2, [BLUE, CREAM]], [FINISH, COUNT, [RED, CREAM]]]) {
    made.who = who; const [a, b] = [-GATE, GATE].map((k) => { const p = on(g, 0, k); pole(p.x, p.z, p.y - 0.2, p.y + ARCH, 0.055, 0.038, PAINT); flag(p.x, p.y + ARCH + 0.04, p.z, 1.05, 0.62, colours); return p.setY(p.y + ARCH - 0.08); });
    cord(a, b, 0.16, 0.34, 1.1); cord(a.setY(a.y - 0.34), b.setY(b.y - 0.34), 0.16, 0.34, 1.1);
  }
  return made.mesh(V(0, 1, 0), RING.r + 4);
}

// Between the lens and him, or right against the lens, things dissolve. The next thing to take glows, in time.
const PAINTED = /* glsl */ `uniform vec2 uSee; uniform float uNext;
void clearOf(vec3 p){ vec3 to=p-cameraPosition, h=vec3(uDog.x,uSee.x,uDog.y)-cameraPosition; float l=length(to), k=clamp(dot(to,h)/dot(h,h),0.,1.), o=length(to-h*k), gone=max(smoothstep(1.1,.5,l), k<.86&&k>0.?smoothstep(.50,.25,o)*.9:0.);
  if(gone>0.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))<gone) discard; }
vec3 painted(vec3 alb, vec3 N, vec3 p, float cloth, float next){
  float s=dot(N,uSunDir), beat=.5+.5*sin(uTime*4.2); alb=mix(alb,vec3(.95,.55,.06),next*(cloth>0.?.9:.6));
  vec3 c=alb*(uSunCol*(cloth>0.?max(sat(s),sat(-s)*.62)*.9+.08:sat(s))*treeShade(p.xz)+ambient(N)); return haze(c+next*vec3(1.,.55,.08)*(.16+.22*beat),p); }`;

const LONG = OPENING - 0.03;
export function createCourse(renderer, ring) {
  const group = new THREE.Group(), cast = createCast(renderer), { below } = cast, at = { value: V() }, uNext = { value: -1 }, shape = buildStill(ring.course);
  const still = new THREE.Mesh(shape, endless({ side: THREE.DoubleSide, uniforms: { uAt: at, uNext }, fragmentShader: `varying vec3 vP, vN, vC; varying float vCloth, vWho; ${COMMON}${FIELD_GLSL}${PAINTED}
      void main(){ clearOf(vP); vec3 N=normalize(vN); if(dot(N,cameraPosition-vP)<0.) N=-N; gl_FragColor=vec4(painted(vC,N,vP,vCloth,step(abs(vWho-uNext),.1)),1.); }`,
    vertexShader: `attribute float aWho; varying vec3 vP, vN, vC; varying float vCloth, vWho; ${COMMON}${BLOW} void main(){ vC=aCol; vWho=aWho; vCloth=step(.001,abs(aSway.x)); vP=uAt+blown(position); vN=normal+vec3(sin(aSway.y*1.5-uTime*6.5))*.35*step(.5,abs(aSway.x)); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }` }));
  still.renderOrder = 1; group.add(still);
  const flat = { defines: { ENDLESS: 1 }, fragmentShader: 'void main(){ gl_FragColor=vec4(.80,0.,0.,1.); }' };
  const stillDark = new THREE.Mesh(shape, dark({ ...flat, uniforms: { ...own, uAt: at }, vertexShader: `${COMMON}${BLOW}${FIELD_GLSL}${LAY} void main(){ vec3 p=uAt+blown(position); gl_Position=lay(p,height(p.xz)); }` })); stillDark.frustumCulled = false; below.add(stillDark);

  // A stick lies along its own y, from -1 to 1, banded in two colours.
  const rod = new THREE.CylinderGeometry(1, 1, 2, 10, 1); rod.boundingSphere = new THREE.Sphere(V(), 1.3);
  const stick = (n, long, thick, bands, [a, b]) => {
    const u = { uMid: { value: V() }, uTurn: { value: new THREE.Matrix3() }, uSize: { value: new THREE.Vector2(thick, long) }, uTwo: { value: [new THREE.Color(...a), new THREE.Color(...b)] }, uBands: { value: bands }, uWho: { value: n }, uNext };
    const PUT = 'uniform vec3 uMid; uniform mat3 uTurn; uniform vec2 uSize;', mesh = new THREE.Mesh(rod, endless({ side: THREE.DoubleSide, uniforms: u, vertexShader: `${PUT} varying vec3 vP, vN; varying float vY; void main(){ vY=position.y; vP=uMid+uTurn*(position*uSize.xyx); vN=uTurn*normal; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `varying vec3 vP, vN; varying float vY; uniform vec3 uTwo[2]; uniform float uBands, uWho; ${COMMON}${FIELD_GLSL}${PAINTED} void main(){ clearOf(vP); vec3 alb=mix(uTwo[0],uTwo[1],step(.5,fract((vY*.5+.5)*uBands*.5))); gl_FragColor=vec4(painted(alb,normalize(vN),vP,0.,step(abs(uWho-uNext),.1)),1.); }` })); mesh.renderOrder = 1; mesh.frustumCulled = false; group.add(mesh);
    const under = new THREE.Mesh(rod, dark({ ...flat, uniforms: { ...own, ...u }, vertexShader: `${PUT}${COMMON}${FIELD_GLSL}${LAY} void main(){ vec3 p=uMid+uTurn*(position*uSize.xyx); gl_Position=lay(p,height(uMid.xz)); }` })); under.frustumCulled = false; below.add(under); return u;
  };
  const weave = ring.course.findIndex((o) => o.kind === 'weave');
  const bars = ring.course.flatMap((o, n) => (o.bars ?? []).map((b) => ({ o, b, u: stick(n, LONG, THICK, 7, PAIRS[n % 3]) }))), poles = ring.poles.map((p, i) => ({ p, u: stick(weave, POLE / 2, 0.026, 5, i % 2 ? [BLUE, CREAM] : [RED, CREAM]) })), weaves = ring.course[weave];
  const confetti = petals(); group.add(confetti); group.visible = false;

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), r = new THREE.Quaternion(), ACROSS = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), PI / 2), Y = V(0, 1, 0), Z = V(0, 0, 1), tip = V();
  const lie = (u, x, y, z, turn) => { u.uMid.value.set(x - origin.x, y, z - origin.z); u.uTurn.value.setFromMatrix4(m.makeRotationFromQuaternion(turn)); };
  // A knocked bar is carried on the way he was going, one end dropping first, and bounces once.
  function fall({ o, b, u }, time) {
    const t = b.down ? time - b.down.at : 0, D = b.down ?? { way: 1, push: 0, across: 0 }, drop = sqrt(max(0, b.high - THICK) / 5), on = D.way * (0.25 + D.push * 0.16) * (1 - exp(-t * 3.2)), p = spot(o, b.along + on), after = t - drop, land = height(p.x, p.z) + THICK;
    const y = t < drop ? lerp(o.y, land - THICK, t / drop) + b.high - 5 * t * t : land + max(0, 5 * after * (0.22 - after));
    q.setFromAxisAngle(Y, o.heading + D.across * 0.8 * (1 - exp(-t * 3))).multiply(r.setFromAxisAngle(Z, D.across * 0.30 * sin(PI * min(1, t / (drop + 0.22))))).multiply(ACROSS); lie(u, p.x, y, p.z, q);
  }
  // Poses it all for this moment. x, z is where he is; `glow` how brightly the chalk line shines, 0 to 1.
  group.show = (rules, x, z, camera, glow) => {
    cast.centre(x, z); own.uRing.value.set(RING.x - origin.x, RING.z - origin.z, RING.r - 0.9, glow); at.value.set(RING.x - origin.x, height(RING.x, RING.z), RING.z - origin.z); still.position.copy(at.value); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
    uNext.value = rules.done ? -1 : rules.going ? rules.tally.next : -2; for (const b of bars) fall(b, rules.time);
    for (const { p, u } of poles) { q.setFromAxisAngle(tip.set(cos(p.way), 0, -sin(p.way)), clamp(p.sway, -0.3, 0.3)); lie(u, p.x + sin(p.way) * p.sway * POLE / 2, p.y + POLE / 2 - 0.03, p.z + cos(p.way) * p.sway * POLE / 2, q); }
    // Of the poles, only the one he is coming to shines.
    const pole = rules.going && rules.next === weaves ? rules.weaving?.pole ?? 0 : -1; poles.forEach(({ u }, i) => { u.uWho.value = i === pole ? uNext.value : -9; });
    guide(rules); cast.draw();
  };
  // The way, in gold light on the grass (`guided` in field.js): an arrow ahead of him that bends towards the next thing, and a line to follow through the poles.
  // It reaches well past him, because the lens is low behind him and he hides the first few metres.
  let bend = 0, bright = 0, wound = 0, then = 0;
  function guide(rules) {
    const { him } = rules, dt = clamp(rules.time - then, 0, 0.1); then = rules.time; if (!him || rules.done) { own.uBend.value.w = own.uWound.value = bright = wound = 0; return; } const ease = (rate) => 1 - exp(-rate * dt);
    const to = rules.lead(him), q = within(weaves, him.x, him.z), winds = rules.next === weaves && q.along > -14, on = winds && q.along > -3.5 && abs(q.across) < 2.2; let turn = wrap(Math.atan2(to.x - him.x, to.z - him.z) - him.heading);
    if (abs(turn) > 2.5 && turn * bend < 0) turn = -turn; bend += (clamp(turn, -2.3, 2.3) - bend) * ease(9); bright += ((on ? 0 : 1) - bright) * ease(6); wound += ((winds ? 1 : 0) - wound) * ease(5); const fast = smoothstep(abs(him.v), 1, 7);
    own.uLead.value.set(him.x - origin.x, him.z - origin.z, sin(him.heading), cos(him.heading)); own.uBend.value.set(bend, lerp(4.3, 5.0, fast), lerp(1.0, 1.5, fast), bright < 0.01 ? 0 : bright);
    own.uWind.value.set(weaves.x - origin.x, weaves.z - origin.z, weaves.s, weaves.c); own.uWinds.value.set(weaves.to, POLES.apart, rules.winding, q.along); own.uWound.value = wound < 0.01 ? 0 : wound;
  }
  // Petals for what has just happened.
  group.cheer = (e, t) => {
    if (e.type === 'clear') confetti.throwUp(e.x, e.y - 0.5, e.z, t, e.neat ? 26 + 6 * e.times : 10 + 4 * e.times, 0.8); else if (e.type === 'done') for (let i = 0; i < 6; i++) { const p = spot(FINISH, 1 + i, i % 2 ? 1.6 : -1.6); confetti.throwUp(p.x, height(p.x, p.z) + 1, p.z, t + i * 0.25, 70, 1.6, 1.3); }
  };
  group.hide = () => { group.visible = false; own.uBend.value.w = own.uWound.value = bright = wound = bend = then = 0; cast.off(); own.uRing.value.z = 0; confetti.clear(); };
  return group;
}
