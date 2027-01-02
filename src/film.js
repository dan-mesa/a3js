// "The Squeaky Toy": the film. One performance, a list of shots, one clock.
import * as THREE from 'three';
import { Actor, REST } from './actor.js';
import { SHUT } from './rig.js';
import { U } from './shared.js';
import { Tread } from './tread.js';
import { DOG, SIZE } from './anatomy.js';

const { lerp, smoothstep, degToRad: rad } = THREE.MathUtils;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const ease = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * u * (u * (u * 6 - 15) + 10); };
// A point `d` metres from p, in compass direction `deg` (0 is +Z, 90 is +X), at height y.
const along = (p, d) => [p.x + Math.sin(p.heading) * d, p.z + Math.cos(p.heading) * d];                   // d metres ahead of him
const from = (p, deg, d, y) => V(p.x + Math.sin(rad(deg)) * d, y, p.z + Math.cos(rad(deg)) * d);

// Where things are. The sun stands at 62 degrees. All of it, and every camera, is set out for a dog of Arlo's size. For one who is
// larger by `k` the whole stage is larger by k, and he crosses it as much faster, so each shot frames him as it would Arlo and lasts as long.
const BED = { x: -0.9, z: 2.4, heading: rad(160) };
const TOY = V(0.87, REST, -4.17), TOY_FACES = rad(188);
const HOME = { x: 0.1, z: 1.9, heading: rad(14) };
const LENS = from(HOME, 16, 1.75, 0.5);                       // where the audience is when he comes back
const stageFor = (k) => ({ BED: { ...BED, x: BED.x * k, z: BED.z * k }, TOY: V(TOY.x * k, REST, TOY.z * k), HOME: { ...HOME, x: HOME.x * k, z: HOME.z * k }, LENS: LENS.clone().multiplyScalar(k) });

