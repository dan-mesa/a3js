// What a new player is told, one short line at a time and only when it is of use. Each line goes once he has done it, or has had long enough to read it, and is not shown again. Kept by the browser for the player, not for each dog.
import { nearest } from './hollow.js';
import { stop } from './stones.js';
import { howMany } from './atlas.js';

const AT = 'dog-in-a-field.learnt', REST = 2.5, { sin, cos, abs } = Math, key = (...k) => k.map((t) => `<kbd>${t}</kbd>`).join('');
// keys, touch and pad: how it is said for each way of playing. when(game, about): whether now is the time. done(game, about): whether he has done it. long: the most seconds it stays. about: { moved, clock, ran, looked, leapt, climbed }.
const LESSONS = [
  { id: 'go', keys: `${key('W', 'A', 'S', 'D')} or arrows to move`, touch: 'Put a thumb down and push up to go', pad: 'Left stick to move', when: () => true, done: (g, a) => a.moved > 5, long: 60 },
  { id: 'jump', keys: `${key('Space')} to jump. Hold it to jump higher`, touch: 'Tap to jump. Hold the button to jump higher', pad: `${key('A')} to jump. Hold it to jump higher`, when: (g, a) => a.clock > 4, done: (g, a) => a.leapt > 1, long: 14 },
  { id: 'sprint', keys: `Hold ${key('Shift')} to sprint`, touch: 'Push past the ring to sprint', pad: `Hold ${key('RT')} to sprint`, when: (g, a) => a.clock > 9 && abs(g.him.v) > 2, done: (g, a) => a.ran > 1, long: 10 },
  { id: 'climb', keys: `${key('Space')} at a ledge, and he scrambles up`, touch: 'Jump at a ledge, and he scrambles up', pad: `${key('A')} at a ledge, and he scrambles up`, when: ({ him }) => { const s = stop(him.x + sin(him.heading) * 1.6, him.z + cos(him.heading) * 1.6, 0.6, him.Y); return !!s?.top && s.top - him.Y > 0.3 && s.top - him.Y < 1.05; }, done: (g, a) => a.climbed > 0, long: 8, again: true },
  { id: 'look', keys: 'Drag to look round', touch: 'Drag with another finger to look round', pad: 'Right stick to look round', when: (g, a) => a.clock > 24, done: (g, a) => a.looked > 0.4, long: 9 },
  { id: 'log', keys: 'Every hollow log leads to a game. Run in', touch: 'Every hollow log leads to a game. Run in', pad: 'Every hollow log leads to a game. Run in', when: ({ him }) => (nearest(him.x, him.z)[0]?.d ?? 99) < 26, done: (g) => g.passing, long: 7 },
  { id: 'journal', keys: `${key('J')} for your map and finds`, touch: 'Your map and finds are under the button above', pad: `${key('Start')} for your map and finds`, when: () => howMany() > 0, done: () => false, long: 7 },
];
export function createHints() {
  const el = document.getElementById('hint'), line = el.firstElementChild; let learnt = {}; try { learnt = JSON.parse(localStorage.getItem(AT)) ?? {}; } catch { /* a new player */ }
  let now = null, t = 0, rest = 0; const a = { moved: 0, clock: 0, ran: 0, looked: 0, leapt: 0, climbed: 0 }, learn = (id) => { learnt[id] = 1; try { localStorage.setItem(AT, JSON.stringify(learnt)); } catch { /* told again next time */ } };
  const say = (l) => { line.innerHTML = `<span class="if-keys">${l.keys}</span><span class="if-touch">${l.touch}</span><span class="if-pad">${l.pad}</span>`; el.classList.remove('gone'); };
  return {
    lessons: LESSONS, hide() { now = null; rest = 1; el.classList.add('gone'); },
    step(game, dt) {
      const { him } = game; if (game.passing || game.play) { if (now) { if (now.done(game, a)) learn(now.id); this.hide(); } return; }
      if (game.started) a.clock += dt; a.moved += abs(him.v) * dt; if (him.v > 8) a.ran += dt; if (game.view.idle < 0.05) a.looked += dt; for (const e of him.events) { if (e.type === 'leap') a.leapt++; if (e.type === 'scrabble' || (e.type === 'land' && him.on)) a.climbed++; }
      if (now) { t += dt; const did = now.done(game, a); if (did || t > now.long) { if (did || !now.again) learn(now.id); now = null; rest = did ? 0.8 : REST; el.classList.add('gone'); } return; }
      if ((rest -= dt) > 0) return; rest = 0.25; const l = LESSONS.find((q) => !learnt[q.id] && !q.done(game, a) && q.when(game, a)); if (l) { now = l; t = 0; if (l.again) l.again = false; say(l); }
    },
  };
}
