// A game controller, if one is plugged in: left stick to steer as a thumb does on a phone, right stick to look, A or cross to jump, a trigger or shoulder to sprint, and Start for the journal.
import { steering } from './touch.js';

const { abs, hypot, min, max } = Math, dead = (v) => (abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86);
// look(dx, dy) turns the view, as a drag of that many pixels would.
export function createPad({ leap, look, start, used }) {
  let was = {}, going = false; const pad = { on: false };
  // Once a frame.
  pad.poll = (dt) => {
    const p = [...(navigator.getGamepads?.() ?? [])].find((q) => q?.connected && q.mapping === 'standard'); if (!p) { pad.on = false; return; } const b = (i) => p.buttons[i]?.pressed ?? false, now = { jump: b(0), start: b(9), dash: b(7) || b(6) || b(5) || b(1) };
    const x = dead(p.axes[0]), y = -dead(p.axes[1]), lx = dead(p.axes[2]), ly = dead(p.axes[3]); if (x || y || lx || ly || now.jump || now.start) { pad.on = true; used(); } else if (!pad.on) { was = now; return; }
    if (now.start && !was.start) start(); if (now.jump !== !!was.jump) leap(now.jump); if (lx || ly) look(lx * abs(lx) * 620 * dt, ly * abs(ly) * 420 * dt); was = now;
    const m = min(1, hypot(x, y)); if (y > 0.24) going = true; else if (y < -0.3 || m < 0.2) going = false; pad.ask = m < 0.05 ? null : { forward: going ? max(0.3, m) : 0, back: y < -0.6, turn: steering(x), dash: now.dash, sprint: going && now.dash };
  };
  pad.read = () => (pad.on ? pad.ask ?? null : null); pad.clear = () => { pad.ask = null; going = false; }; return pad;
}
