// The journal: what is on the screen while the game is paused. In the meadow it opens at his map, which fills in as he goes; then what he has found, and the settings. At a game its first page says what to do.
// Each page is a <section> in index.html; to add one, write it there and give it a line in PAGES.
import { height, deep, woods, waves } from './terrain.js';
import { VALE, PLACES, covered, kept, water, TOR } from './vale.js';
import { around } from './stones.js';
import { nearest, OPEN } from './hollow.js';
import { GAMES } from './games.js';
import { atlas, seen, isFound, howMany, ACROSS } from './atlas.js';
import { shelf, BONE, RABBIT, WING } from './shelf.js';
import { rosette, best } from './prizes.js';
import { found } from './finds.js';
import { COUNT, met } from './flutter.js';
import { settings, choose } from './settings.js';
import { DOG } from './anatomy.js';

const { min, max, hypot, round, abs, PI, sqrt } = Math, $ = (id) => document.getElementById(id), N = 384, GOLD = '#e0960f', INK = '#3b2c17', clamp = (v, a, b) => min(b, max(a, v));
const PAGES = [['round', 'How to play', (gaming) => !!gaming], ['map', 'Map', (gaming) => !gaming], ['finds', 'Finds', () => true], ['set', 'Settings', () => true]];

// ---- the land, as on an old map ------------------------------------------------------
// Painted once, the first time it is opened: tinted for what grows there, shaded as if lit from the north-west, with a line every two metres of height.
let land = null; function paintLand() {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), img = g.createImageData(N, N), step = VALE.half * 2 / N, W = N + 1, H = new Float32Array(W * W), at = (i, j) => [VALE.x - VALE.half + (i + 0.5) * step, VALE.z - VALE.half + (j + 0.5) * step];
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) H[j * W + i] = height(...at(i, j));
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * clamp(t, 0, 1));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [x, z] = at(i, j), h = H[j * W + i], right = H[j * W + i + 1], down = H[(j + 1) * W + i], lit = clamp(0.5 + ((right - h) + (down - h)) / step * 0.9, 0, 1), cover = covered(x, z, waves), grass = kept(x, z, waves); let col = [214, 205, 156];
    col = mix(col, [226, 198, 120], deep(x, z) * 0.9); col = mix(col, [150, 168, 104], woods(x, z) * 1.3); if (grass > 1) col = mix(col, [190, 152, 158], grass - 1); col = mix(col, [196, 168, 122], min(1, cover) * 0.9);
    col = col.map((v) => v * (0.74 + 0.46 * lit)); const steep = hypot(right - h, down - h) / step; if (steep > 0.55) col = mix(col, [120, 104, 82], (steep - 0.55) * 1.4);
    if (Math.floor(h / 2) !== Math.floor(right / 2) || Math.floor(h / 2) !== Math.floor(down / 2)) col = mix(col, [110, 84, 48], 0.38); const w = water(x, z, h); if (w !== null) col = mix([126, 164, 176], [84, 128, 150], (w - h) * 0.7);
    img.data.set([...col, 255], (j * N + i) * 4);
  }
  g.putImageData(img, 0, 0); const k = N / (VALE.half * 2), px = (x, z) => [(x - VALE.x + VALE.half) * k, (z - VALE.z + VALE.half) * k]; g.fillStyle = 'rgb(88 76 60 / 0.9)'; around(VALE.x, VALE.z, VALE.half - 4, (s) => { if (s.small && !s.bare) return; const [a, b] = px(s.x, s.z); g.save(); g.translate(a, b); g.rotate(-s.yaw); g.beginPath(); g.ellipse(0, 0, max(0.7, s.a * k), max(0.7, s.b * k), 0, 0, PI * 2); g.fill(); g.restore(); });
  return c;
}
const shade = document.createElement('canvas'); shade.width = shade.height = ACROSS;
const icons = {}; const icon = (n) => (icons[n] ??= (() => { const i = new Image(); i.onload = () => draw(); i.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="#ffd873" color="#ffd873">${GAMES[n].icon}</svg>`)}`; return i; })());
let him = null, marks = [], over = null;
function draw() {
  const c = $('chart'), S = c.clientWidth, dpr = min(devicePixelRatio, 2); if (!S || !him) return; c.width = c.height = round(S * dpr); const g = c.getContext('2d'); g.scale(dpr, dpr); g.imageSmoothingQuality = 'high'; land ??= paintLand(); g.drawImage(land, 0, 0, S, S);
  const k = S / (VALE.half * 2), px = (x, z) => [(x - VALE.x + VALE.half) * k, (z - VALE.z + VALE.half) * k];
  // Blank paper over what he has not seen, worn away softly where he has.
  { const s = shade.getContext('2d'), img = s.createImageData(ACROSS, ACROSS), m = seen().squares; for (let i = 0; i < m.length; i++) img.data.set([236, 224, 190, m[i] ? 0 : 255], i * 4); s.putImageData(img, 0, 0); g.globalAlpha = 0.94; g.filter = `blur(${S / 110}px)`; g.drawImage(shade, -S * 0.01, -S * 0.01, S * 1.02, S * 1.02); g.filter = 'none'; g.globalAlpha = 1; }
  marks = []; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const p of PLACES) { const [x, y] = px(p.x, p.z), known = isFound(p), square = seen().squares[clamp(Math.floor(y / S * ACROSS), 0, ACROSS - 1) * ACROSS + clamp(Math.floor(x / S * ACROSS), 0, ACROSS - 1)]; if (!known && !square) continue; marks.push({ x, y, at: p, name: known ? p.name : 'Somewhere new' });
    g.save(); g.translate(x, y); if (!known) { g.rotate(PI / 4); g.fillStyle = INK; g.fillRect(-6, -6, 12, 12); g.rotate(-PI / 4); g.fillStyle = '#fff3cf'; g.font = '700 11px system-ui'; g.fillText('?', 0, 0.5); } else { g.font = `italic 600 ${S < 380 ? 11.5 : 14}px ui-serif, Georgia, serif`; g.strokeStyle = 'rgb(244 234 204 / 0.85)'; g.lineWidth = 3.5; g.fillStyle = INK; const half = g.measureText(p.name).width / 2 + 4, dx = clamp(0, half - x, S - half - x); g.strokeText(p.name, dx, 0); g.fillText(p.name, dx, 0); } g.restore(); }
  for (const n of Object.keys(GAMES)) { const h = nearest(him.x, him.z, 1, n)[0]?.h; if (!h) continue; const [x, y] = px(h.x, h.z); if (x < 8 || y < 8 || x > S - 8 || y > S - 8) continue; marks.push({ x, y, at: h, name: GAMES[n].lead }); g.fillStyle = INK; g.beginPath(); g.arc(x, y, 11, 0, PI * 2); g.fill(); const i = icon(n); if (i.complete && i.naturalWidth) g.drawImage(i, x - 8, y - 8, 16, 16); }
  if (atlas.pin) { const [x, y] = px(atlas.pin.x, atlas.pin.z); g.strokeStyle = '#8a1f12'; g.fillStyle = '#c8321e'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 20); g.stroke(); g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x + 13, y - 15.5); g.lineTo(x, y - 11); g.fill(); }
  // Him, or which way he is if he has gone off the map.
  { let [x, y] = px(him.x, him.z); const off = x < 0 || y < 0 || x > S || y > S; x = clamp(x, 12, S - 12); y = clamp(y, 12, S - 12); g.save(); g.translate(x, y); g.rotate(off ? Math.atan2(him.x - VALE.x, -(him.z - VALE.z)) : PI - him.heading); g.beginPath(); g.moveTo(0, -11); g.lineTo(7.5, 8); g.lineTo(0, 4); g.lineTo(-7.5, 8); g.closePath(); g.fillStyle = '#fffdf4'; g.strokeStyle = '#8a1f12'; g.lineWidth = 2.4; g.stroke(); g.fill(); g.restore();
    $('chart-note').textContent = over ?? (off ? `${DOG.name} is off the map. The arrow shows which way` : atlas.pin ? 'The compass points to your flag. Press it again to take it away' : 'Press anywhere to put up a flag, and the compass will point to it'); }
}
// What is under a pointer: a mark, or just a place.
function under(e) { const r = $('chart').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, near = marks.map((m) => ({ m, d: hypot(m.x - x, m.y - y) })).sort((a, b) => a.d - b.d)[0]; if (near && near.d < 20) return { x: near.m.at.x, z: near.m.at.z, name: near.m.name }; const k = VALE.half * 2 / r.width; return { x: VALE.x - VALE.half + x * k, z: VALE.z - VALE.half + y * k }; }

