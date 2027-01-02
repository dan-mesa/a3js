import * as THREE from 'three';
import { SUN_DIR } from './shared.js';
import { RIG, SHUT, SEAL } from './rig.js';
import { animatePortrait } from './portrait.js';
import * as stage from './stage.js';
import * as body from './body.js';
import { Actor } from './actor.js';
import { createFilm } from './film.js';
import { createGame } from './game.js';
import { renderSound, Player } from './sound.js';
import { Meadow } from './meadow.js';
import { createTally } from './tally.js';
import { createJournal } from './journal.js';
import { createHints } from './hints.js';
import { createPad } from './pad.js';
import { onSetting, buzz } from './settings.js';
import { howMany, PLACES } from './atlas.js';
import { GAMES } from './games.js';
import { createChooser } from './chooser.js';
import { height } from './field.js';

const { camera } = stage;
const ORBIT_SECONDS = 32;
const FOV = 34;
const START = 0.55; // open on a three-quarter view of his face
const params = new URLSearchParams(location.search); // ?a=degrees&t=seconds freezes a frame
const rad = THREE.MathUtils.degToRad;

// ---- portrait ------------------------------------------------------------
const look = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
// ?cam=distance,height,targetX,targetY,targetZ,fov overrides the orbit for close inspection.
const inspect = params.get('cam')?.split(',').map(Number);
// ?at=x,z,degrees stands him somewhere else; the camera goes with him.
const at = (params.get('at') ?? '0,0,0').split(',').map(Number);
// `slide` is how far it has moved along to the right, and `size` how large a dog it is to fit in: a larger one is given more room, but not so much that he looks no larger.
function placeCamera(angle, x0 = at[0], z0 = at[1], slide = 0, size = stage.size()) {
  if (inspect) {
    const [d, h, x, y, z, fov = FOV] = inspect;
    camera.position.set(x + Math.sin(angle) * d, h, z + Math.cos(angle) * d); look.set(x, y, z); stage.setLens(fov);
  } else {
    // Drop low and look up a little when facing the sun, rise when it is behind.
    const sunAz = Math.atan2(SUN_DIR.x, SUN_DIR.z), toSun = Math.cos(angle - sunAz - Math.PI);
    const s = THREE.MathUtils.smoothstep(toSun, 0.2, 1);
    const portrait = Math.max(1, 1.25 / camera.aspect);
    const r = (2.36 + 0.16 * Math.cos(angle * 2)) * portrait * (1 + (size - 1) * 0.6), y = THREE.MathUtils.lerp(0.74, 0.36, s) * size;
    camera.position.set(Math.sin(angle) * r, y, Math.cos(angle) * r); look.set(0, THREE.MathUtils.lerp(0.47, 0.56, s) * size, 0.0);
    stage.setLens(FOV);
  }
  const x = x0 + Math.cos(angle) * slide, z = z0 - Math.sin(angle) * slide, y = height(x0, z0);
  for (const v of [camera.position, look]) { v.x += x; v.y += y; v.z += z; }
  camera.lookAt(look); camera.updateMatrixWorld();
}
function draw(t, angle, snap, { x, z } = { x: at[0], z: at[1] }, slide, size) {
  placeCamera(angle, x, z, slide, size); stage.standAt(x, z, rad(at[2]));
  animatePortrait(t, stage.eyeInDogFrame(), snap);
  if (params.has('head')) RIG.uHeadRot.value.set(...params.get('head').split(',').map((d) => rad(+d))), RIG.uGaze.value.set(0, 0); // ?head=yaw,pitch,roll
  stage.render(t);
}
// Dev view: holds one posture so it can be looked at from any side. Used by tools/shoot.mjs.
function showPosture(name, angle, { seal, cam = [1.9, 0.5, 0.3], face = {}, tweak = {}, fov = 34 } = {}) {
  const c = { ...body.POSTURES[name], ...tweak }, root = { x: 0, y: 0, z: 0, heading: 0 };
  stage.standAt(0, 0, 0);
  const paws = body.REST_SOLE.map((_, i) => ({ ...body.pawState(), pos: body.pawTarget(c, root, i) }));
  body.solveBody(c, root, paws, stage.pose);
  for (const k in RIG) if (k !== 'uBones') { const v = RIG[k].value; if (v.set) v.set(0, 0, 0); else RIG[k].value = 0; }
  RIG.uSeal.value.set(...(seal ?? SEAL));
  RIG.uPant.value.set(face.jaw ?? SHUT, 0); RIG.uTongue.value = face.tongue ?? 0; RIG.uBlink.value = face.blink ?? 0;
  const [d, h, y, z = 0] = cam;
  camera.position.set(Math.sin(angle) * d, h, Math.cos(angle) * d + z); stage.setLens(fov); camera.lookAt(look.set(0, y, z)); camera.updateMatrixWorld();
  stage.render(3);
  return `${name} ${Math.round(angle * 57.3)}° strain ${stage.pose.strain.toFixed(3)}`;
}
// Dev view: one moment of a performance, with the camera held at an angle to him (or fixed in the field with `still`).
function showMoment(perf, t, { angle = Math.PI / 2, dist = 1.9, h = 0.45, y = 0.3, fov = 34, still } = {}) {
  const now = perf.show(t, stage.pose), r = now.root, a = still ? angle : r.heading + angle, x = still ? still[0] : r.x, z = still ? still[1] : r.z;
  stage.followPose(r.heading); camera.position.set(x + Math.sin(a) * dist, h, z + Math.cos(a) * dist); stage.setLens(fov); camera.lookAt(look.set(x, y, z)); camera.updateMatrixWorld();
  stage.render(t); return t.toFixed(2);
}
// ---- film --------------------------------------------------------------------
// Each dog's film is built the first time it is played. `clock` is its only notion of time: playing moves it, scrubbing sets it.
const $ = (id) => document.getElementById(id), ui = document.body.classList;
const sound = new Player();
let film, mode = 'portrait'; const films = {};
let clock = 0, playing = false, last = 0, veil = 1, veilTo = 1, fade = 0.45, onDark = null, idleAt = 0;
const getFilm = () => {
  const id = stage.who(), made = films[id] ??= { film: createFilm(stage), track: null }; film = made.film; sound.buffer = made.track;
  $('shots').innerHTML = film.shots.slice(1).map((s) => `<i style="left:${(s.start / film.duration) * 100}%"></i>`).join('');
  $('track').setAttribute('aria-valuemax', film.duration.toFixed(1));
  made.writing ??= renderSound(film, film.hear).then((b) => { made.track = b; if (films[stage.who()] === made) sound.buffer = b; }, (e) => console.warn('The film will be silent:', e));
  return film;
};
const setPlaying = (on) => { playing = on; ui.toggle('paused', !on); $('toggle').setAttribute('aria-label', on ? 'Pause' : 'Play'); if (!on) sound.stop(); wakeBar(); };
const seek = (t) => { clock = Math.min(film.duration, Math.max(0, t)); wakeBar(); };
const jump = (by) => { const i = film.shotAt(clock).index, back = by < 0 && clock - film.shots[i].start > 0.6 ? 0 : by; seek(film.shots[Math.min(film.shots.length - 1, Math.max(0, i + back))].start + 0.001); };
const wakeBar = () => { idleAt = performance.now() + 2200; ui.remove('idle'); };
const minutes = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function mute(on) { sound.mute(on); ui.toggle('muted', on); $('mute').setAttribute('aria-label', on ? 'Unmute' : 'Mute'); }
onSetting((what, v) => { if (what !== 'volume') return; sound.loud(v); if (v && sound.muted) mute(false); });
// Fades to black, does something, and fades up again. Returns false if it is already on its way to something else.
function through(fn, seconds = 0.45) { if (onDark) return false; veilTo = 0; fade = seconds; ui.add('busy'); return !!(onDark = fn); }
function openFilm(at = 0, play = true) {
  chooser.settle(); getFilm(); mode = 'film'; ui.remove('choosing'); clock = at; setPlaying(play); $('menu').hidden = true; $('bar').hidden = false;
}
function openPortrait() { setPlaying(false); film?.leave(); chooser.home(); mode = 'portrait'; ui.add('choosing'); $('bar').hidden = true; $('menu').hidden = false; ui.remove('idle'); }

