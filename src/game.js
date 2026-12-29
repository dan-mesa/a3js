// The game: run him about the endless meadow. Keys or fingers in, runner.js for him, world.js for the land, and a camera that keeps up.
import * as THREE from 'three';
import { U } from './shared.js';
import { FUR, RIG } from './rig.js';
import { Press, spring } from './tread.js';
import { Runner, DT } from './runner.js';
import { createWorld } from './world.js';
import { height, slope, origin, centreOn, deep, TALL } from './terrain.js';
import { Parting } from './parting.js';
import { createTouch } from './touch.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), ease = (rate, dt) => 1 - Math.exp(-rate * dt);
const START = { x: 0, z: 0, heading: 3.35 };                      // facing down the longest open view, the sun over his shoulder
// How much is drawn on a phone, heaviest first: pixels, the share of the grass, the share of his coat, and what a frame costs beside the first.
// Phones are held back by the number of blades far more than by pixels.
const LIGHTER = [
  { pixels: 1.30e6, grass: 0.80, coat: 0.38, cost: 1 },
  { pixels: 1.10e6, grass: 0.56, coat: 0.34, cost: 0.83 },
  { pixels: 0.90e6, grass: 0.38, coat: 0.30, cost: 0.71 },
  { pixels: 0.70e6, grass: 0.25, coat: 0.26, cost: 0.62 },
  { pixels: 0.50e6, grass: 0.16, coat: 0.22, cost: 0.56 },
], AIM_MS = 11;   // of the 16.7 a frame may take; running in tall grass needs the rest
const KEYS = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'jump' };