// ---- what he has found ----------------------------------------------------------------
const TIER = ['none', 'bronze', 'silver', 'gold'], many = (n) => n.toLocaleString('en');
const PLACE = '<path d="M12 2.500a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7zm0 4.200a2.800 2.800 0 1 1 0 5.600 2.800 2.800 0 0 1 0-5.600z" />';
function showFinds() {
  const stat = (pic, n, of, what) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${pic}</svg><b>${many(n)}${of ? `<small> of ${of}</small>` : ''}</b><span>${what}</span></li>`;
  $('page-finds').innerHTML = `<ul class="stats">${stat(PLACE, howMany(), PLACES.length, 'places')}${stat(WING, met(), COUNT(), 'butterflies')}${stat(RABBIT, found('rabbits').n, 0, 'rabbits')}${stat(BONE, found('bones').n, 0, 'dug up')}</ul>
    <h3>Rosettes</h3><ul class="prizes">${Object.entries(GAMES).map(([id, k]) => { const t = rosette(id), b = best(id); return `<li class="${TIER[t]}"><svg viewBox="0 0 24 24" aria-hidden="true">${k.icon}</svg><span>${k.name}</span><b>${b ? many(b.score) : 'Not yet'}</b></li>`; }).join('')}</ul>${shelf()}`;
}

// ---- settings --------------------------------------------------------------------------
const DIALS = [['volume', 'Sound', 0, 1, 0.05, (v) => (v ? `${round(v * 100)}%` : 'Off')], ['look', 'Look speed', 0.4, 2.2, 0.1, (v) => `${v.toFixed(1)}×`]], SWITCHES = [['steady', 'Steady camera', 'No jolts, and it stays behind him'], ['buzz', 'Vibration', 'On phones that can']];
function laySettings() {
  const box = $('dials'); box.innerHTML = DIALS.map(([k, name, a, b, by]) => `<label class="dial"><span>${name}</span><input type="range" id="set-${k}" min="${a}" max="${b}" step="${by}" /><output></output></label>`).join('') + SWITCHES.map(([k, name, what]) => `<label class="switch${k === 'buzz' ? ' for-touch' : ''}"><span>${name}<small>${what}</small></span><input type="checkbox" role="switch" id="set-${k}" /></label>`).join('');
  for (const [k, , a, b, , say] of DIALS) { const i = $(`set-${k}`), show = () => { i.nextElementSibling.textContent = say(+i.value); i.style.setProperty('--at', `${(i.value - a) / (b - a) * 100}%`); }; i.oninput = () => { choose(k, +i.value); show(); }; i.show = () => { i.value = settings[k]; show(); }; }
  for (const [k] of SWITCHES) { const i = $(`set-${k}`); i.onchange = () => choose(k, i.checked); i.show = () => { i.checked = settings[k]; }; }
}

export function createJournal() {
  const tabs = $('pages'), box = $('pause'); laySettings(); tabs.innerHTML = PAGES.map(([id, name]) => `<button role="tab" id="tab-${id}" aria-controls="page-${id}">${name}</button>`).join('');
  const turn = (id) => { for (const [p] of PAGES) { const on = p === id; $(`page-${p}`).hidden = !on; $(`tab-${p}`).setAttribute('aria-selected', on); $(`tab-${p}`).tabIndex = on ? 0 : -1; } box.dataset.page = id; if (id === 'map') requestAnimationFrame(draw); if (id === 'finds') showFinds(); if (id === 'set') for (const [k] of [...DIALS, ...SWITCHES]) $(`set-${k}`).show(); };
  for (const [id] of PAGES) $(`tab-${id}`).onclick = () => turn(id);
  tabs.onkeydown = (e) => { const way = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!way) return; const all = [...tabs.children].filter((b) => !b.hidden), i = all.indexOf(document.activeElement); const to = all[(i + way + all.length) % all.length]; to.focus(); to.click(); e.preventDefault(); e.stopPropagation(); };
  const chart = $('chart'); chart.onclick = (e) => { const to = under(e), p = atlas.pin; atlas.pin = p && hypot(p.x - to.x, p.z - to.z) < 14 ? null : to; over = null; draw(); }; chart.onpointermove = (e) => { if (e.pointerType === 'touch') return; const name = under(e).name ?? null; if (name !== over) { over = name; draw(); } }; chart.onpointerleave = () => { over = null; draw(); }; addEventListener('resize', () => { if (box.open && box.dataset.page === 'map') draw(); });
  let last = 'map';
  return {
    // Opens it. `gaming` is the game he is at, if any, and `page` the page to open at.
    open(game, gaming, page) { him = game.him; over = null; for (const [id, , when] of PAGES) $(`tab-${id}`).hidden = !when(gaming); $('brief-again').innerHTML = gaming ? GAMES[gaming].brief : ''; turn(page ?? (gaming ? 'round' : last === 'set' ? 'map' : last)); box.showModal(); box.scrollTop = 0; $('resume').focus({ focusVisible: false }); },
    close() { if (box.dataset.page !== 'round') last = box.dataset.page; box.close(); }, get page() { return box.dataset.page; }, turn,
  };
}