// ---- the performance ---------------------------------------------------------
function perform(k) {
  const { BED, TOY, HOME, LENS } = stageFor(k), a = new Actor({ ...BED, posture: 'sleep' }), at = {}, mark = (name) => { at[name] = a.t; };
  a.start.lid = 1; a.start.rate = 0.24; a.start.breath = 1.5; a.start.earL = -0.05; a.start.earR = -0.05;
  const sound = V(TOY.x + 0.3 * k, 0.25 * k, TOY.z - 2.5 * k);

  // Asleep. Something, far off.
  a.wait(4.6); mark('face');
  a.wait(1.0); a.event('faint', 0, { gain: 0.5 }); a.wait(0.45); a.flick('L'); a.wait(0.85); a.flick('L', 0, 0.3); a.flick('R', 0.12, 0.34);
  a.wait(0.75); a.to({ lid: 0.52 }, 0, 0.35).to({ gazeY: 0.05 }, 0, 0.1); a.wait(0.75); a.to({ lid: 0.80 }, 0, 0.3);           // one look, nearly goes back to sleep
  a.wait(0.65); a.event('faint', 0, { gain: 0.8 }); a.wait(0.22); a.to({ lid: 0, rate: 0.36, breath: 1 }, 0, 0.14); a.ears(0.16, 0.5, 0.02, 0.2);
  a.wait(0.35); a.shape('lie', ['cy', 'cp', 'cr', 'hy', 'pp', 'arch', 'np', 'nw', 'nl', 'hdp', 'hdw', 'hdr', 'pr'], 0, 0.75, 'push'); a.lookAt(sound, { at: 0.1, speed: 8 });
  a.event('rustle', 0.1, { gain: 0.35, dur: 0.6 }); a.wait(1.0);
  // Listens: one way, then the other.
  mark('listen'); a.to({ rate: 0.2, breath: 0.4 }, 0, 0.3); a.ears(0.24, 0.8, 0.2); a.wait(1.05); a.event('faint', -0.2, { gain: 0.6 });
  a.tilt(0.36); a.wait(1.2); a.tilt(-0.40, 0, 0.5); a.wait(1.3); a.tilt(0, 0, 0.35); a.blink(0.1); a.to({ rate: 0.32, breath: 1 }, 0, 0.5); a.wait(0.45);
  // Up, by way of a very long stretch.
  mark('rise'); a.wait(0.25); a.lookAt(null, { at: 0.3, speed: 5 }); a.ears(0, 0, 0.2, 0.4); a.stretch({ hold: 1.35 });
  a.lookAt(sound, { speed: 8 }); a.ears(0.14, 0.4); a.wait(0.55);
  mark('go'); const face = rad(125), spot = a.standFor(TOY, face);
  a.lookAt((t) => V(TOY.x, 0.30 * k, TOY.z), { at: 0.4, speed: 5, amount: 0.7 });
  a.trotTo([[lerp(BED.x, spot[0], 0.55) - 0.25 * k, lerp(BED.z, spot[1], 0.55)], spot], { speed: 2.15 * k, endHeading: face, startUp: 0.7 });
  // There it is.
  mark('found'); a.lookAt(TOY, { speed: 11 }); a.ears(0.22, 0.7); a.to({ tl: 0.9 }, 0, 0.3); a.wait(0.75); a.tilt(0.2, -0.45, 0.3); a.tilt(0, 0, 0.3);
  a.lookAt(null, { speed: 6 }); a.ears(0.05, 0.3); a.sniff(1.15); a.wag(0.7, 2.4, 0, 0.5); a.pickUp();
  a.ears(0.12, 0.2); a.lookAt(from(TOY, 200, 2.2 * k, 0.36 * k), { speed: 8 }); a.wag(1, 2.8); a.wait(1.15);     // got it. see?
  // Home again.
  mark('back'); a.wag(0.25, 2.2); a.lookAt(LENS, { at: 0.35, speed: 5, amount: 0.75 });
  a.trotTo([[TOY.x + 1.15 * k, TOY.z + 0.55 * k], [0.55 * k, -1.2 * k], [HOME.x, HOME.z]], { speed: 2.3 * k, endHeading: HOME.heading, startUp: 0.8, slowDown: 0.6 });
  mark('arrive'); a.wag(0.8, 2.5); a.lookAt(LENS, { speed: 8 }); a.wait(0.9);
  mark('squeak'); a.squeak({ hold: 0.17 }); a.wait(0.30); a.squeak({ hold: 0.09 }); a.wait(0.55); mark('letgo');                                    // listen to this. and this.
  a.lookAt(null, { speed: 9 }); a.drop(); mark('dropped');
  a.mouth(SHUT, 0, 0.1, 0.4); const dropped = V(HOME.x + Math.sin(HOME.heading) * 0.5 * k, 0.03, HOME.z + Math.cos(HOME.heading) * 0.5 * k);
  a.lookAt(dropped, { speed: 10 }); a.wait(0.35); a.lookAt(LENS, { speed: 9 }); a.ears(0.15, 0.4); a.wait(0.35);
  a.wag(0.5, 2.6); a.sit(); a.to({ tl: 2.3, tc: 0.5 }, -0.45, 0.6); a.wag(1.5, 2.9, 0, 0.4);
  mark('sat'); a.blink(0.5); a.wait(1.7); a.lookAt(dropped, { speed: 12 }); a.wait(0.6); a.lookAt(LENS, { speed: 11 }); a.wait(0.75);       // you. the toy. you.
  a.tilt(0.30, 0, 0.45); a.ears(0.25, 0.6); a.wait(1.5); a.tilt(0.04, 0, 0.5); a.ears(0.08, 0.1, 0.1, 0.4); a.pant(1, 0.35); a.wag(1.6, 3.1); a.blink(1.6); a.wait(3.9);
  mark('end');
  return { perf: a.record(a.t, { toy: TOY, facing: TOY_FACES }), at };
}

