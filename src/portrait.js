// The landing-page portrait: he stands still, breathes, pants, and watches the camera as it circles him.
import * as THREE from 'three';
import { HEAD, SIZE } from './anatomy.js';
import { RIG } from './rig.js';

const rnd = (seed) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };
const wobble = (t, s) => Math.sin(t * 0.37 + s) * 0.5 + Math.sin(t * 0.83 + s * 2.3) * 0.3 + Math.sin(t * 1.71 + s * 4.1) * 0.2;
const state = { yaw: 0, pitch: 0, t: 0 };

const ease = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
// Now and then he cocks his head at the camera and holds it for a moment.
function headTilt(t) {
  const c = Math.floor(t / 9), f = t - c * 9;
  return rnd(c + 0.3) > 0.3 ? (rnd(c + 0.6) > 0.5 ? 1 : -1) * 0.17 * ease(4, 4.45, f) * (1 - ease(6.2, 6.9, f)) : 0;
}
// Small quick eye movements between steady looks.
function glance(t) {
  const at = (i) => (rnd(i + 0.17) > 0.55 ? (rnd(i + 0.71) - 0.5) * 0.2 : 0), c = Math.floor(t / 1.1);
  return THREE.MathUtils.lerp(at(c - 1), at(c), ease(0, 0.06, t - c * 1.1));
}
// `eye` is the camera position in his own frame, so it works wherever he stands.
export function animatePortrait(t, eye, snap = false) {
  const dt = snap ? 10 : Math.min(0.05, Math.max(0, t - state.t));
  state.t = t;
  // He watches the camera whenever it is roughly in front of him, then looks ahead again.
  const dx = eye.x - HEAD[0] * SIZE, dy = eye.y - HEAD[1] * SIZE, dz = eye.z - HEAD[2] * SIZE;
  const yaw = Math.atan2(dx, dz), front = 1 - THREE.MathUtils.smoothstep(Math.abs(yaw), 1.5, 2.3);
  const goalYaw = THREE.MathUtils.clamp(yaw, -1.0, 1.0) * 0.78 * front + wobble(t, 1) * 0.07;
  const goalPitch = -Math.atan2(dy, Math.hypot(dx, dz)) * 0.6 * front + 0.02 + wobble(t, 5) * 0.03;
  const k = 1 - Math.exp(-dt * 2.6);
  state.yaw += (goalYaw - state.yaw) * k; state.pitch += (goalPitch - state.pitch) * k;
  const breath = Math.sin(t * Math.PI * 2 * 0.42);
  RIG.uHeadRot.value.set(state.yaw, state.pitch + breath * 0.006, wobble(t, 9) * 0.05 - state.yaw * 0.06 + headTilt(t) * front);
  // A barely-there pant: small and unhurried, fading almost to stillness between spells, with the tongue trailing the jaw.
  const beat = t * Math.PI * 2 * 1.6 + Math.sin(t * 0.6) * 0.6, ease01 = 0.6 + 0.4 * wobble(t, 17);
  RIG.uPant.value.set(Math.sin(beat) * 0.018 * ease01 + 0.008 * wobble(t, 21), Math.sin(beat - 1.1) * 0.045 * ease01);
  RIG.uBreath.value = breath * 0.028 + Math.sin(beat) * 0.004 * ease01;
  RIG.uWag.value.set(Math.sin(t * 5.2) * (0.24 + 0.08 * wobble(t, 7)), wobble(t, 2) * 0.05);
  const flick = (s) => { const c = Math.floor(t / 3.7 + s), f = t / 3.7 + s - c; return rnd(c + s) > 0.5 ? Math.exp(-(((f - 0.5) * 26) ** 2)) * 0.22 : 0; };
  RIG.uEar.value.set(wobble(t, 11) * 0.05 + flick(0.2), wobble(t, 13) * 0.05 + flick(0.7));
  const lead = THREE.MathUtils.clamp((yaw - state.yaw) * front, -0.32, 0.32);
  const dart = glance(t);
  RIG.uGaze.value.set(lead + dart, THREE.MathUtils.clamp(Math.atan2(dy, Math.hypot(dx, dz)) * front + state.pitch - 0.01, -0.22, 0.12)); // up to meet the camera, and a touch over it
  const b = Math.floor(t / 2.9), at = b * 2.9 + 0.4 + rnd(b) * 2;
  RIG.uBlink.value = Math.exp(-(((t - at) / 0.075) ** 2));
  RIG.uEarAim.value.set(0, 0); RIG.uTongue.value = 1;
}