// Whoever is coming along the line has to be here first.
const begin = (fn) => chooser.ready().then(() => through(fn), (e) => console.warn(e));
$('play').onclick = () => { sound.wake(); begin(() => openFilm()); };
$('leave').onclick = () => through(openPortrait);

// ---- game --------------------------------------------------------------------
let game, meadow, briefly = 0, halted = false;
// The browser allows sound only once a key or button has been pressed, so this is called on each until it is heard.
function listen() { if (halted) return; if (meadow && sound.ctx.state === 'running') return; sound.wake(); meadow ??= new Meadow(sound.ctx, sound.gain); if (mode === 'game') meadow.start(); }
const getGame = () => { if (game) return game; game = createGame(stage); game.onPass = (name) => through(name ? () => startGame(name) : endGame, 0.7); game.onStart = () => { clearTimeout(briefly); briefly = setTimeout(() => $('brief').classList.add('gone'), GAMES[gaming]?.prompt ? 4000 : 8500); }; return game; };
function openGame() { chooser.settle(); getGame().enter(); mode = 'game'; ui.remove('choosing'); ui.add('playing'); $('menu').hidden = true; $('hint').hidden = $('halt').hidden = false; tally.find(); meadow?.start(); }
function leaveGame() { game.leave(); tally.close(); meadow?.stop(); chooser.home(); mode = 'portrait'; ui.add('choosing'); ui.remove('playing'); $('hint').hidden = $('halt').hidden = true; hints.hide(); $('place').classList.remove('on'); $('menu').hidden = false; }
// Within it are others (games.js), each at the other end of a hollow log. Running in starts one (game.js), and running back out ends it.
const arrive = (name, more = '') => { const p = $('place'); p.firstElementChild.textContent = name; p.lastElementChild.textContent = more; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); };
let gaming = null; const tally = createTally(), journal = createJournal(), hints = createHints();
function startGame(name) { const g = GAMES[name]; clearTimeout(briefly); game.begin(name); gaming = name; ui.add('gaming'); tally.open(g); hints.hide(); $('brief').firstElementChild.innerHTML = `<span class="long">${g.brief}</span><span class="short">${g.short}</span>`; $('brief').hidden = false; $('brief').classList.remove('gone'); ui.toggle('prompt', !!g.prompt); arrive(g.name); }
function endGame() { game.end(); gaming = null; ui.remove('gaming', 'prompt'); tally.find(); arrive('The Meadow'); $('brief').hidden = true; }
// Pausing stops the clock, the dog, the picture and the sound, and nothing is lost: a round ends only by choosing to from here. The page does it by itself if the player goes elsewhere.
function halt(page) {
  if (mode !== 'game' || halted || onDark) return; halted = true; game.release(); game.events = []; if (meadow) sound.ctx.suspend(); ui.add('halted');
  $('paused-at').textContent = gaming ? GAMES[gaming].name : 'The Meadow'; $('afresh').hidden = !gaming; $('away-to').textContent = gaming ? 'Back to the meadow' : 'Leave the game'; journal.open(game, gaming, page);
}
function unhalt() { halted = false; ui.remove('halted'); if (meadow && !document.hidden) sound.ctx.resume(); }
function resume() { if (!halted || onDark) return; journal.close(); unhalt(); listen(); }
const instead = (fn) => { if (through(() => { unhalt(); fn(); })) journal.close(); };      // everything stays stopped until the page is black
$('halt').onclick = (e) => { e.currentTarget.blur(); halt(); };
$('resume').onclick = resume;
$('afresh').onclick = () => { const again = gaming; instead(() => startGame(again)); };
$('away-to').onclick = () => instead(gaming ? endGame : leaveGame);
$('pause').oncancel = (e) => { e.preventDefault(); resume(); };                   // the back gesture on some phones
$('rerun').onclick = (e) => { e.currentTarget.blur(); listen(); const again = gaming; if (again) through(() => startGame(again)); };
$('roam').onclick = () => through(endGame);
$('run').onclick = (e) => { e.currentTarget.blur(); listen(); begin(openGame); };
// Fingers bring up the stick and the jump button; keys put them away again.
ui.toggle('touch', matchMedia('(hover: none) and (pointer: coarse)').matches);
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') { ui.add('touch'); ui.remove('pad'); } }, true);
$('leap').onpointerdown = (e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); game.leap(true); listen(); };
$('leap').onpointerup = () => { game.leap(false); listen(); }; $('leap').onpointercancel = () => game.leap(false);
$('leap').onclick = (e) => { if (e.detail === 0) game.leap(); };                 // pressed by a screen reader, not a finger
// Keeps a long press or a double tap from selecting, zooming or opening a menu while he is being steered.
for (const id of ['touchstart', 'contextmenu']) addEventListener(id, (e) => { if (mode === 'game' && e.cancelable && !e.target.closest?.('.quit, .card')) e.preventDefault(); }, { passive: false });
addEventListener('keydown', (e) => {
  if (mode !== 'game' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape' || e.code === 'KeyP') { if (!e.repeat) halted ? resume() : halt(); return e.preventDefault(); }
  if (e.code === 'KeyJ') { if (!e.repeat) halted ? resume() : halt(gaming ? 'finds' : 'map'); return e.preventDefault(); }
  if (halted) return;
  if (e.code === 'Space' && e.target.closest?.('button')) return;              // space on a focused button presses it
  if (e.key === 'm' && !e.repeat) { listen(); mute(!sound.muted); }
  if (game.key(e.code, true)) { ui.remove('touch', 'pad'); listen(); e.preventDefault(); }
});
addEventListener('keyup', (e) => { if (mode === 'game') game.key(e.code, false); });
addEventListener('blur', () => { game?.release(); if (game?.play?.running && !game.play.done) halt(); });      // another window is in front: only a round has anything to lose
stage.renderer.domElement.addEventListener('pointerdown', (e) => { if (mode === 'game') { e.target.setPointerCapture(e.pointerId); game.pointer('down', e); listen(); } });
for (const type of ['move', 'up', 'cancel']) stage.renderer.domElement.addEventListener(`pointer${type}`, (e) => { if (mode === 'game') { game.pointer(type, e); if (type === 'up') listen(); } });

$('toggle').onclick = () => toggle();
$('mute').onclick = () => { sound.wake(); mute(!sound.muted); };
function toggle() { sound.wake(); if (!playing && clock > film.duration - 0.1) clock = 0; setPlaying(!playing); }
stage.renderer.domElement.addEventListener('click', () => { if (mode === 'film') toggle(); });
addEventListener('pointermove', () => { if (mode === 'film') wakeBar(); });
{ // scrubbing
  const track = $('track'), at = (e) => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * film.duration; };
  const hint = (t) => { const s = film.shotAt(t); $('tip').textContent = `${s.index + 1}. ${s.name}  ${minutes(t)}`; $('tip').style.left = `${(t / film.duration) * 100}%`; };
  let resume = false;
  track.onpointerdown = (e) => { track.setPointerCapture(e.pointerId); track.classList.add('drag'); resume = playing; setPlaying(false); seek(at(e)); hint(clock); };
  track.onpointermove = (e) => { hint(at(e)); if (track.classList.contains('drag')) seek(at(e)); };
  track.onpointerup = track.onpointercancel = () => { if (track.classList.contains('drag')) { track.classList.remove('drag'); setPlaying(resume); } };
}
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || mode !== 'film' || onDark) return;
  const onButton = e.target.closest?.('button'), k = e.key;
  if (k === ' ' || k === 'k') { if (onButton && k === ' ') return; toggle(); }
  else if (k === 'ArrowLeft' || k === 'ArrowRight') { const d = k === 'ArrowLeft' ? -1 : 1; if (e.shiftKey) { setPlaying(false); seek(clock + d / 24); } else seek(clock + d); }
  else if (k === 'ArrowUp' || k === '[') jump(-1);
  else if (k === 'ArrowDown' || k === ']') jump(1);
  else if (k >= '1' && k <= '9' && +k <= film.shots.length) seek(film.shots[+k - 1].start + 0.001);
  else if (k === 'Home') seek(0);
  else if (k === 'm') mute(!sound.muted);
  else if (k === 'f') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
  else if (k === 'Escape') through(openPortrait);
  else return;
  e.preventDefault();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) setPlaying(false); if (document.hidden) { game?.release(); halt(); }
  if (mode === 'game' && meadow && !halted) sound.ctx[document.hidden ? 'suspend' : 'resume'](); });