// ---- the shots ------------------------------------------------------------------
// Each shot: when it starts, and a camera as a function of u (0 to 1 through the shot), s (seconds in) and `now` (where he is).
// It returns the camera position, what it looks at and the lens. `soft` is how far the background falls out of focus.
function cut(at) {
  const bed = V(BED.x, 0, BED.z), nose = V(BED.x + Math.sin(BED.heading) * 0.55, 0, BED.z + Math.cos(BED.heading) * 0.55);
  // A thinner patch of grass between something and the lens: `d` metres out from p in direction `deg`.
  const thin = (p, deg, d, wide, long, flat = 0.7) => { const q = from(p, deg, d, 0); return [q.x, q.z, wide, long, rad(deg), flat]; };
  const nest = [[nose.x, nose.z, 0.40, 0.36, BED.heading, 0.42], thin(nose, 215, 0.45, 0.42, 0.5, 0.34)];
  return [
    { name: 'Asleep', start: 0, plant: bed, patches: nest, fill: 0.5, soft: 0.25, cam: (u) => ({ pos: from(bed, 222, lerp(3.5, 2.75, u), lerp(0.56, 0.46, u)), look: V(bed.x + 0.12, lerp(0.34, 0.27, u), bed.z - 0.1), fov: 27 }) },
    { name: 'An ear', start: at.face, plant: bed, patches: [...nest, thin(nose, 196, 0.42, 0.36, 0.42, 0.22)], fill: 0.6, soft: 0.95, cam: (u, s, n) => { const k = ease((s - 4.45) / 1.0), h = n.calm; return { pos: from(nose, 196, 1.12, lerp(0.40, 0.36, k)), look: V(h.x + 0.03, h.y - lerp(0.02, 0.03, k), h.z), fov: lerp(20, 25, k) }; } },
    { name: 'Listening', start: at.listen, plant: bed, patches: nest, fill: 0.35, soft: 0.5, cam: (u) => ({ pos: from(bed, 172, lerp(2.15, 1.95, u), 0.40), look: V(bed.x + 0.10, 0.34, bed.z - 0.3), fov: 21 }) },
    { name: 'The stretch', start: at.rise, plant: bed, patches: [...nest, thin(nose, 246, 0.5, 0.6, 0.7, 0.35)], fill: 0.5, soft: 0.3, cam: (u, s) => { const k = ease((s - 4.6) / 1.4); return { pos: from(bed, 243, 3.1, 0.42), look: V(bed.x + lerp(0.06, 0.32, k), 0.35, bed.z - lerp(0.12, 0.75, k)), fov: 28 }; } },
    { name: 'Trotting', start: at.go + 0.6, plant: V(0, 0, -0.9), fill: 0.45, soft: 0.3, cam: (u, s, n) => ({ pos: V(n.x - 2.4, 0.40, n.z - 0.85 + u * 0.35), look: V(n.x, 0.36, n.z - 0.14), fov: 29 }) },
    { name: 'The toy', start: at.found - 1.0, plant: TOY, patches: [thin(TOY, 216, 0.24, 0.17, 0.42, 0.68), thin(TOY, 216, 0.9, 0.4, 0.5, 0.45)], fill: 0.5, soft: 0.8, rack: at.found - 0.15,
      cam: (u, s) => { const k = ease((s - 0.5) / 1.6); return { pos: from(TOY, 216, lerp(1.15, 1.84, k), lerp(0.15, 0.24, k)), look: V(TOY.x - lerp(0.10, 0.17, k), lerp(0.13, 0.30, k), TOY.z + lerp(0.05, 0.11, k)), fov: 33 }; } },
    { name: 'Coming home', start: at.back + 0.45, plant: V(0.3, 0, 0.6), fill: 0.1, soft: 0.5, cam: (u, s, n) => ({ pos: V(LENS.x + 0.1, 0.28, LENS.z + 0.8), look: V(lerp(0.80, n.x, 0.25 + 0.72 * ease(u)), lerp(0.30, 0.36, ease(u)), lerp(-2, n.z, 0.8 * ease(u))), fov: lerp(15, 17, u) }) },
    { name: 'For you', start: at.arrive - 0.6, plant: V(HOME.x, 0, HOME.z), patches: [thin(HOME, 14, 0.62, 0.35, 0.35, 0.5)], fill: 0.1, soft: 0.35, cam: () => ({ pos: from(HOME, 40, 2.15, 0.44), look: V(HOME.x + 0.10, 0.31, HOME.z + 0.06), fov: 32 }) },
    { name: 'Squeak', start: at.squeak - 0.35, plant: V(HOME.x, 0, HOME.z), fill: 0.12, soft: 0.6, cam: (u, s, n) => ({ pos: from(HOME, 36, lerp(1.42, 1.34, u), 0.50), look: V(n.calm.x + 0.02, n.calm.y - 0.035, n.calm.z), fov: 24 }) },
    { name: 'All yours', start: at.letgo - 0.05, plant: V(HOME.x, 0, HOME.z), patches: [thin(HOME, 14, 0.62, 0.35, 0.35, 0.5)], fill: 0.1, soft: 0.35, cam: () => ({ pos: from(HOME, 40, 2.15, 0.44), look: V(HOME.x + 0.10, 0.31, HOME.z + 0.06), fov: 32 }) },
    { name: 'Well?', start: at.sat + 1.4, plant: V(HOME.x, 0, HOME.z), patches: [thin(HOME, 14, 0.62, 0.35, 0.35, 0.5)], fill: 0.12, soft: 0.7, cam: (u, s) => { const k = ease(s / 7.5); return { pos: LENS.clone().lerp(from(HOME, 15, 1.32, 0.53), k), look: V(HOME.x + 0.05, lerp(0.47, 0.52, k), HOME.z + 0.16), fov: lerp(25, 22, k) }; } },
  ];
}

