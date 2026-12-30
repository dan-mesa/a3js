// What the game puts on the screen: a round map that points him to the nearest hollow log while he wanders, and at the sheepfold shows the flock,
// with the score, a marker over the flags, points that float up, and the card at the end.
// The rules and the numbers are herd.js's.
import * as THREE from 'three';
import { origin, height } from './terrain.js';
import { FOLD, WAY, COUNT, TOGETHER, MOST } from './herd.js';

const { sin, cos, hypot, min, max, PI } = Math, clamp = (x, a, b) => min(b, max(a, x));
const $ = (id) => document.getElementById(id), number = (n) => n.toLocaleString('en'), minutes = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const REACH = 52, WIDE = 130, TOP = 7.1; // metres from the middle of the map to its edge, at the sheepfold and in the meadow, and how high above the ground the marker sits: over the flag
const CREAM = '#fffdf4', GOLD = '#ffc94d', KEEP = 'dog-in-a-field.herding';
const NAMES = { black: 'The black sheep! ', lamb: 'A lamb! ', ewe: '' };

// The best round played in this browser. Some browsers refuse to keep anything, and then there is just no best.
const recall = () => { try { return JSON.parse(localStorage.getItem(KEEP)); } catch { return null; } }, keep = (best) => { try { localStorage.setItem(KEEP, JSON.stringify(best)); } catch {} };

