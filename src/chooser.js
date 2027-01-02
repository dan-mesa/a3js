// Choosing who to be, on the opening screen. The dogs stand in a line across the field, each a screen's width from the next, and the camera slides
// along it: by the arrows at either side, the arrow keys, the dots, a swipe or a sideways scroll. The line has no ends. Only one dog is ever drawn:
// they change places halfway between the two, while neither can be seen.
import { DOGS, IDS } from './dogs.js';

const $ = (id) => document.getElementById(id), { abs, sign, max, min, hypot, round } = Math;
const STIFF = 9.5, FAR = 9;            // how briskly it slides; how far from the middle of the field the line may wander before it starts again there
const who = (i) => IDS[((i % IDS.length) + IDS.length) % IDS.length];

// `open()` says whether the opening screen is up. `fade(fn)` does something while the page is dark. `start` is where the first dog stands.
export function createChooser(stage, { open, fade, start = { x: 0, z: 0 } }) {
  // `p` is how far along the camera is, in dogs, from the one who is drawn: half way to the next at 0.5. `goal` is where it is going, and `v` how fast.
  let i = IDS.indexOf(stage.who()), p = 0, v = 0, goal = 0, held = null, waiting = null, gap = 4, wide = 1.3, right = [1, 0]; const spot = { ...start }, calm = matchMedia('(prefers-reduced-motion: reduce)'), alone = IDS.length < 2;
  const chooser = { spot, fresh: false, get slide() { return p * gap; }, get size() { const a = DOGS[who(i)].size, b = DOGS[who(i + (sign(p) || 1))].size; return a + (b - a) * abs(p); } };

  // ---- what it says -------------------------------------------------------------------
  $('dots').innerHTML = IDS.map((id) => `<button aria-label="${DOGS[id].name}"></button>`).join(''); for (const id of ['prev', 'next', 'dots']) $(id).hidden = alone;
  let said = null;
  function say(way = 0) {
    const n = i + goal, id = who(n); if (said === id) return; said = id; $('name').textContent = DOGS[id].name; $('about').textContent = DOGS[id].about; $('best-at').textContent = DOGS[id].best ?? '';
    $('prev').setAttribute('aria-label', `Previous dog: ${DOGS[who(n - 1)].name}`); $('next').setAttribute('aria-label', `Next dog: ${DOGS[who(n + 1)].name}`);
    [...$('dots').children].forEach((d, k) => d.toggleAttribute('aria-current', IDS[k] === id));
    const c = $('who').classList; c.remove('left', 'right'); if (way) { void $('who').offsetWidth; c.add(way < 0 ? 'left' : 'right'); }
  }

  // ---- bringing them in -----------------------------------------------------------------
  const fetch = (id) => stage.dog.fetch(id).then(() => stage.dog.warm(id));
  // The two beside him are brought in ahead of time, unless the connection is one to go easy on.
  const ahead = () => { if (!alone && !navigator.connection?.saveData) for (const k of [1, -1]) fetch(who(i + k)).catch(() => {}); };
  // Resolves once whoever it is going to is here.
  chooser.ready = () => fetch(who(i + goal));
  function want(id) {
    if (waiting === id) return; waiting = id; $('who').classList.add('wait');
    fetch(id).catch((e) => { console.warn(e); p = min(0.5, max(-0.5, p)); goal = 0; held = null; say(); }).finally(() => { waiting = null; $('who').classList.remove('wait'); });
  }

  // ---- moving along ---------------------------------------------------------------------
  function become(n, way) { i = n; stage.swap(who(i)); stage.field.plantAt(spot.x, spot.z); chooser.fresh = true; say(way); ahead(); }
  function go(by) {
    if (alone || !open() || held) return;
    if (calm.matches) { const n = i + by; fetch(who(n)).then(() => { if (open()) fade(() => { p = v = goal = 0; become(n); }); }, (e) => console.warn(e)); return; }
    goal = max(-IDS.length, min(IDS.length, round(goal) + by)); say(by);
  }
  // Ends the slide at once, for when something else is about to begin: he is whoever it was going to, if that dog is here yet. See ready().
  chooser.settle = () => { const n = stage.dog.has(who(i + goal)) ? i + goal : i; p = v = goal = 0; held = null; if (n !== i) become(n); say(); };
  // Back to the middle of the field, where the film and the games leave off.
  chooser.home = () => { Object.assign(spot, start); stage.field.plantAt(spot.x, spot.z); chooser.fresh = true; };
  // Call every frame it is up. `across` is half the width of the view where he stands, in metres, and `to` which way is right.
  chooser.step = (dt, across, to) => {
    wide = across; right = to; if (!p && !v && !goal && !held) gap = 2 * (wide + 0.82 * max(...IDS.map((id) => DOGS[id].size)));
    for (let left = min(dt, 0.1); left > 0; left -= 1 / 120) {
      const h = min(left, 1 / 120); if (!held) { v += (STIFF * STIFF * (goal - p) - 2 * STIFF * v) * h; p += v * h; }
      while (abs(p) > 0.5) {
        const way = sign(p), id = who(i + way); if (!stage.dog.has(id)) { p = way * 0.5; v = 0; want(id); break; }     // waits out of sight until he is here
        p -= way; goal -= way; if (held) held.p -= way; spot.x += right[0] * gap * way; spot.z += right[1] * gap * way; if (hypot(spot.x - start.x, spot.z - start.z) > FAR) Object.assign(spot, start); become(i + way, held ? way : 0);
      }
    }
    if (!held && abs(goal - p) < 0.0005 && abs(v) < 0.002) { p = goal; v = 0; }
  };

  // ---- hands ------------------------------------------------------------------------------
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  [...$('dots').children].forEach((d, k) => { d.onclick = () => { const n = IDS.length, now = (((i + round(goal)) % n) + n) % n, by = k - now; go(abs(by) > n / 2 ? by - sign(by) * n : by); }; });
  addEventListener('keydown', (e) => { if (!open() || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else return; e.preventDefault(); });
  const canvas = stage.renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => { if (alone || !open() || calm.matches || held || e.button) return; held = { id: e.pointerId, x: e.clientX, p, at: e.timeStamp }; v = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (held?.id !== e.pointerId) return; const to = held.p - ((e.clientX - held.x) / innerWidth) * ((2 * wide) / gap), dt = max(1, e.timeStamp - held.at) / 1000;
    v += ((to - p) / dt - v) * min(1, dt * 25); held.at = e.timeStamp; p = max(-1, min(1, to));
  });
  const drop = (e) => { if (held?.id !== e.pointerId) return; if (e.timeStamp - held.at > 80) v = 0; held = null; const way = abs(v) > 0.6 ? sign(v) : abs(p) > 0.16 ? sign(p) : 0; goal = way && way !== -sign(p) ? way : 0; v = max(-6, min(6, v)); say(goal); };
  canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  let scrolled = 0, lately = 0;       // one dog for each flick of a trackpad, however long it coasts
  addEventListener('wheel', (e) => {
    if (!open() || abs(e.deltaX) <= abs(e.deltaY)) return; e.preventDefault(); const quiet = e.timeStamp - lately > 160; lately = e.timeStamp; if (quiet) scrolled = 0; if (scrolled === null) return;
    scrolled += e.deltaX; if (abs(scrolled) > 30) { go(sign(scrolled)); scrolled = null; }
  }, { passive: false });

  say(); if (alone) return chooser;
  setTimeout(ahead, 600);            // once the first has been drawn. Waiting for an idle moment would not do: on a slow machine there may be none
  return chooser;
}
