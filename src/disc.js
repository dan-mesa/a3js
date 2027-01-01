// How the long throw looks: the two wooden throwers with their swinging arms, a windsock by each, seeds carried on the wind, and the discs: in the air with a trail behind, in his teeth,
// and lying where they were left. A chalk ring lies where the disc is heading, or where he is to stand, and a circle round the disc closes and turns gold when a leap would meet it.
// throw.js says where it all is.
import * as THREE from 'three';
import { COMMON } from './shared.js';
import { FIELD_GLSL } from './field.js';
import { endless, own } from './world.js';
import { height, origin, CUT } from './terrain.js';
import { BUNTING, PAINT, WOOD, BLOW, LAY, sew, petals, dark, createCast, createArrow } from './bunting.js';
import { ENDS, SPOT, COUNT } from './throw.js';

const { clamp, lerp } = THREE.MathUtils, { sin, cos, hypot, exp, max, min, PI } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const [RED, CREAM, GOLD, BLUE] = BUNTING, MAST = 2.7, SOCK = 3.7, PIVOT = 1.42, PAST = 26, BOX = 25, SEEDS = 130;      // metres: the masts either side of a thrower, a windsock's pole, and how high the arm turns; points in a trail; seeds drift in a box this wide, which fits a whole number of times in SHIFT (terrain.js)
const TINTS = [[0.80, 0.055, 0.035], [0.95, 0.52, 0.05], [0.06, 0.25, 0.52]];