export function createFilm(stage) {
  const k = SIZE, { crown } = DOG, { perf, at } = perform(k), shots = cut(at), duration = perf.seconds;
  shots.forEach((s, i) => { s.end = shots[i + 1]?.start ?? duration; s.index = i; s.patches = s.patches?.map(([x, z, wide, long, turn, flat]) => [x * k, z * k, wide * k, long * k, turn, flat]); });
  const tread = new Tread(stage.renderer, perf, [0, -k]), look = V(), head = V(), calm = V(), HEAD = stage.headRest;
  // No daisies through him where he sleeps or sits, nor right under the lens in "The toy".
  stage.field.pick([[...along(BED, 0.24), 0.40], [...along(BED, -0.20), 0.40], [...along(HOME, 0.05), 0.36], [-0.02, -4.78, 0.08]].map((c) => c.map((v) => v * k)));
  const shotAt = (t) => { let s = shots[0]; for (const q of shots) if (t >= q.start) s = q; return s; };
  const drift = (t, k) => Math.sin(t * 0.9 + k) * 0.5 + Math.sin(t * 1.7 + k * 2.1) * 0.3 + Math.sin(t * 2.9 + k * 3.7) * 0.2;
  let planted = null;
  // Shows the film at time t. The frame depends on t alone.
  function show(t) {
    t = Math.min(duration, Math.max(0, t));
    const shot = shotAt(t), s = t - shot.start, u = s / (shot.end - shot.start), now = perf.show(t, stage.pose), { camera } = stage;
    stage.setLight('morning'); stage.dog.share = 0.82; stage.followPose(now.root.heading);
    stage.pose.point(stage.headBone, HEAD, head);
    const c = shot.cam(u, s, { x: now.root.x / k, z: now.root.z / k, heading: now.root.heading, calm: perf.headAround(t, HEAD, 0.3, calm).divideScalar(k) });
    camera.position.copy(c.pos); look.copy(c.look); if (crown) { camera.position.sub(look).multiplyScalar(1 + crown).add(look); look.y += crown; }       // tilted up and drawn back, to keep his whole head in
    camera.position.multiplyScalar(k); look.multiplyScalar(k);
    const shake = 0.0022 * camera.position.distanceTo(look) * Math.tan(rad(c.fov / 2)) * 4;                                           // a hand on the camera
    look.x += drift(t, 1) * shake; look.y += drift(t, 5) * shake; look.z += drift(t, 9) * shake;
    // On screens narrower than the film was framed for, widen the lens so he still fits.
    const fit = Math.min(1, camera.aspect / 1.6); stage.setLens(2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(rad(c.fov / 2)) / Math.max(0.5, fit))));
    camera.lookAt(look); camera.updateMatrixWorld();
    if (planted !== shot) { planted = shot; stage.field.plantAt(shot.plant.x * k, shot.plant.z * k); }
    stage.toy.show(now.toy, stage.pose.rot[stage.headBone]); tread.update(t, now.toy, shot.patches);
    const f = shot.fill ?? 0; U.uFill.value.setRGB(0.62 * f, 0.52 * f, 0.42 * f);
    // Focus rides on his face. A shot with `rack` starts on the toy and pulls to him.
    const d = camera.position.distanceTo(head) - 0.03, pull = shot.rack ? ease((t - shot.rack) / 0.7) : 1;
    stage.post.blur = shot.soft ?? 0; stage.post.focus = lerp(camera.position.distanceTo(now.toy.pos), d, pull);
    stage.post.fade = Math.min(smoothstep(t, 0, 1.4), 1 - smoothstep(t, duration - 1.3, duration - 0.1));
    stage.render(t + 40);
    return shot;
  }
  // For the soundtrack: how close the camera is to him at time t, and which side of the frame he is on.
  const h0 = V(), right = V();
  function hear(t) {
    const shot = shotAt(t), s = t - shot.start, r = perf.root(t), x = r.x / k, z = r.z / k; h0.set(x + Math.sin(r.heading) * 0.2, 0.3, z + Math.cos(r.heading) * 0.2);
    const c = shot.cam(s / (shot.end - shot.start), s, { ...r, x, z, calm: h0 }), d = c.pos.distanceTo(h0); right.subVectors(c.look, c.pos).normalize().cross(V(0, 1, 0));
    return { near: 1.5 / (d * Math.tan(rad(c.fov / 2)) * 4), pan: Math.max(-1, Math.min(1, h0.clone().sub(c.pos).dot(right) / (d * 0.45))) };
  }
  // Puts the field back as the portrait expects it.
  function leave() { planted = null; stage.field.plantAt(0, 0); stage.toy.hide(); tread.off(); stage.post.fade = 1; stage.post.blur = 0; stage.dog.share = 1; U.uFill.value.setRGB(0, 0, 0); stage.setLight('day'); }
  return { shots, duration, hear, show, leave, shotAt, perf, at };
}