// ---- who he is ---------------------------------------------------------------------
const chooser = createChooser(stage, { open: () => mode === 'portrait' && !onDark && !$('menu').hidden, fade: (fn) => through(fn, 0.22), start: { x: at[0], z: at[1] } }); ui.add('choosing');

// A controller, if there is one (pad.js): it says what fingers and keys would.
const pad = createPad({ leap: (on) => { if (mode === 'game' && !halted) game.leap(on); }, look: (dx, dy) => { if (mode === 'game' && !halted) game.look(dx, dy); }, start: () => { if (mode === 'game') halted ? resume() : halt(); }, used: () => { ui.add('pad'); ui.remove('touch'); } });
// What has just happened, told to the hand that holds the phone; and the name of a place he has just found.
function feel() {
  for (const e of game.him.events) if (e.type === 'land' && game.him.hard > 3.4) buzz(Math.min(40, game.him.hard * 5)); else if (e.type === 'bounce') buzz(18); else if (e.type === 'splash') buzz(30); else if (e.type === 'scrabble') buzz([8, 30, 8]);
  for (const e of game.events) if (e.type === 'place') { arrive(e.name, `${howMany()} of ${PLACES.length} places found`); buzz([12, 60, 20]); } else if (e.type === 'met' || e.type === 'dug' || e.type === 'caught') buzz(22);
}