// The throwers and the windsocks' poles. The arms are marked 0 and 1, so that they can be swung.
function buildStill() {
  const made = sew(), { pole, cord, plank } = made, base = height(CUT.x, CUT.z), q = (o, along, across, e) => { const s = sin(e.heading), c = cos(e.heading), x = o.x + s * along + c * across, z = o.z + c * along - s * across; return V(x - CUT.x, height(x, z) - base, z - CUT.z); };
  ENDS.forEach((e, n) => {
    made.who = -1; const [paint, trim] = n ? [BLUE, CREAM] : [RED, CREAM], foot = q(e, 0, 0, e), masts = [-1, 1].map((s) => q(e, -0.30, s * 1.15, e));
    for (const p of masts) pole(p.x, p.z, p.y - 0.2, p.y + MAST, 0.045, 0.036, paint); cord(masts[0].clone().setY(masts[0].y + MAST - 0.06), masts[1].clone().setY(masts[1].y + MAST - 0.06), 0.12, 0.42, 1.0);
    for (const a of [-0.34, 0.34]) for (const b of [-0.30, 0.30]) { const p = q(e, b, a, e); pole(p.x, p.z, p.y - 0.2, foot.y + 1.2, 0.035, 0.032, WOOD); }
    for (const [y, tone] of [[0.42, trim], [0.70, paint], [0.98, trim]]) for (const b of [-0.34, 0.34]) plank(q(e, b, 0, e).setY(foot.y + y), [0.42, 0.10, 0.014], e.heading, tone);
    plank(foot.clone().setY(foot.y + 1.22), [0.44, 0.028, 0.38], e.heading, WOOD); pole(foot.x, foot.z, foot.y + 1.2, foot.y + PIVOT + 0.05, 0.05, 0.05, PAINT);
    const k = q(e.sock, 0, 0, e); pole(k.x, k.z, k.y - 0.2, k.y + SOCK, 0.035, 0.026, PAINT);
    made.who = n; plank(V(foot.x + sin(e.heading) * 0.42, foot.y + PIVOT + 0.02, foot.z + cos(e.heading) * 0.42), [0.05, 0.022, 0.55], e.heading, trim); plank(V(foot.x + sin(e.heading) * 0.95, foot.y + PIVOT + 0.01, foot.z + cos(e.heading) * 0.95), [0.15, 0.014, 0.10], e.heading, paint);
  });
  return made.mesh(V(0, 1, 0), 45);
}
// A tube along u with v round it, for each of the two windsocks.
function buildSocks() {
  const pos = [], idx = [], M = 14, N = 12; for (const e of [0, 1]) { const o = pos.length / 3; for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) pos.push(i / M, j / N, e); for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = o + i * (N + 1) + j, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
const LIT = /* glsl */ `vec3 lit(vec3 alb, vec3 N, vec3 p, float cloth){ float s=dot(N,uSunDir); return haze(alb*(uSunCol*(cloth>0.?max(sat(s),sat(-s)*.62)*.9+.08:sat(s))*treeShade(p.xz)+ambient(N)),p); }`;

export function createThrow(renderer, game) {
  const group = new THREE.Group(), cast = createCast(renderer), { below } = cast, arrow = createArrow(), at = { value: V() }, out = `gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);`, black = (a) => `void main(){ gl_FragColor=vec4(${a},0.,0.,1.); }`;
  const add = (g, o, order = 1) => { const m = new THREE.Mesh(g, endless({ side: THREE.DoubleSide, ...o })); m.frustumCulled = false; m.renderOrder = order; group.add(m); return m; }, under = (g, o) => { const m = new THREE.Mesh(g, dark({ defines: { ENDLESS: 1 }, fragmentShader: black('.80'), ...o, uniforms: { ...own, ...o.uniforms } })); m.frustumCulled = false; below.add(m); return m; };

  // ---- what stands in the field ---------------------------------------------------
  const arms = { uAt: at, uHub: { value: ENDS.map((e) => new THREE.Vector2(e.x - CUT.x, e.z - CUT.z)) }, uSwing: { value: [0, 0] } };
  const SWUNG = `attribute float aWho; uniform vec2 uHub[2]; uniform float uSwing[2]; ${COMMON}${BLOW}
    mat2 swing(){ if(aWho<-.5) return mat2(1.); float a=aWho<.5?uSwing[0]:uSwing[1]; return mat2(cos(a),-sin(a),sin(a),cos(a)); }
    vec3 stood(){ vec3 p=blown(position); if(aWho>-.5){ vec2 h=aWho<.5?uHub[0]:uHub[1]; p.xz=h+swing()*(p.xz-h); } return uAt+p; }`;
  const shape = buildStill(); add(shape, { uniforms: arms, vertexShader: `varying vec3 vP, vN, vC; varying float vCloth; ${SWUNG} void main(){ vC=aCol; vCloth=step(.001,abs(aSway.x)); vP=stood(); vN=normal; vN.xz=swing()*vN.xz; ${out} }`,
    fragmentShader: `varying vec3 vP, vN, vC; varying float vCloth; ${COMMON}${FIELD_GLSL}${LIT} void main(){ if(distance(vP,cameraPosition)<.5) discard; vec3 N=normalize(vN); if(dot(N,cameraPosition-vP)<0.) N=-N; gl_FragColor=vec4(lit(vC,N,vP,vCloth),1.); }` });
  under(shape, { uniforms: arms, vertexShader: `${SWUNG}${FIELD_GLSL}${LAY} void main(){ vec3 p=stood(); gl_Position=lay(p,height(p.xz)); }` });

  // Windsocks swing round to the wind and fill as it rises.
  const air = { uTops: { value: [V(), V()] }, uAir: { value: new THREE.Vector2() } };
  const SOCKS = `uniform vec3 uTops[2]; uniform vec2 uAir; varying vec3 vP, vN; varying float vU; ${COMMON}
    void main(){ float u=position.x, a=position.y*6.28319, v=length(uAir), fill=smoothstep(.2,6.,v); vec2 w=v>.01?uAir/v:vec2(1.,0.); vU=u; vec3 D=normalize(vec3(w.x*(.10+fill),-(1.-fill)*1.1-.08,w.y*(.10+fill))), side=normalize(vec3(-w.y,0.,w.x)), B=cross(side,D);
      float r=mix(.27,.13,u)*mix(.55,1.,fill); vec3 c=(position.z<.5?uTops[0]:uTops[1])+vec3(w.x,0.,w.y)*.05+D*u*1.9+(side*sin(u*5.-uTime*(4.+v*.6)+position.z)+B*sin(u*4.-uTime*3.7))*u*(.05+.10*fill*(1.-.4*fill)); vN=side*cos(a)+B*sin(a); vP=c+vN*r;`;
  const socks = buildSocks(); add(socks, { uniforms: air, vertexShader: `${SOCKS} ${out} }`, fragmentShader: `varying vec3 vP, vN; varying float vU; ${COMMON}${FIELD_GLSL}${LIT} void main(){ vec3 N=normalize(vN); if(dot(N,cameraPosition-vP)<0.) N=-N; gl_FragColor=vec4(lit(mod(floor(vU*5.),2.)<.5?vec3(.85,.16,.03):vec3(.90,.86,.76),N,vP,1.),1.); }` });
  under(socks, { uniforms: air, vertexShader: `${SOCKS.replace('varying vec3 vP', `${FIELD_GLSL}${LAY} varying vec3 vP`).replace(`varying float vU; ${COMMON}`, 'varying float vU;').replace('uniform vec3 uTops', `${COMMON} uniform vec3 uTops`)} gl_Position=lay(vP,height(vP.xz)); }` });

  // Seeds on the wind, so that which way it blows, and how hard, can be seen wherever he looks.
  const fluff = new THREE.InstancedBufferGeometry(); { const p = new THREE.PlaneGeometry(1, 1), r = new Float32Array(SEEDS * 4); for (let i = 0; i < r.length; i++) r[i] = Math.random(); fluff.index = p.index; fluff.setAttribute('position', p.attributes.position); fluff.setAttribute('aR', new THREE.InstancedBufferAttribute(r, 4)); fluff.instanceCount = SEEDS; }
  const drift = { uAir: air.uAir, uMoved: { value: new THREE.Vector2() }, uMid: { value: new THREE.Vector2() } };
  add(fluff, { uniforms: drift, transparent: true, depthWrite: false, vertexShader: `attribute vec4 aR; uniform vec2 uAir, uMoved, uMid; varying vec2 vQ; varying float vA; ${COMMON}${FIELD_GLSL}
    void main(){ vQ=position.xy; vec2 b=aR.xy*${BOX}.+uMoved, p=b-${BOX}.*floor((b-uMid)/${BOX}.+.5); p+=vec2(sin(uTime*.9+aR.w*40.),cos(uTime*.7+aR.z*40.))*.35; float v=length(uAir), e=max(abs(p.x-uMid.x),abs(p.y-uMid.y))/${(BOX / 2).toFixed(1)};
      vec3 c=vec3(p.x,0.,p.y); c.y=height(p)+.35+aR.z*aR.z*4.2+.25*sin(uTime*1.1+aR.w*30.); float away=distance(c,cameraPosition), w=max(.011,uPixel*away*1.1); vA=smoothstep(.3,1.6,v)*smoothstep(1.,.75,e)*smoothstep(1.6,4.,away)*.85; if(vA<.01){ gl_Position=vec4(2.,2.,2.,1.); return; }
      vec3 D=vec3(uAir.x,.12*sin(uTime*2.+aR.w*9.)*v,uAir.y)/max(v,.1), S=normalize(cross(D,cameraPosition-c)); vec3 q=c+D*position.x*(w*2.+.045*v)+S*position.y*w*2.; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,
    fragmentShader: `varying vec2 vQ; varying float vA; ${COMMON} void main(){ float k=smoothstep(.5,.1,length(vQ)); gl_FragColor=vec4((uSunCol*.55+uSkyAmb)*vec3(.95,.93,.86),k*vA); }` }, 8);

  // ---- the discs -----------------------------------------------------------------------
  const lathe = new THREE.LatheGeometry([[0, 0.17], [0.45, 0.17], [0.74, 0.15], [0.90, 0.09], [0.99, -0.01], [1, -0.07], [0.95, -0.13], [0.90, -0.08], [0.84, 0.03], [0.5, 0.10], [0, 0.11]].map(([x, y]) => new THREE.Vector2(x, y)), 40);
  const disc = () => {
    const u = { uMid: { value: V() }, uTurn: { value: new THREE.Matrix3() }, uSize: { value: 0.14 }, uTint: { value: new THREE.Color() }, uShine: { value: 0 } }, PUT = 'uniform vec3 uMid; uniform mat3 uTurn; uniform float uSize;';
    const seen = add(lathe, { uniforms: u, vertexShader: `${PUT} varying vec3 vP, vN, vQ; void main(){ vQ=position; vP=uMid+uTurn*position*uSize; vN=uTurn*normal; ${out} }`, fragmentShader: `varying vec3 vP, vN, vQ; uniform vec3 uTint; uniform float uShine; ${COMMON}${FIELD_GLSL}${LIT}
      void main(){ vec3 N=normalize(vN), V_=normalize(cameraPosition-vP); if(dot(N,V_)<0.) N=-N; float r=length(vQ.xz), a=atan(vQ.z,vQ.x), e=fwidth(r); vec3 alb=mix(uTint,vec3(.93,.89,.78),smoothstep(e+.02,.0,abs(r-.62)-.07)); alb=mix(alb,vec3(.93,.89,.78),step(r,.40)*step(0.,sin(a*3.+r*4.)));
        vec3 c=lit(alb,N,vP,1.)+alb*uSunCol*.10; c+=uSunCol*pow(sat(dot(N,normalize(V_+uSunDir))),50.)*.25; gl_FragColor=vec4(c+vec3(.9,.42,.02)*uShine*.45,1.); }` });
    const shade = under(lathe, { uniforms: u, vertexShader: `${PUT}${COMMON}${FIELD_GLSL}${LAY} void main(){ vec3 p=uMid+uTurn*position*uSize; gl_Position=lay(p,height(p.xz)); }` }); return { u, seen, shade, set on(v) { seen.visible = shade.visible = v; } };
  };
  const discs = Array.from({ length: COUNT + 1 }, disc), tint = (u, n) => u.uTint.value.setRGB(...TINTS[n % 3]);
  const Y = V(0, 1, 0), N = V(), q = new THREE.Quaternion(), r = new THREE.Quaternion(), m = new THREE.Matrix4(), pose = (u, normal, spin) => { q.setFromUnitVectors(Y, normal).multiply(r.setFromAxisAngle(Y, spin)); u.uTurn.value.setFromMatrix4(m.makeRotationFromQuaternion(q)); };
  // Its trail: where it has been, thinning out behind it. And the circle round it.
  const past = { uPast: { value: Array.from({ length: PAST }, () => V()) }, uTint: { value: new THREE.Color() }, uWide: { value: 0 } }, band = (n) => { const pos = [], idx = []; for (let i = 0; i < n; i++) pos.push(i, -1, 0, i, 1, 0); for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; };
  const trail = add(band(PAST), { uniforms: past, transparent: true, depthWrite: false, vertexShader: `uniform vec3 uPast[${PAST}]; uniform float uWide; varying float vU, vS; ${COMMON} void main(){ int i=int(position.x+.5); vU=position.x/${(PAST - 1).toFixed(1)}; vS=position.y; vec3 p=uPast[i], d=i<${PAST - 1}?uPast[i+1]-p:p-uPast[i-1]; vec3 s=normalize(cross(d+vec3(1e-4,0.,0.),cameraPosition-p)); p+=s*position.y*max(uWide*(1.-vU*.75),uPixel*distance(p,cameraPosition)*1.2); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vU, vS; uniform vec3 uTint; void main(){ float k=(1.-vU)*smoothstep(1.,.4,abs(vS)); gl_FragColor=vec4(mix(vec3(1.5,1.42,1.2),uTint*2.,.18),k*k*.5); }` }, 8);
  const hoop = { uMid: { value: V() }, uRound: { value: V() } }, circle = add(band(65), { uniforms: hoop, vertexShader: `uniform vec3 uMid, uRound; ${COMMON} void main(){ float a=position.x/64.*6.28319; vec3 look=normalize(cameraPosition-uMid), A=normalize(cross(vec3(0.,1.,0.),look)), B=cross(look,A); float w=max(mix(.022,.05,uRound.y),uPixel*distance(cameraPosition,uMid)*1.5); gl_Position=projectionMatrix*viewMatrix*vec4(uMid+look*.3+(A*cos(a)+B*sin(a))*(uRound.x+position.y*w),1.); }`,
    fragmentShader: 'uniform vec3 uRound; void main(){ gl_FragColor=vec4(mix(vec3(.95,.93,.86),vec3(2.2,1.15,.08),uRound.y),1.); }' }, 7);
  const confetti = petals(); group.add(confetti); group.visible = false; let then = 0, shine = 0, mode = '', chalk = { r: 0, glow: 0 }, tilt = 0;

  // Poses it all for this moment. x, z is where he is; `glow` how brightly the chalk shines, 0 to 1.
  group.show = (rules, x, z, camera, glow) => {
    const dt = clamp(rules.time - then, 0, 0.1), ease = (k) => 1 - exp(-k * dt), { disc: d, him, flight: f } = rules, flying = rules.mode === 'fly', t = rules.time; then = t;
    cast.centre(x, z); at.value.set(CUT.x - origin.x, height(CUT.x, CUT.z), CUT.z - origin.z); confetti.material.uniforms.uOrigin.value.set(origin.x, origin.z);
    ENDS.forEach((e, i) => { const s = t - rules.swung[i]; arms.uSwing.value[i] = s < 0.12 ? lerp(2.3, -0.5, s / 0.12) : lerp(-0.5, 2.3, THREE.MathUtils.smoothstep(s, 1.2, 3.2)); air.uTops.value[i].set(e.sock.x - origin.x, height(e.sock.x, e.sock.z) + SOCK, e.sock.z - origin.z); });
    air.uAir.value.set(rules.air.x, rules.air.z); drift.uMid.value.set(x - origin.x, z - origin.z); for (const [a, b] of [['x', 'x'], ['y', 'z']]) drift.uMoved.value[a] = (drift.uMoved.value[a] + rules.air[b] * dt) % BOX;

    // The disc leans with the wind, and tips its face a little to the lens, or from far off it would be only a line.
    const [live, ...rest] = discs, far = hypot(d.x - origin.x - camera.position.x, d.y - camera.position.y, d.z - origin.z - camera.position.z), { u } = live, shown = flying || rules.bites, ready = !shown && !rules.done && rules.mode === 'set';
    live.on = shown || ready; shine += ((rules.ripe ? 1 : 0) - shine) * ease(rules.ripe ? 30 : 12); u.uShine.value = shine; tint(u, shown ? d.n : rules.tally.n);
    if (flying) {
      const away = [(camera.position.x + origin.x - d.x) / far, (camera.position.z + origin.z - d.z) / far], k = clamp((camera.position.y - d.y) / 1.5, -1, 1) * 0.55, v = hypot(d.vx, d.vz) || 1; tilt += (clamp((rules.wind.x * d.vz - rules.wind.z * d.vx) / v * 0.05, -0.4, 0.4) - tilt) * ease(2);
      N.set(away[0] * k + d.vz / v * tilt, 1, away[1] * k - d.vx / v * tilt).normalize(); pose(u, N, t * 17); u.uMid.value.set(d.x - origin.x, d.y, d.z - origin.z); u.uSize.value = 0.15 * max(1, far / 7) ** 0.8;
      for (let i = 0; i < PAST; i++) { const p = f.place(max(0, rules.since - i * 0.042), {}); p.x += rules.slip.x; p.z += rules.slip.z; past.uPast.value[i].set(p.x - origin.x, height(p.x, p.z) + p.up, p.z - origin.z); } past.uWide.value = u.uSize.value * 0.42; past.uTint.value.copy(u.uTint.value);
    } else if (rules.bites) { const h = him.heading; N.set(sin(h) * -0.10, 1, cos(h) * -0.10).normalize(); pose(u, N, h); u.uMid.value.set(d.x - origin.x + sin(h) * 0.05, d.y, d.z - origin.z + cos(h) * 0.05); u.uSize.value = 0.12; }
    else if (ready) { const e = rules.from, a = e.heading + arms.uSwing.value[rules.side]; pose(u, Y, 0); u.uMid.value.set(e.x - origin.x + sin(a) * 0.98, height(e.x, e.z) + PIVOT + 0.05, e.z - origin.z + cos(a) * 0.98); u.uSize.value = 0.15; }
    trail.visible = flying; rest.forEach((o, i) => { const l = rules.left[i]; o.on = !!l; if (!l) return; tint(o.u, l.n); N.set(sin(l.n * 2.1) * 0.10, 1, cos(l.n * 2.1) * 0.10).normalize(); pose(o.u, N, l.n); o.u.uMid.value.set(l.x - origin.x, l.y, l.z - origin.z); o.u.uSize.value = 0.15; });
    const near = flying && him && hypot(d.x - him.x, d.z - him.z) < 8 && f.meet - rules.since < 2.2 && d.up > 0.35; circle.visible = near; if (near) { hoop.uMid.value.copy(u.uMid.value); hoop.uRound.value.set(0.30 + 0.95 * rules.close, shine, 0); }

    // One chalk ring: where the disc is heading, drawing in as it comes down, or where he is to stand for the next.
    if (rules.mode !== mode) { mode = rules.mode; chalk.r = flying ? 0.3 : chalk.r * 0.2; } const to = flying ? rules.spot() : rules.from.ring, wide = rules.done ? 0 : flying ? lerp(0.9, 3.4, clamp((f.meet - rules.since) / f.meet, 0, 1)) : SPOT; chalk.r += (wide - chalk.r) * ease(6);
    own.uRing.value.set(to.x - origin.x, to.z - origin.z, chalk.r < 0.05 ? 0 : chalk.r, max(glow * 0.5, rules.glow * 0.8, flying ? 0.30 + 0.5 * shine : 0.16 + 0.10 * sin(t * 4)));
    if (him && !rules.done) arrow.point(him, rules.lead(him), dt, flying && hypot(d.x - him.x, d.z - him.z) < 2.6 && d.up < 2.4 ? 0 : 1); else arrow.off();
    cast.draw();
  };
  group.cheer = (e, t) => {
    if (e.type === 'clear') confetti.throwUp(e.x, e.y - 0.5, e.z, t, e.neat ? 30 + 6 * e.times : 10 + 4 * e.times, 0.5); else if (e.type === 'done') for (let i = 0; i < 6; i++) { const a = i * PI / 3, x = e.x + sin(a) * 2.2, z = e.z + cos(a) * 2.2; confetti.throwUp(x, height(x, z) + 1, z, t + 0.2 + i * 0.25, 70, 1.4, 1.3); }
  };
  group.hide = () => { group.visible = false; then = shine = tilt = 0; mode = ''; chalk.r = 0; arrow.off(); cast.off(); own.uRing.value.z = 0; confetti.clear(); };
  return group;
}
