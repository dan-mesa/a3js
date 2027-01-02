// What the game puts on the screen: a round map that points him to the nearest hollow logs while he wanders, and at a game shows what matters there,
// with the score, a marker over where to go, points that float up, and the card at the end. What each game has to say is in games.js.
import * as THREE from 'three';
import { origin, height } from './terrain.js';
import { nearest } from './hollow.js';
import { GAMES } from './games.js';
import { award } from './prizes.js';
import { found } from './finds.js';
import { DOG } from './anatomy.js';

const { sin, cos, hypot, min, max, PI } = Math, clamp = (x, a, b) => min(b, max(a, x));
const $ = (id) => document.getElementById(id), number = (n) => n.toLocaleString('en');
const WIDE = 70;  // metres from the middle of the map to its edge, in the meadow
const GOLD = '#ffc94d', CREAM = '#fffdf4', NAMES = Object.keys(GAMES);

export function createTally() {
  const map = $('map'), g = map.getContext('2d'), mark = $('mark'), pops = $('pops'), card = $('card'), at = new THREE.Vector3(), shown = {};
  const set = (id, text) => { if (shown[id] !== text) { shown[id] = text; $(id).textContent = text; } }; let on = null, finding = false, cardAt = 0, bump = 0, rested = false, off = 0;

  // Each game's picture, for the map: all the logs may be as near as each other, so a dot would not say which is which.
  const pictures = Object.fromEntries(NAMES.map((n) => { const i = new Image(); i.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="${GOLD}" color="${GOLD}">${GAMES[n].icon}</svg>`)}`; return [n, i]; }));

  // A place in the world, in pixels on the page. z is 1 or more behind the lens.
  const project = (x, y, z, camera) => { at.set(x - origin.x, y, z - origin.z).project(camera); return { x: (at.x * 0.5 + 0.5) * innerWidth, y: (0.5 - at.y * 0.5) * innerHeight, behind: at.z > 1 }; };
  $('find').innerHTML = NAMES.map((n) => `<span data-game="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${GAMES[n].icon}</svg><span><b>${GAMES[n].lead}</b><span id="to-${n}"></span></span></span>`).join('');
  // What he has found in the meadow, under the map. Nothing shows until there is something to count.
  const count = (what) => { const n = found(what).n; $(`got-${what}`).closest('span').hidden = !n; set(`got-${what}`, number(n)); };
  const FURS = { brown: '#c79a68', black: '#1c1512', white: '#fffdf4' };
  function pop(text, e, camera, look) {
    const p = project(e.x, e.y, e.z, camera), el = document.createElement('b'); el.textContent = text; if (look) el.className = look; if (p.behind) { p.x = innerWidth / 2; p.y = innerHeight * 0.4; }
    el.style.left = `${clamp(p.x, 70, innerWidth - 70)}px`; el.style.top = `${clamp(p.y, 130, innerHeight - 120)}px`; pops.append(el); el.onanimationend = () => el.remove();
  }

  // Drawn with the way the camera looks at the top, and him in the middle.
  function drawMap(rules, him, yaw, logs, rabbits) {
    const size = map.clientWidth, dpr = min(devicePixelRatio, 2), S = Math.round(size * dpr); if (!S) return; if (map.width !== S) map.width = map.height = S; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, size, size);
    const R = size / 2, rim = finding ? 9 : 7, k = (R - rim) / (finding ? WIDE : on.board.reach), place = (x, z, loose) => { const dx = x - him.x, dz = z - him.z, a = -dx * cos(yaw) + dz * sin(yaw), b = dx * sin(yaw) + dz * cos(yaw), d = hypot(a, b) * k, far = d > R - rim && !loose ? (R - rim) / d : 1; return [R + a * k * far, R - b * k * far, far < 1]; };
    const dot = (x, y, r, fill, edge) => { g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 1.4; g.stroke(); } };
    g.strokeStyle = 'rgb(255 255 255 / 0.14)'; g.lineWidth = 1; for (const r of finding ? [25, 50] : [20, 40]) { g.beginPath(); g.arc(R, R, r * k, 0, PI * 2); g.stroke(); }
    // The way in, or out: the end of a log.
    const hole = (h, r) => { const [x, y, away] = place(h.x, h.z); dot(x, y, r, '#1d140c', away ? GOLD : 'rgb(255 253 244 / 0.8)'); };
    if (finding && rabbits) for (const r of rabbits) { if (r.state === 'down') continue; const [x, y, away] = place(r.x, r.z); if (!away) dot(x, y, r.state === 'bolt' ? 2.9 : 2.1, FURS[r.coat], r.coat === 'black' ? CREAM : null); }
    if (finding) { logs.slice().reverse().forEach((h, i, a) => { const first = i === a.length - 1, r = first ? 8 : 7, p = pictures[h.game], [x, y] = place(h.x, h.z); g.globalAlpha = first ? 1 : 0.8; dot(x, y, r, '#1d140c', first ? GOLD : null); if (p.complete && p.naturalWidth) g.drawImage(p, x - r * 0.72, y - r * 0.72, r * 1.44, r * 1.44); }); g.globalAlpha = 1; } else on.board.draw(rules, { g, R, k, place, dot, hole, him });
    const a = yaw - him.heading; g.save(); g.translate(R, R); g.rotate(a); g.beginPath(); g.moveTo(0, -7); g.lineTo(4.6, 5); g.lineTo(0, 2.6); g.lineTo(-4.6, 5); g.closePath(); g.fillStyle = GOLD; g.strokeStyle = 'rgb(22 26 14 / 0.7)'; g.lineWidth = 1; g.fill(); g.stroke(); g.restore();
  }
  // Sits over where he should go when that is in view, and otherwise waits at the edge of the page on the side to turn to. When the round is over it shows the way out.
  function placeMark(rules, him, camera) {
    const out_ = rules.done, { x: tx, z: tz } = rules.way, to = out_ ? { x: tx, z: tz, high: 3, near: 3, lined: false } : on.board.goal(rules), near = to.near, d = hypot(to.x - him.x, to.z - him.z), hide = d < near + 4 || (out_ && (cardAt > 0 || !card.hidden)); mark.classList.toggle('exit', out_); mark.classList.toggle('gone', hide); if (hide) return;
    const p = project(to.x, height(to.x, to.z) + to.high, to.z, camera), W = innerWidth, H = innerHeight, x0 = out_ ? 84 : 46, y0 = W < 560 ? 132 : 38; let x = p.x, y = p.y; const out = p.behind || x < x0 || x > W - x0;
    if (out) { const side = (p.behind ? -1 : 1) * (p.x - W / 2) < 0 ? -1 : 1; x = side < 0 ? x0 : W - x0; y = H * 0.42; $('point').style.transform = `rotate(${side < 0 ? 180 : 0}deg)`; } else y = clamp(y, y0, H * 0.6);
    mark.classList.toggle('out', out); mark.classList.toggle('left', out && x < W / 2); mark.classList.toggle('lined', to.lined); mark.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; set('away', `${out_ ? 'Way out, ' : ''}${Math.round(max(0, d - near))} m`);
  }
  // What is said of the rabbits, and of what he digs up. The first he puts up when he has never caught one says what to do about it.
  const told = (e) => (e.type === 'caught' ? { text: e.text, look: 'big' } : e.type === 'bolt' && e.first && !found('rabbits').n ? { text: 'A rabbit! Sprint after it', look: 'slow' } : e.type === 'under' && e.close ? { text: 'Gone to ground', look: 'bad' } : e.type === 'scent' && found('bones').n < 3 ? { text: 'A scent! Follow the wisps', look: 'slow' } : e.type === 'dug' ? { text: e.text, look: 'big' } : null);
  function showCard(rules) {
    $('brief').classList.add('gone'); const T = rules.tally;
    const { was, best, better } = award(NAMES.find((n) => GAMES[n] === on), T);
    card.className = `card ${T.rosette.toLowerCase()}`; $('won').textContent = `${T.rosette} rosette`; $('took').textContent = on.board.took(rules); $('rerun').textContent = on.again;
    $('parts').innerHTML = on.board.parts(rules).map(([k, n]) => `<dt>${k}</dt><dd>${number(n)}</dd>`).join('');
    $('sum').textContent = number(T.score); $('best').textContent = best ? (was ? `${DOG.name}’s best yet. It was ${number(was.score)}.` : `${DOG.name}’s first round. That is the one to beat.`) : `${DOG.name}’s best is ${number(was.score)}.`; if (better) $('best').textContent += ' The rosette now hangs on its signpost.'; card.hidden = false; rested = false; off = 0;
  }

  return {
    // While he wanders: just the map.
    find() { this.close(); for (const k in shown) delete shown[k]; finding = true; $('tally').classList.add('finding'); $('tally').hidden = false; },
    open(kind) { on = kind; finding = false; $('tally').classList.remove('finding'); cardAt = 0; card.hidden = true; pops.replaceChildren(); for (const id of ['tally', 'mark']) $(id).hidden = false; for (const k in shown) delete shown[k]; },
    close() { on = null; finding = false; card.hidden = true; pops.replaceChildren(); for (const id of ['tally', 'mark']) $(id).hidden = true; },
    // Once a frame, after the picture is drawn.
    update({ play, him, view, events, asking, warren }, camera, dt) {
      if (finding) {                                                             // the nearest log for each game, nearest first
        const all = NAMES.map((n) => ({ n, ...nearest(him.x, him.z, 1, n)[0] })).filter((l) => l.h).sort((p, q) => Math.round(p.d) - Math.round(q.d));   // in whole metres, or the order would be down to chance where he sets out
        for (const n of NAMES) { const i = all.findIndex((l) => l.n === n), el = $(`to-${n}`).closest('[data-game]'); el.style.order = i; el.hidden = i < 0; }
        all.forEach(({ n, h, d }) => set(`to-${n}`, d < 16 && sin(him.heading) * (h.x - him.x) + cos(him.heading) * (h.z - him.z) > d * 0.5 ? 'Run in' : `${Math.round(d)} m`)); drawMap(null, him, view.yaw + view.turn, all.map((l) => l.h), warren.rabbits); count('rabbits'); count('bones');
        for (const e of events) { const say = told(e); if (say) { pop(say.text, { x: e.x, y: e.y + 0.9, z: e.z }, camera, say.look); if (e.type === 'caught' || e.type === 'dug') { const s = $(e.type === 'dug' ? 'got-bones' : 'got-rabbits'); s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); } } }
      }
      if (!on) return; const T = play.tally, board = on.board;
      if (!card.hidden) { if (!asking) { rested = true; off = 0; } else if (rested && (off += dt) > 0.5) card.hidden = true; }       // it goes if he sets off again
      for (const e of events) {
        if (e.type === 'done') cardAt = 2.6; else if (e.type === 'shut') pop('The round is still on. Pause to leave it.', { x: him.x, y: height(him.x, him.z) + 1.3, z: him.z }, camera, 'slow');
        const say = board.says(e); if (say) { pop(say.text, { ...e, y: e.y + (say.up ?? 0) }, camera, say.bad ? 'bad' : say.big ? 'big' : ''); if (say.big || e.type === 'clear') bump = 1; }
      }
      if (cardAt > 0 && (cardAt -= dt) <= 0) showCard(play);
      set('score', number(T.score)); set('count', board.count(play)); set('time', board.clock(T.time)); if (bump) { bump = 0; const s = $('score'); s.classList.remove('bump'); void s.offsetWidth; s.classList.add('bump'); }
      const chain = board.chain(play); $('chain').classList.toggle('on', !!chain); if (chain) { set('times', chain.text); $('chain').classList.toggle('lasting', chain.left === undefined); $('chain').classList.toggle('tell', !!chain.tell); $('left').style.transform = `scaleX(${clamp(chain.left ?? 1, 0, 1).toFixed(3)})`; }
      drawMap(play, him, view.yaw + view.turn); placeMark(play, him, camera);
    },
  };
}
