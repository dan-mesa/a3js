// Everything the portrait and the film share: renderer, camera, light, shadows, the field and the dog.
import * as THREE from 'three';
import { U, SUN_DIR } from './shared.js';
import { createDog, headPosition, LAYER_SHADOW } from './dog.js';
import { Pose, applyPose, FUR, RIG } from './rig.js';
import { BONE } from './skeleton.js';
import { DOG, SIZE, HEAD, onFace, whenDog } from './anatomy.js';
import { DOGS, FIRST } from './dogs.js';
import { createField, paintField, height } from './field.js';
import { createSky } from './sky.js';
import { DAY, MORNING } from './light.js';
import { hour, STOPS } from './hours.js';
import { Post } from './post.js';
import { createToy } from './toy.js';

const TARGET_MS = 1000 / 60;
const MAX_PIXELS = 1.7e6;
let pixels = MAX_PIXELS;

export const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.autoClear = false;
renderer.info.autoReset = false;
document.body.prepend(renderer.domElement);
export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(34, 1, 0.08, 900);
export const post = new Post(renderer);

// ---- sun and shadows ---------------------------------------------------
// Depth of the dog as seen from the sun, for shadows and light filtering through his coat. The box follows him.
const SHADOW = 1024;
const shadowRT = new THREE.WebGLRenderTarget(SHADOW, SHADOW, { depthTexture: new THREE.DepthTexture(SHADOW, SHADOW, THREE.UnsignedIntType) });
shadowRT.depthTexture.minFilter = shadowRT.depthTexture.magFilter = THREE.NearestFilter;
const sunCam = new THREE.OrthographicCamera(-0.86, 0.86, 0.76, -0.68, 0.5, 9), HOME = new THREE.Vector3();
export const shadowTarget = new THREE.Vector3();
whenDog(() => { U.uDogSize.value = SIZE; HOME.set(0, 0.43, -0.04).multiplyScalar(SIZE); [sunCam.left, sunCam.right, sunCam.top, sunCam.bottom] = [-0.86, 0.86, 0.76, -0.68].map((v) => v * SIZE); sunCam.updateProjectionMatrix(); });
sunCam.layers.set(LAYER_SHADOW);
U.uShadowDepth.value = sunCam.far - sunCam.near;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const basis = new THREE.Matrix4(), right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3(), at = new THREE.Vector3();
function aimSun(target) {
  sunCam.position.copy(SUN_DIR).multiplyScalar(2.5).add(target); sunCam.lookAt(target); sunCam.updateMatrixWorld();
  // Move in whole texels so shadow edges hold still while he walks.
  sunCam.matrixWorld.extractBasis(right, up, back);
  const w = (sunCam.right - sunCam.left) / SHADOW, h = (sunCam.top - sunCam.bottom) / SHADOW;
  const snap = (axis, size, zero) => { const d = at.copy(target).sub(HOME).dot(axis); sunCam.position.addScaledVector(axis, Math.round(d / size) * size - d + zero); };
  snap(right, w, 0); snap(up, h, 0); sunCam.updateMatrixWorld();
  U.uShadowMat.value.copy(basis.makeScale(0.5, 0.5, 0.5).setPosition(0.5, 0.5, 0.5)).multiply(sunCam.projectionMatrix).multiply(sunCam.matrixWorldInverse);
}

// ---- the dog ----------------------------------------------------------------
// Whoever the address asks for (?dog=wolfie), or whoever was here last time.
const before = () => { try { return localStorage.getItem('dog'); } catch { return null; } }, start = [new URLSearchParams(location.search).get('dog'), before()].find((id) => id && Object.hasOwn(DOGS, id)) ?? FIRST;
paintField(renderer);
export const sky = createSky(renderer), field = createField(), toy = createToy();
scene.add(sky, field, toy);
export const dog = createDog(renderer);
await dog.fetch(start); dog.wear(start); scene.add(dog);
export const who = () => DOG.id, size = () => SIZE;
// Another dog in his place. He has to have been fetched. Whoever draws next must pose him first.
export function swap(id) { dog.wear(id); standAt(root.position.x, root.position.z, root.heading); try { localStorage.setItem('dog', id); } catch { /* then he is forgotten when the page closes */ }
  const url = new URL(location.href); if (url.searchParams.has('dog')) { url.searchParams.set('dog', id); history.replaceState(null, '', url); } }