export function createTally() {
  const map = $('map'), g = map.getContext('2d'), mark = $('mark'), pops = $('pops'), card = $('card'), at = new THREE.Vector3(), shown = {};
  const set = (id, text) => { if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; } }; let on = false, finding = false, cardAt = 0, bump = 0, rested = false, off = 0;

  // A place in the world, in pixels on the page. z is 1 or more behind the lens.
  const project = (x, y, z, camera) => { at.set(x - origin.x, y, z - origin.z).project(camera); return { x: (at.x * 0.5 + 0.5) * innerWidth, y: (0.5 - at.y * 0.5) * innerHeight, behind: at.z > 1 }; };
  function pop(text, e, camera, big) {
    const p = project(e.x, e.y, e.z, camera), el = document.createElement('b'); el.textContent = text; if (big) el.className = 'big'; if (p.behind) { p.x = innerWidth / 2; p.y = innerHeight * 0.4; }
    el.style.left = `${clamp(p.x, 70, innerWidth - 70)}px`; el.style.top = `${clamp(p.y, 130, innerHeight - 120)}px`; pops.append(el); el.onanimationend = () => el.remove();
  }

  // Drawn with the way the camera looks at the top, and him in the middle.
  function drawMap(herd, him, yaw, logs) {
    const size = map.clientWidth, dpr = min(devicePixelRatio, 2), S = Math.round(size * dpr); if (!S) return; if (map.width !== S) map.width = map.height = S; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, size, size);
    const R = size / 2, k = (R - 7) / (finding ? WIDE : REACH), place = (x, z) => { const dx = x - him.x, dz = z - him.z, a = -dx * cos(yaw) + dz * sin(yaw), b = dx * sin(yaw) + dz * cos(yaw), d = hypot(a, b) * k, far = d > R - 7 ? (R - 7) / d : 1; return [R + a * k * far, R - b * k * far, far < 1]; };
    const dot = (x, y, r, fill, edge) => { g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 1.4; g.stroke(); } };
    g.strokeStyle = 'rgb(255 255 255 / 0.14)'; g.lineWidth = 1; for (const r of finding ? [50, 100] : [20, 40]) { g.beginPath(); g.arc(R, R, r * k, 0, PI * 2); g.stroke(); }
    // The way in, or out: the end of a log.
    const hole = (h, r) => { const [x, y, away] = place(h.x, h.z); dot(x, y, r, '#1d140c', away || finding ? GOLD : 'rgb(255 253 244 / 0.8)'); };
    if (finding) { logs.slice(0, 2).reverse().forEach((h, i, a) => { g.globalAlpha = i === a.length - 1 ? 1 : 0.45; hole(h, i === a.length - 1 ? 5 : 3.5); }); g.globalAlpha = 1; } else { hole(WAY, 3.5);
    const [fx, fy, off] = place(FOLD.x, FOLD.z), r = max(5.5, FOLD.r * k); if (herd.line.length) { g.setLineDash([3, 3]); g.strokeStyle = GOLD; g.lineWidth = 1.5; g.beginPath(); g.moveTo(R, R); g.lineTo(fx, fy); g.stroke(); g.setLineDash([]); }
    dot(fx, fy, off ? 4 : r, off ? GOLD : 'rgb(255 201 77 / 0.35)', GOLD);
    for (const s of herd.sheep) { if (s.home) continue; const [x, y, away] = place(s.x, s.z); g.globalAlpha = away ? 0.6 : 1; dot(x, y, s.kind === 'lamb' ? 2.1 : 3.1, s.kind === 'black' ? '#1c1512' : CREAM, s.kind === 'black' ? CREAM : null); } g.globalAlpha = 1; }
    const a = yaw - him.heading; g.save(); g.translate(R, R); g.rotate(a); g.beginPath(); g.moveTo(0, -7); g.lineTo(4.6, 5); g.lineTo(0, 2.6); g.lineTo(-4.6, 5); g.closePath(); g.fillStyle = GOLD; g.strokeStyle = 'rgb(22 26 14 / 0.7)'; g.lineWidth = 1; g.fill(); g.stroke(); g.restore();
  }
  // Sits over the flag when that is in view, and otherwise waits at the edge of the page on the side to turn to. When all are home it shows the way out.
  function placeMark(herd, him, camera) {
    const out_ = herd.tally.done, to = out_ ? WAY : FOLD, near = out_ ? 3 : FOLD.r, d = hypot(to.x - him.x, to.z - him.z), hide = d < near + 4 || (out_ && (cardAt > 0 || !card.hidden)); mark.classList.toggle('exit', out_); mark.classList.toggle('gone', hide); if (hide) return;
    const p = project(to.x, height(to.x, to.z) + (out_ ? 3 : TOP), to.z, camera), W = innerWidth, H = innerHeight, x0 = out_ ? 84 : 46, y0 = W < 560 ? 132 : 38; let x = p.x, y = p.y; const out = p.behind || x < x0 || x > W - x0;
    if (out) { const side = (p.behind ? -1 : 1) * (p.x - W / 2) < 0 ? -1 : 1; x = side < 0 ? x0 : W - x0; y = H * 0.42; $('point').style.transform = `rotate(${side < 0 ? 180 : 0}deg)`; } else y = clamp(y, y0, H * 0.6);
    mark.classList.toggle('out', out); mark.classList.toggle('left', out && x < W / 2); mark.classList.toggle('lined', herd.line.length > 0); mark.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; set('away', `${out_ ? 'Way out, ' : ''}${Math.round(max(0, d - near))} m`);
  }
  function showCard(T) {
    $('brief').classList.add('gone');
    const was = recall(), best = !was || T.score > was.score; if (best) keep({ score: T.score, time: T.time });
    card.className = `card ${T.rosette.toLowerCase()}`; $('won').textContent = `${T.rosette} rosette`; $('took').textContent = `All ${COUNT} home in ${minutes(T.time)}`;
    $('parts').innerHTML = [['Sheep brought home', T.parts.sheep], [`Kept together${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.together], ['Barks that sent them on', T.parts.barks], ['Time to spare', T.parts.time]].map(([k, n]) => `<dt>${k}</dt><dd>${number(n)}</dd>`).join('');
    $('sum').textContent = number(T.score); $('best').textContent = best ? (was ? `Your best yet. It was ${number(was.score)}.` : 'Your first round. That is the one to beat.') : `Your best is ${number(was.score)}.`; card.hidden = false; rested = false; off = 0;
  }

  return {
    // While he wanders: just the map.
    find() { this.close(); for (const k in shown) delete shown[k]; finding = true; $('tally').classList.add('finding'); $('tally').hidden = false; },
    open() { on = true; finding = false; $('tally').classList.remove('finding'); cardAt = 0; card.hidden = true; pops.replaceChildren(); for (const id of ['tally', 'mark']) $(id).hidden = false; for (const k in shown) delete shown[k]; },
    close() { on = finding = false; card.hidden = true; pops.replaceChildren(); for (const id of ['tally', 'mark']) $(id).hidden = true; },
    // Once a frame, after the picture is drawn.
    update({ herd, him, view, logs, asking }, camera, dt) {
      if (finding) { const h = logs[0], d = hypot(h.x - him.x, h.z - him.z); set('lead', 'Sheep to herd'); set('range', d < 16 && sin(him.heading) * (h.x - him.x) + cos(him.heading) * (h.z - him.z) > d * 0.5 ? 'Run through the log' : `${Math.round(d)} m`); drawMap(herd, him, view.yaw + view.turn, logs); }
      if (!on) return; const T = herd.tally;
      if (!card.hidden) { if (!asking) { rested = true; off = 0; } else if (rested && (off += dt) > 0.5) card.hidden = true; }       // it goes if he sets off again
      for (const e of herd.events) {
        if (e.type === 'sent') pop(`+${e.points}`, e, camera);
        else if (e.type === 'home') { pop(`${NAMES[e.kind]}+${e.points}${e.times > 1 ? ` ×${e.times}` : ''}`, { ...e, y: e.y + 0.4 }, camera, true); bump = 1; }
        else if (e.type === 'done') cardAt = 2.6;
      }
      if (cardAt > 0 && (cardAt -= dt) <= 0) showCard(T);
      set('score', number(T.score)); set('count', `${T.home} of ${COUNT} home`); set('time', minutes(T.time)); if (bump) { bump = 0; const s = $('score'); s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); }
      const left = T.times && !T.done ? clamp((T.until - T.time) / TOGETHER, 0, 1) : 0; $('chain').classList.toggle('on', left > 0); if (left > 0) { set('times', `Next one ×${min(MOST, T.times + 1)}`); $('left').style.transform = `scaleX(${left.toFixed(3)})`; }
      drawMap(herd, him, view.yaw + view.turn); placeMark(herd, him, camera);
    },
  };
}
