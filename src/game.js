// The game: run him about the endless meadow. Keys or fingers in, runner.js for him, world.js for the land, and a camera that keeps up.
import * as THREE from 'three';
import { U } from './shared.js';
import { FUR, RIG } from './rig.js';
import { Press, spring } from './tread.js';
import { Runner, DT, PACE } from './runner.js';
import { createWorld } from './world.js';
import { height, waves, slope, origin, centreOn, deep, TALL } from './terrain.js';
import { Parting } from './parting.js';
import { createTouch } from './touch.js';
import { GAMES } from './games.js';
import { LOG, OPEN, nearest, within, spot, walls, light } from './hollow.js';
import { createLogs, SHOWN } from './log.js';
import { rosette } from './prizes.js';
import { Warren } from './warren.js';
import { createRabbits } from './rabbits.js';
import { note } from './finds.js';
import { Bury } from './bury.js';
import { STOPS, hour } from './hours.js';
import { createTreasure } from './treasure.js';
import { createCrags } from './crag.js';
import { createBrook } from './brook.js';
import { createSpray, WATER, GRASS, DUST, HAY } from './spray.js';
import { covered, inVale } from './vale.js';
import { stop, floorAt, under, over, water } from './stones.js';
import { Flutter, createFlutter } from './flutter.js';
import { atlas } from './atlas.js';
import { settings } from './settings.js';
import { SIZE } from './anatomy.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), ease = (rate, dt) => 1 - Math.exp(-rate * dt);
// How much is drawn on a phone, heaviest first: pixels, the share of the grass, the share of his coat, and what a frame costs beside the first.
// Phones are held back by the number of blades far more than by pixels.
const LIGHTER = [
  { pixels: 1.30e6, grass: 0.80, coat: 0.38, cost: 1 },
  { pixels: 1.10e6, grass: 0.56, coat: 0.34, cost: 0.83 },
  { pixels: 0.90e6, grass: 0.38, coat: 0.30, cost: 0.71 },
  { pixels: 0.70e6, grass: 0.25, coat: 0.26, cost: 0.62 },
  { pixels: 0.50e6, grass: 0.16, coat: 0.22, cost: 0.56 },
], AIM_MS = 11;   // of the 16.7 a frame may take; running in tall grass needs the rest
const KEYS = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'jump', ShiftLeft: 'dash', ShiftRight: 'dash' };