const HANDHELD = '(hover: none) and (pointer: coarse)';
export function createGame(stage) {
  const { camera, renderer } = stage, world = createWorld(renderer); world.group.visible = false; stage.scene.add(world.group);
  const him = new Runner({ ground: height, slope, block: (x, z, r) => world.trees.block(x, z, r), deep }), press = new Press(renderer), parting = new Parting(renderer);
  const down = new Set(), mouse = { x: 0, y: 0 }; let leap = false, late = 0, sun = 1, time = 0;
  const view = { yaw: START.heading, dist: 2.7, y: 0, lift: 0, turn: 0, tip: 0, idle: 9, dragging: false, fov: 40, deep: 0 }, look = new THREE.Vector3(), eye = new THREE.Vector3(), at = new THREE.Vector3();
  const game = { him, world, view, started: false, onStart: null, level: null, levels: LIGHTER, lighten: (level) => lighten(level) };

  function begin() { him.place(START.x, START.z, START.heading); Object.assign(view, { yaw: START.heading, dist: 2.7, y: height(START.x, START.z), lift: 0, turn: 0, tip: 0, idle: 9, fov: 40 }); down.clear(); late = 0; touch.clear(); game.started = false; parting.off(); }
  game.enter = () => {
    begin(); stage.field.visible = false; stage.toy.hide(); world.group.visible = true; stage.setLight('day');
    stage.dog.far = 0.42; stage.post.blur = 0; stage.post.fade = 1; U.uFill.value.setRGB(0, 0, 0); if (matchMedia(HANDHELD).matches) lighten(game.level ?? 1); game.draw(0);
    parting.step(DT, him, 1); parting.off();                                       // so the GPU has it ready before he reaches tall grass
    if (game.level !== null && !game.timed) { game.timed = true; const ms = stage.timeFrame(() => game.draw(0)) / LIGHTER[game.level].cost, fits = LIGHTER.findIndex((l) => ms * l.cost < AIM_MS); lighten(fits < 0 ? LIGHTER.length - 1 : fits); game.draw(0); }
  };
  // On a phone: draws less, by one of the levels above. The page is black while the first is chosen; later steps, taken if frames come late, ease in.
  let thin = 1;
  function lighten(level) { const l = LIGHTER[game.level = level]; stage.spend(l.pixels); stage.dog.far = l.coat; stage.pace.slower = slower; if (!game.started) world.thin(thin = l.grass); }
  function slower(ms) {
    const last = LIGHTER.length - 1; if (game.level < last) { lighten(Math.min(last, game.level + (ms > 28 ? 2 : 1))); return true; }
    if (ms > 31 && ms < 36 && stage.pace.target < 20) { stage.pace.target = 1000 / 30; lighten(2); return true; }     // as light as can be and still 30 a second: the phone itself is holding it there, to save its battery
    return false;
  }
  // Puts everything back as the portrait and the film expect it.
  game.leave = () => { world.group.visible = false; stage.field.visible = true; stage.dog.far = 1; stage.light.onDog = 1; U.uDogShade.value = 1; if (game.level !== null) { stage.pace.slower = null; stage.spend(); } FUR.uTilt.value.set(0, 0); RIG.uDeep.value.set(0, 0); press.off(); parting.off(); down.clear(); };

  // ---- what the player is asking for --------------------------------------------
  game.key = (code, on) => {
    const k = KEYS[code]; if (!k) return false;
    if (on) { if (k === 'jump' && !down.has(k)) leap = true; down.add(k); } else down.delete(k);
    return true;
  };
  game.release = () => { down.clear(); touch.clear(); view.dragging = false; };
  game.leap = () => { leap = true; };
  const turnView = (dx, dy) => { view.turn = wrap(view.turn - dx * 0.006); view.tip = clamp(view.tip + dy * 0.004, -0.22, 0.7); view.idle = 0; }, touch = createTouch({ leap: game.leap, look: turnView });
  // A mouse drag looks around him. Fingers steer, look and jump: see touch.js.
  game.pointer = (type, e) => {
    if (e.pointerType === 'touch') return touch[type](e);
    if (type === 'down') { view.dragging = true; mouse.x = e.clientX; mouse.y = e.clientY; }
    else if (type === 'move' && view.dragging) { turnView(e.clientX - mouse.x, e.clientY - mouse.y); mouse.x = e.clientX; mouse.y = e.clientY; }
    else if (type !== 'move') view.dragging = false;
  };
  function asked() {
    const jump = leap, steered = touch.read(); leap = false; if (steered) return { ...steered, jump };
    const back = down.has('down'); return { forward: down.has('up') && !back ? 1 : 0, back, turn: (down.has('left') ? 1 : 0) - (down.has('right') ? 1 : 0), jump };
  }

  // ---- time -------------------------------------------------------------------------
  // Moves the world on by dt seconds. `input` replaces the keys, for testing.
  game.update = (dt, input) => {
    him.events.length = 0; late = Math.min(late + dt, 0.12); time += dt; let ask = input ?? null;
    while (late >= DT - 1e-6) {
      ask = input ?? asked(); if (!game.started && (ask.forward || ask.back || ask.turn || ask.jump)) { game.started = true; game.onStart?.(); }
      him.step({ ...ask, eye }); late -= DT; if (input) input = { ...input, jump: false };
    }
    parting.step(dt, him, him.deep); follow(dt);
    if (game.level !== null && thin !== LIGHTER[game.level].grass) { const to = LIGHTER[game.level].grass; world.thin(thin = to < thin ? Math.max(to, thin - dt * 0.25) : Math.min(to, thin + dt * 0.25)); }
  };
  function follow(dt) {
    const n = him.show(clamp(late / DT, 0, 1), stage.pose, origin), sp = Math.abs(n.speed), fast = smoothstep(sp, 1, 7);
    view.idle = view.dragging || touch.looking ? 0 : view.idle + dt;
    view.yaw += wrap(n.heading - view.yaw) * ease(lerp(n.speed < -0.1 ? 0.4 : 1.7, 3.6, fast), dt);
    if (sp > 0.4 && view.idle > 0.9) { view.turn *= Math.exp(-dt * 1.8); view.tip *= Math.exp(-dt * 1.8); }        // swings back behind him once he sets off
    view.dist += (lerp(2.5, 3.15, fast) - view.dist) * ease(1.5, dt); view.fov += (lerp(40, 50, fast) - view.fov) * ease(1.5, dt);
    view.y += (n.ground - view.y) * ease(lerp(6, 10, fast), dt); view.lift += (n.high - view.lift) * ease(7, dt); view.deep += (him.deep - view.deep) * ease(1.2, dt);
  }

  // ---- drawing -------------------------------------------------------------------------
  game.draw = (t = time) => {
    if (centreOn(him.x, him.z)) press.off();                                      // the drawing origin has hopped after him; nothing seen should change
    parting.show();
    const n = him.show(clamp(late / DT, 0, 1), stage.pose, origin), ox = origin.x, oz = origin.z, mid = -0.08, cx = n.x + Math.sin(n.heading) * mid, cz = n.z + Math.cos(n.heading) * mid;
    const yaw = view.yaw + view.turn, tip = 0.245 + view.tip + 0.26 * view.deep, narrow = clamp((1.15 - camera.aspect) / 0.65, 0, 1), d = (view.dist + 0.45 * view.deep) * (1 + 0.12 * narrow); // over tall grass it looks down on him from higher and farther back
    at.set(cx, view.y + 0.46 + view.lift * 0.55, cz); eye.set(at.x - Math.sin(yaw) * Math.cos(tip) * d, at.y + Math.sin(tip) * d, at.z - Math.cos(yaw) * Math.cos(tip) * d);
    eye.y = Math.max(eye.y, height(eye.x, eye.z) + 0.34 + (TALL - 0.05) * deep(eye.x, eye.z));
    camera.position.set(eye.x - ox, eye.y, eye.z - oz); const ahead = 0.9 * (1 - Math.min(1, Math.abs(view.turn)));
    look.set(at.x + Math.sin(yaw) * ahead - ox, at.y + 0.10 + 0.08 * view.deep, at.z + Math.cos(yaw) * ahead - oz); stage.setLens(view.fov + 5 * view.deep + 15 * narrow); camera.lookAt(look); camera.updateMatrixWorld();   // held upright, a phone needs a wider lens to see the land around him
    stage.followPose(n.heading, (x, z) => height(x + ox, z + oz), { x: n.tiltX, z: n.tiltZ });
    RIG.uDeep.value.set(n.ground + TALL * him.deep, TALL * him.deep);
    U.uDogShade.value = 1 - 0.85 * smoothstep(n.high, 0, 0.8);
    sun += (world.trees.sunAt(cx, cz) - sun) * 0.25; stage.light.onDog = sun;
    // Grass: his footprints, and the tips each moving foot pushes ahead of it.
    press.begin(cx, cz);
    for (const p of him.prints) { const k = clamp((him.t - p.at + 0.04) / 0.06, 0, 1) * (p.left === null ? 1 : spring(him.t - p.left)); if (Math.abs(k) > 0.03 && Math.abs(p.x - cx) < 7 && Math.abs(p.z - cz) < 7) press.add(p.x + Math.sin(p.yaw) * 0.012, p.z + Math.cos(p.yaw) * 0.012, 0.058, 0.076, p.yaw, 0.85 * k); }
    if (n.high < 0.12) for (const L of him.legs) if (!L.down) { const s = clamp(Math.abs(n.speed) / 2, 0.15, 1), f = Math.sign(n.speed || 1); press.add(L.pos.x, L.pos.z, 0.08, 0.13, n.heading, 0.2 * s, Math.sin(n.heading) * 0.8 * s * f, Math.cos(n.heading) * 0.8 * s * f); }
    if (n.seat > 0.05) press.add(n.x - Math.sin(n.heading) * 0.2, n.z - Math.cos(n.heading) * 0.2, 0.25, 0.30, n.heading, 0.7 * n.seat);
    press.draw(origin); world.update(cx, cz, camera, n.y + 0.45); stage.render(t + 40);
    return n;
  };
  return game;
}