// ---- light --------------------------------------------------------------------
const LIGHTS = { day: { ...DAY }, morning: { ...MORNING } };
export const light = { onDog: 1 }; // share of the sun that reaches him
// Everything but the sky itself.
function shine(L) {
  SUN_DIR.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - L.sun[1]), THREE.MathUtils.degToRad(L.sun[0])); U.uAway.value.set(-SUN_DIR.x / SUN_DIR.y, -SUN_DIR.z / SUN_DIR.y);
  U.uSunCol.value.setRGB(...L.col); U.uSkyAmb.value.setRGB(...L.sky); U.uGndAmb.value.setRGB(...L.ground); U.uHaze.value.setRGB(...L.haze); U.uHazeSun.value.setRGB(...L.hazeSun); U.uDisc.value.setRGB(...L.disc);
  U.uNight.value = L.night; U.uDim.value = L.dim; U.uFlies.value = L.flies; U.uMist.value.set(...L.mist); U.uMistCol.value.setRGB(...L.mistCol); post.exposure = L.exposure; post.glare = L.disc[0]; post.shafts = 0.016 * (0.25 + 0.75 * L.warm) * (1 - L.night); post.vivid = 1.12 - 0.47 * L.night;              // there is little colour to be seen by moonlight
}
export function setLight(name) {
  const L = LIGHTS[name]; if (setLight.now === name) return; setLight.now = name;
  shine(L); U.uSky.value = U.uSkyTo.value = L.cube ??= sky.paint(L); U.uSkyMix.value = 0;
}
// The light of the meadow at a time of day (hours.js). The sky he sees fades into the next one, which is painted beforehand, a tile a frame, on whichever of two canvases is not in use.
const easels = [], heaven = { from: -1, to: -1, ready: false, mix: 0 };
export function setHour(minutes, size = 1024) {
  const H = hour(minutes), { from, to, k } = H, other = (tex) => easels.find((e) => e.texture !== tex) ?? easels[0], lit = (i) => ({ ...STOPS[i], sun: STOPS[i].name === 'dawn' ? STOPS[i].then : STOPS[i].sun }); shine(H); setLight.now = null;
  if (!easels.length) easels.push(sky.easel(size), sky.easel(size));
  if (heaven.from !== from) {
    if (heaven.to === from && heaven.ready) heaven.now = heaven.next;                                            // the usual way: what it was turning into is what it is now
    else if (!from) heaven.now = LIGHTS.day.cube;
    else { const e = other(null); e.start(lit(from)); while (!e.step()); heaven.now = e.texture; }       // straight to some other hour, which takes a moment
    heaven.from = from; heaven.to = to; heaven.mix = 0; heaven.ready = !to; if (!to) heaven.next = LIGHTS.day.cube; else { heaven.easel = other(heaven.now); heaven.next = heaven.easel.texture; heaven.easel.start(lit(to)); }
  }
  if (!heaven.ready) heaven.ready = heaven.easel.step();
  heaven.mix = heaven.ready ? Math.min(k, heaven.mix + 0.004) : 0; U.uSky.value = heaven.now; U.uSkyTo.value = heaven.next; U.uSkyMix.value = heaven.mix;
}
setLight('day');

export const pose = new Pose();
const root = { position: new THREE.Vector3(), turn: new THREE.Quaternion(), heading: 0 }, Y = new THREE.Vector3(0, 1, 0);
// Stand him, as sculpted, at x, z with a heading in radians (0 faces +Z).
export function standAt(x = 0, z = 0, heading = 0) {
  root.position.set(x, height(x, z), z); root.turn.setFromAxisAngle(Y, heading); root.heading = heading;
  pose.place(root.position, root.turn);
  U.uDog.value.set(x, z, Math.sin(heading), Math.cos(heading));
  FUR.uGround.value = root.position.y; FUR.uStill.value = 1; FUR.uTilt.value.set(0, 0);
  shadowTarget.copy(HOME).applyQuaternion(root.turn).add(root.position);
}
// Everything around him that depends on where he is, taken from the pose itself.
const mid = new THREE.Vector3();
// `ground` gives the height at x, z; `tilt` how it slopes there.
export function followPose(heading, ground = height, tilt) {
  const h = pose.pos[BONE.pelvis], c = pose.pos[BONE.chest]; mid.addVectors(h, c).multiplyScalar(0.5);
  U.uDog.value.set(mid.x + 0.06 * SIZE * Math.sin(heading), mid.z + 0.06 * SIZE * Math.cos(heading), Math.sin(heading), Math.cos(heading));
  root.position.set(mid.x, ground(mid.x, mid.z), mid.z); FUR.uTilt.value.set(tilt?.x ?? 0, tilt?.z ?? 0); root.turn.setFromAxisAngle(Y, heading); root.heading = heading;
  FUR.uGround.value = root.position.y; FUR.uStill.value = 0; shadowTarget.copy(mid);
}
// How much light his chest throws up under his jaw: most when he faces the sun.
const CHIN = new THREE.Vector3(), HEAD_REST = new THREE.Vector3(), chin = new THREE.Vector3();
whenDog(() => { CHIN.set(...onFace([0, -0.080, 0.035])); HEAD_REST.set(...HEAD); });
function lightChin() {
  const facing = Math.max(0, chin.set(0, 0, 1).applyQuaternion(pose.rot[BONE.chest]).dot(SUN_DIR));
  pose.point(BONE.head, CHIN, chin); U.uChin.value.set(chin.x, chin.y, chin.z, 0.42 * facing);
}
const eye = new THREE.Vector3(), inverse = new THREE.Quaternion();
export const headRest = HEAD_REST, headBone = BONE.head;
export const eyeInDogFrame = () => eye.copy(camera.position).sub(root.position).applyQuaternion(inverse.copy(root.turn).invert());
standAt();