// ---- the loop --------------------------------------------------------------------
function frame(ms) {
  const dt = Math.min(0.1, (ms - last) / 1000); last = ms;
  veil += Math.sign(veilTo - veil) * Math.min(Math.abs(veilTo - veil), dt / fade);
  if (onDark && veil <= 0) { const f = onDark; onDark = null; f(); veilTo = 1; ui.remove('busy'); last = performance.now(); }
  stage.post.veil = veil * veil * (3 - 2 * veil);
  pad.poll(dt); game?.hold(pad.read());
  if (halted) { if (veil < 1 || stage.empty) { game.draw(); tally.update(game, camera, 0); } return; }       // the last picture stays up, which costs a phone nothing
  stage.adapt(ms);
  if (mode === 'game') { game.update(dt); game.draw(); meadow?.update(game, camera); tally.update(game, camera, dt); hints.step(game, dt); feel(); return; }
  if (mode === 'portrait') {
    const angle = START + (ms / 1000 / ORBIT_SECONDS) * Math.PI * 2, far = camera.position.distanceTo(look); chooser.step(dt, far * Math.tan(rad(FOV / 2)) * camera.aspect, [Math.cos(angle), -Math.sin(angle)]);
    const fresh = chooser.fresh; chooser.fresh = false; return draw(ms / 1000, angle, fresh, chooser.spot, chooser.slide, chooser.size);
  }
  if (playing) {
    clock += dt; sound.follow(clock);
    if (clock >= film.duration) { clock = film.duration; playing = false; sound.stop(); through(openPortrait); veil = 0; }
    if (ms > idleAt) ui.add('idle');
  }
  film.show(clock);
  const u = clock / film.duration; $('fill').style.transform = `scaleX(${u})`; $('knob').style.left = `${u * 100}%`;
  const label = minutes(clock); if ($('clock').textContent !== label) { $('clock').textContent = label; $('track').setAttribute('aria-valuenow', clock.toFixed(0)); $('track').setAttribute('aria-valuetext', `${label}, ${film.shotAt(clock).name}`); }
}
if (params.has('a')) {           // one still of the portrait
  const f = () => draw(+(params.get('t') ?? 3), rad(+params.get('a')), true);
  f(); addEventListener('resize', f); requestAnimationFrame(f);
} else {
  if (params.has('film')) openFilm(+(params.get('t') ?? 0), !params.has('t')); // ?film plays it, ?film&t=12 holds on that moment
  else if (params.has('game') || Object.keys(GAMES).some((n) => params.has(n))) { openGame(); const n = Object.keys(GAMES).find((k) => params.has(k)); if (n) startGame(n); }  // ?game goes straight in, ?herd to the sheep and ?ring to the show ring
  else $('menu').hidden = false;
  stage.renderer.setAnimationLoop(frame);
}

// Hooks for inspecting single frames and timing the GPU.
Object.assign(window, { dogScene: { ...stage, draw, at, RIG, THREE, showPosture, showMoment, Actor, body, chooser, getFilm, getGame, sound, renderSound, Meadow, getMeadow: () => meadow } });