// The logs to draw from a place, nearest first: the nearest two, and any whose kite is near enough to choose between. The circle he sets out from is 100 metres across.
const INSIGHT = 130, logsBy = (x, z) => nearest(x, z, SHOWN).filter((n, i) => i < 2 || n.d < INSIGHT).map((n) => n.h);
const HANDHELD = '(hover: none) and (pointer: coarse)';
export function createGame(stage) {
  const { camera, renderer } = stage, world = createWorld(renderer), trees = (x, z, r) => world.trees.block(x, z, r); world.group.visible = false; stage.scene.add(world.group);
  let lying = logsBy(OPEN.x, OPEN.z), came = { h: lying[0], to: 1 }, pass = null, armed = true, call = 3, logs = null, rabbits = null, treasure = null, crags = null, brook = null, spray = null, wings = null;      // the hollow logs near him, the one he last went in by, and what is happening if he is in one
  let play = null, scene = null, kind = null; const made = {};                    // the game he is at, if any (games.js): its rules, how it is drawn, and its entry in GAMES
  const plain = (x, z, r) => { let out = trees(x, z, r); for (const h of lying) { const w = walls(h, x, z, r); if (w && (!out || w.gap > out.gap)) out = w; } return out; };
  // In the open meadow there are things to climb as well, which stop only what is lower than they are. A game keeps him on plain ground.
  const block = (x, z, r, y = height(x, z)) => { if (play) return play.block(x, z, r, true); const a = plain(x, z, r), b = stop(x, z, r, y); return a && b ? (a.gap > b.gap ? a : b) : a ?? b; };
  // Rabbits do not swim: water turns them back up the bank.
  const dry = (x, z, r) => { const hit = block(x, z, r); if (hit || !inVale(x, z) || water(x, z, height(x, z) + 0.06) === null) return hit; const g = slope(x, z, 1), l = Math.hypot(g.x, g.z) || 1; return { gap: 0.12, x: g.x / l, z: g.z / l }; };
  const warren = new Warren({ block: dry }), bury = new Bury(), flutter = new Flutter();                         // the rabbits of the open meadow, what is buried there, and its butterflies
  const him = new Runner({ ground: (x, z, y) => (play ? height(x, z) : floorAt(x, z, y)), slope, block, deep, stand: (x, z, y) => (play ? null : under(x, z, y)), water: (x, z, g) => (play ? null : water(x, z, g)) }), press = new Press(renderer), parting = new Parting(renderer);
  const down = new Set(), mouse = { x: 0, y: 0 }; let leap = false, late = 0, sun = 1, time = 0, mapped = 0;
  const view = { yaw: OPEN.heading, dist: 2.7, y: 0, lift: 0, turn: 0, tip: 0, idle: 9, dragging: false, fov: 40, deep: 0, wide: 0, up: 0, peek: 0, stand: 0, near: 1, rise: 0, lull: 0, jolt: 0, jolting: 0 }, look = new THREE.Vector3(), eye = new THREE.Vector3(), at = new THREE.Vector3();
  const game = { him, world, view, warren, bury, flutter, events: [], glow: 0, minutes: STOPS.find((s) => s.name === new URLSearchParams(location.search).get('hour'))?.at ?? 0, get play() { return play; }, get kind() { return kind; }, started: false, onStart: null, onPass: null, asking: false, hollow: 0, get night() { return hour(game.minutes).night; }, get logs() { return lying; }, get passing() { return !!pass; }, level: null, levels: LIGHTER, lighten: (level) => lighten(level) };

  function settle(heading) { Object.assign(view, { yaw: heading, dist: 2.7, y: him.Y, stand: him.Y, near: 1, rise: 0, lull: 0, jolt: 0, jolting: 0, wide: 0, lift: 0, turn: 0, tip: 0, idle: 9, fov: 40 }); late = 0; game.started = false; parting.off(); }
  function begin(at = OPEN) { pass = null; armed = true; came = { h: nearest(at.x, at.z)[0].h, to: 1 }; him.place(at.x, at.z, at.heading); warren.clear(); flutter.clear(); bury.clear(him); settle(at.heading); down.clear(); touch.clear(); }

  // ---- through the hollow log -------------------------------------------------------
  // He is led through: a body's length in, he trots on into the dark by himself while the lens stays outside. When the page is black, the other
  // place is set out and he comes out of a log there. `to` is which way along the log he is going, 1 or -1. Whatever keys are held stay held.
  function emerge(h, to) {
    lying = [h]; const at = spot(h, -to * 0.55), heading = h.heading + (to < 0 ? Math.PI : 0); him.place(at.x, at.z, heading); him.held = 1.4;
    for (let i = 0; i < 50; i++) him.step({ forward: 1, most: 2.6 }); him.events.length = 0; settle(heading); pass = { h, to, out: true }; armed = false;
  }
  // The logs at a game, nearest first. Only the first is lit, so the one he came by gives way to another sooner.
  const around = (all) => (all.length < 2 ? all : [...all].sort((a, b) => Math.hypot(a.x - him.x, a.z - him.z) - Math.hypot(b.x - him.x, b.z - him.z) + (a === play.way ? 8 : 0) - (b === play.way ? 8 : 0)));
  function mindLog() {
    const h = pass?.h ?? play?.way ?? lying[0], { along, across } = within(h, him.x, him.z);
    if (pass) { if (pass.out && along * pass.to > LOG.half + 2.1) pass = null; else if (!pass.out) pass.told ||= game.onPass?.(play ? null : h.game) ?? false; return; }
    if (Math.abs(across) > 1.1 || Math.abs(along) > LOG.half) { armed = true; return; }
    const to = along < 0 ? 1 : -1; if (!armed || Math.abs(along) > LOG.half - 0.7 || Math.cos(him.heading - h.heading) * to < 0.4) return;
    armed = false; if (play?.busy) return void game.events.push({ type: 'shut' });    // in the middle of a round it is only a log, so that nothing is lost by running through it
    pass = { h, to, out: false, told: false, eye: eye.clone() }; if (!play) came = { h, to }; game.events.push({ type: 'through', into: !play });
  }
  // Down the middle of it.
  function led() {
    const { h, to, out } = pass, side = within(h, him.x, him.z).across * to, way = h.heading + (to < 0 ? Math.PI : 0) - clamp(side * 0.8, -0.5, 0.5); him.held = Math.max(him.held, 1.4);
    return { forward: 1, turn: clamp(wrap(way - him.heading) * 3, -1, 1), limit: out ? 2.6 : 3.2 };
  }
  // A game starts and ends while the page is black. Afterwards he comes back out of the log he went in by, the way he came. Each is built the first time he goes to it.
  game.begin = (name) => {
    if (came.h.game !== name) came = { h: nearest(OPEN.x, OPEN.z, 1, name)[0].h, to: 1 };      // opened by its address: he leaves by the log he would have come by
    clear(); kind = GAMES[name]; if (!made[name]) { const rules = new kind.Rules({ block: trees }), drawn = kind.scenery(renderer, rules); world.group.add(drawn); made[name] = { rules, drawn }; }
    play = made[name].rules; scene = made[name].drawn; play.begin(); rabbits.hide(); treasure.hide(); spray.clear(); wings.visible = false; bury.clear(him); scene.hide(); scene.visible = true; game.glow = 0; emerge(play.way, 1);
  };
  game.end = () => { clear(); warren.clear(); flutter.clear(); bury.clear(him); rabbits.visible = treasure.visible = true; emerge(came.h, -came.to); game.started = true; };
  function clear() { play?.end(); scene?.hide(); play = scene = kind = null; }
  game.enter = () => {
    if (!logs) { logs = createLogs(matchMedia(HANDHELD).matches, rosette); world.group.add(logs); rabbits = createRabbits(renderer); treasure = createTreasure(); crags = createCrags(); brook = createBrook(); spray = createSpray(); wings = createFlutter(); world.group.add(rabbits, treasure, crags, brook, spray, wings); } begin(); rabbits.visible = treasure.visible = true; lying = logsBy(him.x, him.z); stage.field.visible = false; stage.toy.hide(); world.group.visible = true; shine();
    stage.dog.far = 0.42; stage.post.blur = 0; stage.post.fade = 1; U.uFill.value.setRGB(0, 0, 0); if (matchMedia(HANDHELD).matches) lighten(game.level ?? 1); game.draw(0); treasure.ready(true); rabbits.ready(() => stage.render(0)); treasure.ready(false);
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
  game.leave = () => { clear(); stage.setLight('day'); rabbits.hide(); treasure.hide(); pass = null; world.group.visible = false; stage.field.visible = true; stage.dog.far = 1; stage.light.onDog = 1; U.uDogShade.value = 1; if (game.level !== null) { stage.pace.slower = null; stage.spend(); } FUR.uTilt.value.set(0, 0); RIG.uDeep.value.set(0, 0); RIG.uWet.value.set(-9, 0); press.off(); parting.off(); down.clear(); };

  // ---- what the player is asking for --------------------------------------------
  game.key = (code, on) => {
    const k = KEYS[code]; if (!k) return false;
    if (on) { if (k === 'jump' && !down.has(k)) leap = true; down.add(k); } else down.delete(k);
    return true;
  };
  game.release = () => { pressed = false; down.clear(); touch.clear(); view.dragging = false; };
  // The button on the screen: held down, he goes higher, as with the key. A tap elsewhere is a jump of middling height.
  let pressed = false, lifting = 0; game.leap = (on) => { if (on === false) { pressed = false; return; } leap = true; if (on) pressed = true; else lifting = 0.13; };
  let pad = null; game.hold = (ask) => { pad = ask; };                            // a controller (pad.js) steers as a thumb does
  const turnView = (dx, dy) => { dx *= settings.look; dy *= settings.look; view.turn = wrap(view.turn - dx * 0.006); view.tip = clamp(view.tip + dy * 0.004, -0.22, 0.7); view.idle = 0; }, touch = createTouch({ leap: game.leap, look: (dx, dy) => turnView(dx * 0.7, dy * 0.7) });
  game.look = turnView;
  // A mouse drag looks around him. Fingers steer, look and jump: see touch.js.
  game.pointer = (type, e) => {
    if (e.pointerType === 'touch') return touch[type](e);
    if (type === 'down') { view.dragging = true; mouse.x = e.clientX; mouse.y = e.clientY; }
    else if (type === 'move' && view.dragging) { turnView(e.clientX - mouse.x, e.clientY - mouse.y); mouse.x = e.clientX; mouse.y = e.clientY; }
    else if (type !== 'move') view.dragging = false;
  };
  function asked() {
    const jump = leap, steered = pad ?? touch.read(kind?.tight ? 1 : innerHeight > innerWidth ? 0.7 : 0.85); leap = false; touch.fast(!!(steered && (play ? kind.rim && steered.dash : steered.sprint)));        // held upright a phone sees a narrower slice of the land, which swings by sooner
    const hold = !play && (pressed || (lifting -= DT) > 0); if (steered) return { ...steered, sprint: !play && steered.sprint, jump, hold };
    const back = down.has('down'); return { forward: down.has('up') && !back ? 1 : 0, back, turn: (down.has('left') ? 1 : 0) - (down.has('right') ? 1 : 0), jump, hold: hold || (!play && down.has('jump')), dash: down.has('dash'), sprint: !play && down.has('dash') };      // in the meadow shift is a sprint; in a game it means what the game says
  }

  // ---- time -------------------------------------------------------------------------
  // Moves the world on by dt seconds. `input` replaces the keys, for testing.
  game.update = (dt, input) => {
    him.events.length = 0; game.events = []; if (play) play.events.length = 0; late = Math.min(late + dt, 0.12); time += dt; if (!play && game.started) game.minutes += dt / 60; lying = play ? around(play.logs) : pass ? [pass.h, ...logsBy(him.x, him.z).filter((h) => h !== pass.h)].slice(0, SHOWN) : logsBy(him.x, him.z);
    while (late >= DT - 1e-6) {
      let ask = input ?? asked(); mindLog(); game.asking = !pass && !!(ask.forward || ask.back || ask.turn || ask.jump); if (!game.started && game.asking) { game.started = true; if (play) play.running = true; game.onStart?.(); }
      if (pass) ask = led(); else if (!play) { if (bury.busy) ask = {}; else if (!ask.turn && ask.forward) ask = { ...ask, turn: bury.steer(him) }; ask.limit = bury.pace(him, ask.sprint); }
      if (play) play.dash = !!ask.dash; him.step({ ...ask, eye, most: Math.min(ask.limit ?? Infinity, play?.pace(him) ?? Infinity) }); play?.step(him); if (!play) { warren.step(him); if (!pass) bury.step(him); } late -= DT; if (input) input = { ...input, jump: false };
    }
    if (play) for (const e of play.events) { if (e.type === 'home' || e.type === 'done') game.glow = 1; scene.cheer(e, time + 40); }
    if (!play && (call -= dt) < 0) { const h = lying[0]; call = 4 + Math.random() * 6; if (Math.hypot(h.x - him.x, h.z - him.z) < 80) game.events.push({ ...GAMES[h.game].call(), x: h.x, z: h.z }); }    // what is at the other end can be heard
    if (play) game.events.push(...play.events); else { for (const e of warren.events) { if (e.type === 'caught') { note('rabbits', e.coat); him.bark(0.9); } rabbits.cheer(e, time + 40); } game.events.push(...warren.events); warren.events.length = 0;
      flutter.step(him, dt); game.events.push(...flutter.events); flutter.events.length = 0; if ((mapped -= dt) < 0) { mapped = 0.3; const p = pass ? null : atlas.step(him.x, him.z); if (p) game.events.push({ type: 'place', name: p.name, x: him.x, y: him.Y, z: him.z }); }
      for (const e of bury.events) treasure.cheer(e, time + 40); game.events.push(...bury.events); bury.events.length = 0; }
    game.glow *= Math.exp(-dt * 1.6); parting.step(dt, him, him.deep); follow(dt); if (!play) kickUp(dt);
    if (game.level !== null && thin !== LIGHTER[game.level].grass) { const to = LIGHTER[game.level].grass; world.thin(thin = to < thin ? Math.max(to, thin - dt * 0.25) : Math.min(to, thin + dt * 0.25)); }
  };
  function follow(dt) {
    const n = him.show(clamp(late / DT, 0, 1), stage.pose, origin), sp = Math.abs(n.speed), fast = smoothstep(sp, 1, 7), flat = smoothstep(sp, PACE.run, PACE.sprint);
    view.idle = view.dragging || touch.looking ? 0 : view.idle + dt; if (pass) { view.turn *= Math.exp(-dt * 4); view.tip *= Math.exp(-dt * 4); } else if ((play ?? bury).face && sp < 0.4 && view.idle > 0.5) view.turn += wrap((play ?? bury).face - view.turn) * ease(1.6, dt);      // a game may bring the lens round to look at him
    view.yaw += wrap(n.heading - view.yaw) * ease(lerp(n.speed < -0.1 ? 0.4 : 1.7, 3.6, fast), dt);
    if (sp > 0.4 && view.idle > 0.9) { view.turn *= Math.exp(-dt * 1.8); view.tip *= Math.exp(-dt * 1.8); }        // swings back behind him once he sets off
    view.dist += (lerp(2.5, 3.15, fast) + 0.35 * flat - view.dist) * ease(1.5, dt); view.fov += (lerp(40, 50, fast) + 8 * flat - view.fov) * ease(1.5, dt);
    // The lens rides with the ground he last stood on, and goes only part of the way up with a jump; if he drops below that it goes down with him. A hard landing jolts it.
    if (!him.air) view.stand = n.y; const ride = him.air && n.y > view.stand ? view.stand + (n.y - view.stand) * 0.55 : n.y; view.y += (ride - view.y) * ease(him.air ? 7 : lerp(6, 10, fast), dt);
    for (const e of him.events) if (e.type === 'land' && him.hard > 3.2 && !settings.steady) view.jolting -= Math.min(0.9, (him.hard - 3.2) * 0.16); view.jolting += (-view.jolt * 260 - view.jolting * 19) * Math.min(dt, 0.03); view.jolt += view.jolting * Math.min(dt, 0.03);
    // Left alone to sit, he is looked at from the front after a while: the lens drifts round him, and back again as soon as he is wanted.
    view.lull = !play && !bury.busy && !settings.steady && him.seat > 0.9 && view.idle > 6 && !game.asking ? Math.min(1, view.lull + dt / 22) : view.lull * Math.exp(-dt * (sp > 0.3 || game.asking ? 3.2 : 0.8)); view.deep += (him.deep - view.deep) * ease(1.2, dt); view.wide += ((kind?.wide ?? 0) - view.wide) * ease(1, dt); view.up += ((kind?.up ?? 0) * (play?.sky ?? 1) - view.up) * ease(1.5, dt); view.peek += ((play?.peek ?? 0) - view.peek) * ease(5, dt);      // `peek` lifts the lens to look over the grass, and `up` tips the lens towards the sky
  }

  // Keeps rocks, walls and banks from coming between the lens and him: it looks over a low thing, and comes in close in front of a high one.
  let seenAt = 0; function clearView() {
    const dt = Math.min(0.05, Math.max(0, time - seenAt)), first = time === 0; seenAt = time; let lift = 0, near = 1; const wet = inVale(eye.x, eye.z) ? water(eye.x, eye.z, height(eye.x, eye.z)) : null;
    for (let i = 1; i <= 9; i++) { const t = i / 9, x = lerp(at.x, eye.x, t), z = lerp(at.z, eye.z, t), y = lerp(at.y, eye.y, t), top = Math.max(height(x, z) + 0.12, over(x, z) + 0.20), need = (top - y) / Math.max(t, 0.3); if (need <= 0) continue; if (need > 0.75 && t > 0.2) { near = Math.min(near, t - 0.12); break; } lift = Math.max(lift, need); }
    near = Math.max(0.34, near); view.near += (near - view.near) * (first ? 1 : ease(near < view.near ? 16 : 1.8, dt)); view.rise += (lift - view.rise) * (first ? 1 : ease(lift > view.rise ? 11 : 2.2, dt)); eye.lerpVectors(at, eye, view.near); eye.y += view.rise; if (wet !== null) eye.y = Math.max(eye.y, wet + 0.35);
  }
  // What he throws up as he goes, and the rings he leaves on the water.
  function kickUp(dt) {
    const s = Math.sin(him.heading), c = Math.cos(him.heading), v = him.v, level = him.wade > 0 || him.swim > 0 ? water(him.x, him.z, height(him.x, him.z)) : null, paint = (e) => (him.on ? (him.on.tone === 3 ? HAY : DUST) : inVale(e.x, e.z) && covered(e.x, e.z, waves) > 0.45 ? DUST : GRASS), on = (e) => (him.on ? him.Y : height(e.x, e.z)) + 0.02;
    for (const e of him.events) {
      if (e.type === 'step' && him.on && him.on.tone !== 3) e.stone = true;
      const wet = (e.type === 'step' || e.type === 'splash' || e.type === 'land') ? water(e.x, e.z, height(e.x, e.z) + 0.02) : null;
      if (e.type === 'splash') { const y = wet ?? him.Y + 0.2, k = e.gain; spray.fling(WATER, 46 * k, e.x + s * 0.1, y, e.z + c * 0.1, { out: 1.3 * k, up: 2.9 * k, wide: 0.22, vx: s * v * 0.35, vz: c * v * 0.35, floor: y - 0.03 }); brook.ring(e.x, e.z, time + 40, 1); brook.ring(e.x + s * 0.2, e.z + c * 0.2, time + 40.12, 0.7); }
      else if (e.type === 'step' && wet !== null) { const k = clamp(Math.abs(v) / 6, 0.12, 1); if (him.swim < 0.5) { spray.fling(WATER, 3 + 16 * k, e.x, wet, e.z, { out: 0.5 + 0.9 * k, up: 0.8 + 2.0 * k, wide: 0.05, vx: s * v * 0.4, vz: c * v * 0.4, floor: wet - 0.03 }); e.wet = 1; } else e.wet = 0.35; brook.ring(e.x, e.z, time + 40, 0.25 + 0.4 * k); }
      else if (e.type === 'step' && Math.abs(v) > 6.5 && Math.random() < 0.75) spray.fling(paint(e), paint(e) === DUST ? 1 : 2, e.x, on(e), e.z, { out: 0.4, up: 1.7, wide: 0.05, vx: -s * 1.2, vz: -c * 1.2, floor: on(e) - 0.05 });
      else if (e.type === 'land' || e.type === 'leap') { const k = e.type === 'land' ? clamp((him.hard ?? 3) / 4, 0.5, 2) : 0.5, p = paint(e); spray.fling(p, (p === DUST ? 5 : 9) * k, e.x, on(e), e.z, { out: 1.0 * k, up: p === DUST ? 0.4 : 1.6 * k, wide: 0.2, vx: s * v * 0.2, vz: c * v * 0.2, floor: on(e) - 0.05 }); }
      else if (e.type === 'scrabble') spray.fling(him.air && him.water?.(e.x, e.z, him.Y) ? WATER : DUST, 6, e.x + s * 0.45, him.Y + 0.25, e.z + c * 0.45, { out: 0.5, up: 0.3, wide: 0.15 });
      else if (e.type === 'bounce') spray.fling(HAY, 22 * e.gain, e.x, him.Y + 0.05, e.z, { out: 1.6, up: 2.6, wide: 0.3, floor: him.Y - 1.3 });
    }
    if (him.shake > 0.12 && him.shake < 1.15) { const n = 3 + Math.random() * 4; spray.fling(WATER, n, him.x - s * 0.14, him.Y + 0.34 * SIZE, him.z - c * 0.14, { out: 2.6, up: 1.5, wide: 0.22, high: 0.2, floor: him.Y }); }
    spray.step(dt); brook.place(him.swim);
  }

  // ---- drawing -------------------------------------------------------------------------
  // It is the same hour throughout a game as when he went in. A phone makes do with a coarser sky.
  const shine = () => stage.setHour(game.minutes, matchMedia(HANDHELD).matches ? 512 : 1024);
  game.draw = (t = time) => {
    shine();
    if (centreOn(him.x, him.z)) press.off();                                      // the drawing origin has hopped after him; nothing seen should change
    parting.show();
    const n = him.show(clamp(late / DT, 0, 1), stage.pose, origin), ox = origin.x, oz = origin.z, mid = -0.08 * SIZE, cx = n.x + Math.sin(n.heading) * mid, cz = n.z + Math.cos(n.heading) * mid;
    const yaw = view.yaw + view.turn + 2.5 * smoothstep(view.lull, 0, 1), tip = 0.245 + view.tip + 0.26 * view.deep + 0.05 * view.wide - 0.10 * view.up + 0.20 * view.peek, narrow = clamp((1.15 - camera.aspect) / 0.65, 0, 1), d = (view.dist + 0.45 * view.deep + 0.7 * view.wide + 1.5 * view.peek) * (1 + 0.12 * narrow) * (1 + (SIZE - 1) * 0.6); // over tall grass it looks down on him from higher and farther back
    at.set(cx, view.y + 0.46 * SIZE + view.jolt, cz); eye.set(at.x - Math.sin(yaw) * Math.cos(tip) * d, at.y + Math.sin(tip) * d, at.z - Math.cos(yaw) * Math.cos(tip) * d);
    if (pass && !pass.out) eye.copy(pass.eye);                                    // left standing at the way in
    if (!play && !pass) clearView();
    eye.y = Math.max(eye.y, height(eye.x, eye.z) + 0.34 + (TALL - 0.05) * deep(eye.x, eye.z));
    camera.position.set(eye.x - ox, eye.y, eye.z - oz); const ahead = 0.9 * (1 - Math.min(1, Math.abs(view.turn)));
    look.set(at.x + Math.sin(yaw) * ahead - ox, at.y + 0.10 + 0.08 * view.deep + 0.42 * view.up, at.z + Math.cos(yaw) * ahead - oz); stage.setLens(view.fov + 5 * view.deep + 6 * view.up + 15 * narrow); camera.lookAt(look); camera.updateMatrixWorld();   // held upright, a phone needs a wider lens to see the land around him
    stage.followPose(n.heading, him.on || him.swim > 0 ? () => n.ground : (x, z) => height(x + ox, z + oz), { x: n.tiltX, z: n.tiltZ });
    const inside = light(lying[0], cx, cz), dark = game.hollow = 1 - inside.sky; if (dark > 0.02) RIG.uDeep.value.set(n.ground + lerp(-0.3, 2.1, dark), 1.2); else RIG.uDeep.value.set(n.ground + TALL * him.deep, TALL * him.deep);
    if (play || !him.damp) RIG.uWet.value.set(-9, 0); else RIG.uWet.value.set(n.y + him.wet, smoothstep(him.damp, 0, 0.85));
    U.uDogShade.value = 1 - 0.85 * smoothstep(n.high, 0, 0.8);
    sun += (world.trees.sunAt(cx, cz) * inside.sun - sun) * 0.25; stage.light.onDog = sun;
    // Grass: his footprints, and the tips each moving foot pushes ahead of it.
    press.begin(cx, cz);
    for (const p of him.prints) { const k = clamp((him.t - p.at + 0.04) / 0.06, 0, 1) * (p.left === null ? 1 : spring(him.t - p.left)); if (Math.abs(k) > 0.03 && Math.abs(p.x - cx) < 7 && Math.abs(p.z - cz) < 7) press.add(p.x + Math.sin(p.yaw) * 0.012, p.z + Math.cos(p.yaw) * 0.012, 0.058 * SIZE, 0.076 * SIZE, p.yaw, 0.85 * k); }
    if (n.high < 0.12) for (const L of him.legs) if (!L.down) { const s = clamp(Math.abs(n.speed) / 2, 0.15, 1), f = Math.sign(n.speed || 1); press.add(L.pos.x, L.pos.z, 0.08, 0.13, n.heading, 0.2 * s, Math.sin(n.heading) * 0.8 * s * f, Math.cos(n.heading) * 0.8 * s * f); }
    if (n.seat > 0.05) press.add(n.x - Math.sin(n.heading) * 0.2 * SIZE, n.z - Math.cos(n.heading) * 0.2 * SIZE, 0.25 * SIZE, 0.30 * SIZE, n.heading, 0.7 * n.seat);
    for (const s of play ? play.lying : [...warren.lying, ...bury.lying]) if (Math.abs(s.x - cx) < 7 && Math.abs(s.z - cz) < 7) press.add(s.x, s.z, s.wide, s.long, s.heading, 0.45);
    press.draw(origin); world.update(cx, cz, camera, n.y + 0.45 * SIZE); logs.show(lying, cx, cz); crags.gather(cx, cz); if (!play) { rabbits.show(warren, cx, cz, camera, t + 40, game.level !== null); treasure.show(bury, cx, cz); wings.show(flutter, camera); } scene?.show(play, cx, cz, camera, game.glow, game.level !== null); stage.render(t + 40);
    return n;
  };
  return game;
}