// ---- drawing ------------------------------------------------------------------
let scale = 1;
export let empty = true;             // whether the canvas has been emptied since the last frame was drawn, as changing its size does
export function setLens(fov) {
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  U.uPixel.value = (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2))) / post.main.height;
}
export function resize() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio, 2);
  const cap = Math.min(1, Math.sqrt(pixels / (w * h * dpr * dpr)));
  renderer.setPixelRatio(dpr * cap * scale); renderer.setSize(w, h);
  const b = renderer.getDrawingBufferSize(new THREE.Vector2());
  post.setSize(b.x, b.y);
  camera.aspect = w / h; camera.updateProjectionMatrix(); setLens(camera.fov); empty = true;
}
addEventListener('resize', resize); resize();
addEventListener('orientationchange', () => setTimeout(resize, 350));       // some phones report the old size until they have finished turning
// Sets how many pixels may be drawn, or puts the usual number back.
export function spend(most = MAX_PIXELS) { pixels = most; scale = 1; resize(); }
// Milliseconds a frame takes to draw. Reading a pixel back makes the page wait until the GPU has finished.
export function timeFrame(draw) {
  const gl = renderer.getContext(), pixel = new Uint8Array(4), wait = () => { renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); };
  for (let i = 0; i < 3; i++) draw(); wait(); const from = performance.now(); for (let i = 0; i < 5; i++) draw(); wait(); return (performance.now() - from) / 5;
}

// Draws one frame from whatever pose, face and camera are set.
export function render(t) {
  U.uTime.value = t; RIG.uSunCol.value.copy(U.uSunCol.value).multiplyScalar(light.onDog);
  applyPose(pose); pose.point(BONE.head, HEAD_REST, headPosition); lightChin();
  renderer.info.reset();
  dog.poseFur(camera);
  aimSun(shadowTarget);
  U.uShadowMap.value = blank;
  renderer.setRenderTarget(shadowRT); renderer.clear(); renderer.render(scene, sunCam);
  U.uShadowMap.value = shadowRT.depthTexture;
  post.render(scene, camera, SUN_DIR, t); empty = false;
}

// ---- resolution that adapts to hold the frame rate ------------------------
let last = 0, slow = 0, frames = 0, sum = 0;
export const pace = { target: TARGET_MS, slower: null }; // slower(ms) may lighten the scene in some better way than by drawing fewer pixels; it returns whether it did
export const stats = { fps: 0, scale: 1 };
export function adapt(now) {
  const dt = now - last; last = now;
  if (dt > 100 || now < 4000) return; // ignore hiccups and the first seconds of loading
  sum += dt; if (++frames < 45) return;
  const avg = sum / frames; stats.fps = 1000 / avg; frames = 0; sum = 0;
  slow = avg > pace.target * 1.06 ? slow + 1 : 0;
  if (slow >= 2 && pace.slower?.(avg)) slow = 0;
  else if (slow >= 2 && scale > 0.5) { scale *= 0.92; slow = 0; resize(); }
  stats.scale = scale;
}

// Dev helper: renders a list of frames into one contact sheet and returns it as a data URL. Each frame is a function that draws.
export function sheet(list, columns = 4, width = 480, quality = 0.88) {
  const src = renderer.domElement, h = Math.round((width * src.height) / src.width);
  const c = document.createElement('canvas'); c.width = columns * width; c.height = Math.ceil(list.length / columns) * h;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.font = '14px sans-serif'; g.fillStyle = '#ff0';
  list.forEach((draw, i) => { const label = draw(), x = (i % columns) * width, y = Math.floor(i / columns) * h; g.drawImage(src, x, y, width, h); if (label !== undefined) g.fillText(label, x + 6, y + 16); });
  return c.toDataURL('image/jpeg', quality);
}
