// The games he can run to, each at the far end of a hollow log. For each: its rules, how it is drawn, and what is said about it. Which log leads where is in hollow.js (LEADS), and
// what its signpost and kite show in log.js (MARKS). To add one, give it a name in all three.
//
// Rules are a class that takes { block } and has: on, running, events, way (the log he comes and goes by), logs (every log there), begin(), end(), step(him), block(x, z, r, him),
// pace(him), sky (if the lens must look higher at times), lying (what presses the grass down), done, busy (whether leaving now would lose something) and tally: { score, time, rosette, best }.
// `keep` is where prizes.js keeps the best round and rosette, and `rosettes` the least score for each rosette, best first: [['Gold', 5000], ...]. The rosette then hangs on the signposts by itself.
// `brief` says what to do, and `short` says it in a line or two for a touch screen, where there is little room. `tight` lets a thumb turn him as hard as the keys do, and `rim` is for a game where the stick at its rim makes him run.
// `prompt` is for a game where the clock starts soon: what to do is shown at once. Scenery is a function of (renderer, rules) that gives a group with show(rules, x, z, camera, glow, light), cheer(event, time) and hide().
import { Herd, FOLD, WAY, COUNT, TOGETHER, MOST, ROSETTES as HERD_ROSETTES } from './herd.js';
import { createFlock } from './sheep.js';
import { Ring, ROUTE, BEGIN, FINISH, COUNT as THINGS, FAULT, ROSETTES as RING_ROSETTES } from './ring.js';
import { createCourse } from './hurdles.js';
import { Chase, BOWS, ROSETTES as KITE_ROSETTES } from './chase.js';
import { createKite } from './kite.js';
import { Throw, COUNT as DISCS, ROSETTES as THROW_ROSETTES } from './throw.js';
import { createThrow } from './disc.js';
import { Search, WAY as LAIR, WIND, THINGS as FINDS, ROSETTES as BRAMBLE_ROSETTES } from './search.js';
import { createWool } from './wool.js';
import { Picnic, COUNT as TREATS, ROSETTES as PICNIC_ROSETTES } from './picnic.js';
import { createGeese } from './geese.js';
import { woods, deep, height, GROWN, LAWN, CLUMPS, VIEW } from './terrain.js';

const { min, max, PI } = Math, CREAM = '#fffdf4', GOLD = '#ffc94d';
const minutes = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, tenths = (t) => { const n = Math.floor(t * 10 + 1e-6); return `${Math.floor(n / 600)}:${String(Math.floor(n / 10) % 60).padStart(2, '0')}.${n % 10}`; };
const SHEEP = { black: 'The black sheep! ', lamb: 'A lamb! ', ewe: '' };
// Woods and tall grass, for the map: what grows in each square of PLOT metres, remembered.
const PLOT = 5, plots = new Map(), plot = (i, j) => { const key = i * 100003 + j; let p = plots.get(key); if (p === undefined) { const x = (i + 0.5) * PLOT, z = (j + 0.5) * PLOT; p = woods(x, z) > 0.12 ? 'rgb(28 66 22 / 0.85)' : deep(x, z) > 0.35 ? 'rgb(214 186 96 / 0.5)' : null; if (plots.size > 20000) plots.clear(); plots.set(key, p); } return p; };
const many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;

export const GAMES = {
  herd: {
    Rules: Herd, scenery: createFlock, name: 'The Sheepfold', lead: 'Sheep to herd', stop: 'Stop herding', again: 'Herd again', keep: 'dog-in-a-field.herding', rosettes: HERD_ROSETTES, wide: 1,
    icon: '<path d="M8.6 5.6a3.3 3.3 0 0 1 5.2-.5 3.2 3.2 0 0 1 4.9 2 3.2 3.2 0 0 1 1.5 5.4 3 3 0 0 1-2.4 3.9v3a.9.9 0 0 1-1.8 0v-2.6a3.4 3.4 0 0 1-3.8.3v2.3a.9.9 0 0 1-1.8 0v-3a3 3 0 0 1-2.5-2.9c-2.3.6-4.9.1-5.3-1.7-.3-1.3.7-2 1.9-2.3C5 6.9 6.5 5.4 8.6 5.6z" />',
    brief: 'Ten sheep have strayed. Get behind them and drive them to the flags. <span class="if-keys">With a sheep between him and home, he barks and it runs.</span> Bring them in together for more points.',
    short: 'Get behind the sheep and drive them to the flags.',
    call: () => ({ type: Math.random() < 0.3 ? 'maa' : 'baa', rate: 0.9 + Math.random() * 0.2 }),       // what can be heard from the other end of the log
    // What goes on the screen. tally.js puts it there.
    board: {
      reach: 52, clock: minutes, count: ({ tally }) => `${tally.home} of ${COUNT} home`,
      chain: ({ tally: T }) => (T.times && !T.done ? { left: (T.until - T.time) / TOGETHER, text: `Next one ×${min(MOST, T.times + 1)}` } : null),
      goal: (herd) => ({ x: FOLD.x, z: FOLD.z, high: 7.1, near: FOLD.r, lined: herd.line.length > 0 }),               // the marker sits over the flag
      draw(herd, { g, R, k, place, dot, hole }) {
        hole(WAY, 3.5); const [fx, fy, off] = place(FOLD.x, FOLD.z), r = max(5.5, FOLD.r * k); if (herd.line.length) { g.setLineDash([3, 3]); g.strokeStyle = GOLD; g.lineWidth = 1.5; g.beginPath(); g.moveTo(R, R); g.lineTo(fx, fy); g.stroke(); g.setLineDash([]); }
        dot(fx, fy, off ? 4 : r, off ? GOLD : 'rgb(255 201 77 / 0.35)', GOLD);
        for (const s of herd.sheep) { if (s.home) continue; const [x, y, away] = place(s.x, s.z); g.globalAlpha = away ? 0.6 : 1; dot(x, y, s.kind === 'lamb' ? 2.1 : 3.1, s.kind === 'black' ? '#1c1512' : CREAM, s.kind === 'black' ? CREAM : null); } g.globalAlpha = 1;
      },
      says: (e) => (e.type === 'sent' ? { text: `+${e.points}` } : e.type === 'home' ? { text: `${SHEEP[e.kind]}+${e.points}${e.times > 1 ? ` ×${e.times}` : ''}`, big: true, up: 0.4 } : null),
      took: ({ tally: T }) => `All ${COUNT} home in ${minutes(T.time)}`,
      parts: ({ tally: T }) => [['Sheep brought home', T.parts.sheep], [`Kept together${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.together], ['Barks that sent them on', T.parts.barks], ['Time to spare', T.parts.time]],
    },
  },
  ring: {
    Rules: Ring, scenery: createCourse, name: 'The Show Ring', lead: 'Show ring', stop: 'Leave the ring', again: 'Run again', keep: 'dog-in-a-field.ring', rosettes: RING_ROSETTES, wide: 0.9, tight: true,
    icon: '<path d="M4 3.6a1 1 0 0 1 2 0v2.2h12V3.6a1 1 0 0 1 2 0V20a1 1 0 0 1-2 0v-2.4H6V20a1 1 0 0 1-2 0zM6 8v3h12V8zm0 5.2v2.3h12v-2.3z" />',
    prompt: true,
    brief: `Follow the gold arrow. Jump so that he is highest over the bar, and follow the gold line between the poles. Clean runs multiply your points. A knocked bar costs ${FAULT} seconds.`,
    short: 'Follow the gold arrow. Jump the bars, and weave the poles along the gold line.',
    call: () => ({ type: 'yap', rate: 0.8 + Math.random() * 0.7 }),
    board: {
      reach: 44, clock: tenths, count: (ring) => (ring.going || ring.done ? `${ring.tally.next} of ${THINGS}` : 'Cross the start'),
      chain: ({ tally: T }) => (T.times && !T.done && T.next < THINGS ? { text: `Next one ×${min(5, T.times + 1)}` } : null),
      goal: (ring) => { const o = ring.next, p = o.kind === 'weave' ? ring.poles[ring.weaving?.pole ?? 0] : o; return { x: p.x, z: p.z, high: o.kind === 'gate' ? 3.5 : o.kind === 'tunnel' ? 2.9 : 1.75, near: 0, lined: false }; },
      draw(ring, { g, place, dot, hole }) {
        hole(ring.way, 3.5); const line = (a, b, tone, wide) => { g.strokeStyle = tone; g.lineWidth = wide; g.beginPath(); ROUTE.forEach((p, i) => { if (p.at < a || p.at > b) return; const [x, y] = place(p.x, p.z, true); if (i && ROUTE[i - 1].at >= a) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); };
        const n = ring.going ? ring.tally.next + 1 : 0, all = [BEGIN, ...ring.course, FINISH]; line(n, THINGS + 1, 'rgb(255 253 244 / 0.30)', 1.5); if (!ring.done) line(n - 1, n, GOLD, 2);
        all.forEach((o, i) => { const on = i === n && !ring.done, wide = o.kind === 'weave' ? 0 : 3, along = (o.from + o.to) / 2, c = place(o.x + o.s * along, o.z + o.c * along, true), ends = o.kind === 'weave' || o.kind === 'tunnel' ? [[o.from, 0], [o.to, 0]] : [[0, -wide], [0, wide]];
          g.globalAlpha = i < n || ring.done ? 0.35 : 1; g.strokeStyle = on ? GOLD : CREAM; g.lineWidth = o.kind === 'tunnel' ? 5 : on ? 3 : 2; if (o.kind === 'weave') g.setLineDash([2, 2.5]); g.beginPath(); ends.forEach(([a, b], j) => { const [x, y] = place(o.x + o.s * a + o.c * b, o.z + o.c * a - o.s * b, true); g[j ? 'lineTo' : 'moveTo'](x, y); }); g.stroke(); g.setLineDash([]); if (on) dot(c[0], c[1], 2.6, GOLD); });
        g.globalAlpha = 1;
      },
      says: (e) => (e.type === 'clear' ? { text: `${e.neat ? 'Perfect! ' : ''}+${e.points}`, big: e.neat || e.times > 2 } : e.type === 'knock' && e.seconds ? { text: `Bar down, +${e.seconds} s`, bad: true } : e.type === 'missed' ? { text: `${e.n > 1 ? `${e.n} missed` : 'Missed one'}, +${e.seconds} s`, bad: true } : e.type === 'slip' ? { text: `Wrong side, +${e.seconds} s`, bad: true } : null),
      took: ({ tally: T }) => { const wrong = [T.faults && many(T.faults, 'bar') + ' down', T.slips && many(T.slips, 'pole') + ' wrong', T.missed && `${T.missed} missed`].filter(Boolean); return `Round in ${tenths(T.time)}, ${wrong.length ? wrong.join(', ') : 'all clear'}`; },
      parts: ({ tally: T }) => [['Done cleanly', T.parts.clear], [`In a row${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.row], ['Perfect jumps', T.parts.neat], ['Time to spare', T.parts.time]],
    },
  },  kite: {
    Rules: Chase, scenery: createKite, name: 'The Runaway Kite', lead: 'Runaway kite', stop: 'Stop the chase', again: 'Chase again', keep: 'dog-in-a-field.kite', rosettes: KITE_ROSETTES, wide: 0.9, up: 1,
    icon: '<path d="M14 2l6 7-9.5 8L6.5 6zM9.6 17.6c-1.5.4-1.6 1.6-3 1.8-1.1.2-1.7-.5-2.8-.2a.9.9 0 0 0 .5 1.7c.8-.2 1.5.5 2.7.3 2-.3 2-1.7 3.2-2z" />',
    prompt: true,
    brief: 'Chase the kite, round the woods and tall grass. When its tail dips, get under it and leap as the ring turns gold. Five bows bring it down.',
    short: 'Chase the kite. Get under its tail and leap as the ring turns gold.',
    call: () => ({ type: 'flap', rate: 0.8 + Math.random() * 0.3, gain: 1.6 }),
    board: {
      reach: 58, clock: tenths, count: (chase) => (chase.going || chase.done ? `${chase.tally.bows} of ${BOWS} bows` : 'Run to the kite'),
      chain: ({ tally: T }) => (T.times && !T.done ? { text: `Next one ×${min(BOWS, T.times + 1)}` } : null),
      goal: ({ kite, ripe }) => ({ x: kite.x, z: kite.z, high: kite.y - height(kite.x, kite.z) + 1.5, near: 6, lined: ripe }),
      draw(chase, { g, R, k, place, dot, hole, him }) {
        const n = Math.ceil(this.reach / PLOT), ci = Math.floor(him.x / PLOT), cj = Math.floor(him.z / PLOT), s = PLOT * k + 0.8; for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) { const tone = plot(i, j); if (!tone) continue; const [x, y, away] = place((i + 0.5) * PLOT, (j + 0.5) * PLOT); if (away) continue; g.fillStyle = tone; g.fillRect(x - s / 2, y - s / 2, s, s); }
        hole(chase.way, 3.5); if (chase.done) return; const [x, y, away] = place(chase.tip.x, chase.tip.z); if (!away) { g.setLineDash([3, 3]); g.strokeStyle = GOLD; g.lineWidth = 1.5; g.beginPath(); g.moveTo(R, R); g.lineTo(x, y); g.stroke(); g.setLineDash([]); }
        g.beginPath(); for (const [a, b] of [[0, -6.5], [4.6, -1], [0, 6.5], [-4.6, -1]]) g.lineTo(x + a, y + b); g.closePath(); g.fillStyle = '#d8402c'; g.fill(); g.strokeStyle = CREAM; g.lineWidth = 1.4; g.stroke();
      },
      says: (e) => (e.type === 'clear' ? { text: `${e.neat ? 'Perfect! ' : ''}+${e.points}`, big: true } : e.type === 'missed' ? { text: 'Just missed', bad: true } : e.type === 'away' ? { text: 'The wind has it again', bad: true } : null),
      took: ({ tally: T }) => `Kite caught in ${tenths(T.time)}, ${T.missed ? many(T.missed, 'leap') + ' missed' : 'no leap missed'}`,
      parts: ({ tally: T }) => [['Bows caught', T.parts.bows], [`In a row${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.row], ['Perfect leaps', T.parts.neat], ['Time to spare', T.parts.time]],
    },
  },
  throw: {
    Rules: Throw, scenery: createThrow, name: 'The Long Throw', lead: 'Flying discs', stop: 'Leave the field', again: 'Throw again', keep: 'dog-in-a-field.throw', rosettes: THROW_ROSETTES, wide: 1, up: 1,
    icon: '<path fill-rule="evenodd" d="M12.9 5.2c5-1.5 9.3-.9 9.800 1.200.6 2.300-3.300 5.200-8.300 6.600s-9.300.8-9.900-1.400c-.5-2.200 3.400-5 8.400-6.400zm.5 1.900c-3 .8-5.200 2.200-4.900 3.200.2 1 2.800 1.100 5.700.300s5.100-2.200 4.900-3.200c-.3-1-2.800-1.100-5.700-.3zM4.700 14.300c2 1.500 6.100 1.700 10.300.500 3.500-.9 6.400-2.600 7.700-4.400.1 2.300-3.500 5-8.200 6.300-5 1.300-9.300.6-9.800-1.500zM2.600 18.700l5.400 1.500a.8.8 0 0 1-.4 1.600l-5.400-1.500a.8.8 0 0 1 .4-1.600z" />',
    prompt: true,
    brief: 'Stand in the ring to have a disc thrown. Follow the arrow, but watch the wind: it bends every flight. Leap as the circle turns gold.',
    short: 'Stand in the ring, then follow the arrow. Leap as the circle turns gold.',
    call: () => ({ type: 'yap', rate: 0.8 + Math.random() * 0.7 }),
    board: {
      reach: 48, clock: () => '', count: ({ tally: T, going }) => (T.done ? `${T.caught} of ${DISCS} caught` : going ? `Throw ${T.n + 1} of ${DISCS}` : 'Go to the ring'),
      chain: ({ tally: T }) => (T.times && !T.done ? { text: `Next one ×${min(5, T.times + 1)}` } : null),
      goal: ({ mode, disc: d, from, ripe }) => (mode === 'fly' ? { x: d.x, z: d.z, high: d.up + 1, near: 0, lined: ripe } : { ...from.ring, high: 2, near: 2.6, lined: false }),
      draw(game, { g, R, k, place, dot, hole, him }) {
        hole(game.way, 3.5); if (game.done) return; const { mode, disc: d, air } = game, flying = mode === 'fly';
        const [rx, ry, off] = place(game.from.ring.x, game.from.ring.z); if (!flying) dot(rx, ry, off ? 4 : max(5, 2.6 * k), off ? GOLD : 'rgb(255 201 77 / 0.35)', GOLD);
        if (flying) { const p = game.spot(), [x, y, away] = place(p.x, p.z), [dx, dy] = place(d.x, d.z); g.setLineDash([3, 3]); g.strokeStyle = GOLD; g.lineWidth = 1.5; g.beginPath(); g.moveTo(dx, dy); g.lineTo(x, y); g.stroke(); g.setLineDash([]); dot(x, y, away ? 3.5 : 5, 'rgb(255 201 77 / 0.35)', GOLD); dot(dx, dy, 3.4, '#d8402c', CREAM); }
        // The wind: two arrows on the map, longer the harder it blows.
        const v = Math.hypot(air.x, air.z); if (v > 0.5) { const [ax, ay] = place(him.x + air.x, him.z + air.z, true), l = Math.hypot(ax - R, ay - R) || 1, ux = (ax - R) / l, uy = (ay - R) / l, long = 7 + v * 1.5; g.strokeStyle = 'rgb(206 232 255 / 0.85)'; g.lineWidth = 1.6; g.lineCap = 'round';
          for (const s of [-1, 1]) { const cx = R - uy * s * R * 0.46, cy = R + ux * s * R * 0.46, a = long * 0.5; g.beginPath(); g.moveTo(cx - ux * a, cy - uy * a); g.lineTo(cx + ux * a, cy + uy * a); g.lineTo(cx + ux * (a - 4) - uy * 3, cy + uy * (a - 4) + ux * 3); g.moveTo(cx + ux * a, cy + uy * a); g.lineTo(cx + ux * (a - 4) + uy * 3, cy + uy * (a - 4) - ux * 3); g.stroke(); } g.lineCap = 'butt'; }
      },
      says: (e) => (e.type === 'clear' ? { text: `${e.neat ? 'Sky high! ' : ''}${e.metres} m  +${e.points}`, big: e.neat || e.times > 2 } : e.type === 'missed' ? { text: 'Down it goes', bad: true } : null),
      took: ({ tally: T }) => (T.caught ? `${T.caught} of ${DISCS} caught, the longest at ${T.farthest} m` : 'Not one caught this time'),
      parts: ({ tally: T }) => [['Metres flown', T.parts.long], ['High catches', T.parts.high], [`In a row${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.row]],
    },
  },
  bramble: {
    Rules: Search, scenery: createWool, name: 'Lost Bramble', lead: 'Lost Bramble', stop: 'Stop looking', again: 'Look again', keep: 'dog-in-a-field.bramble', rosettes: BRAMBLE_ROSETTES, wide: 0.8,
    icon: '<path d="M12 7.400c2.700 0 4 1.700 4 4.300 0 3.500-1.800 8.100-4 8.100s-4-4.600-4-8.100c0-2.600 1.300-4.300 4-4.300z" /><path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" d="M8.300 6.600C5.400 4.200 2.100 6.300 2.200 9.700c.1 2.900 2.800 4.200 4.300 2.800 1.100-1 .6-2.700-.7-2.700M15.700 6.600c2.900-2.400 6.200-.3 6.100 3.100-.1 2.900-2.800 4.200-4.300 2.800-1.100-1-.6-2.700.7-2.700" />',
    prompt: true,
    brief: 'Bramble is lost in the tall grass. Follow the blue wisps of his scent into the wind. If he loses it, try left or right, across the wind, or jump to catch it from farther off.',
    short: 'Follow the blue wisps of scent into the wind to find Bramble.',
    call: () => ({ type: 'squeak', rate: 0.92 + Math.random() * 0.16, gain: 0.7 }),
    board: {
      reach: 46, clock: minutes, count: ({ tally: T }) => `${T.found} of ${FINDS} found`,
      chain: (search) => { const text = search.word; return text ? { left: search.keen, text, tell: true } : null; },
      goal: () => ({ x: 0, z: 0, high: 0, near: Infinity, lined: false }),                                          // finding it is the game, so nothing marks the spot
      // The tall grass, the way he has been, blue where he had the scent, and the wind blowing across it all.
      draw(search, { g, R, k, place, dot, hole, him }) {
        g.save(); g.beginPath(); g.arc(R, R, R - 2, 0, PI * 2); g.clip(); const [gx, gy] = place(GROWN.x, GROWN.z, true); g.beginPath(); g.arc(gx, gy, (GROWN.r - 4) * k, 0, PI * 2); g.fillStyle = 'rgb(214 186 96 / 0.34)'; g.fill();
        const [ox, oy] = place(him.x, him.z, true), [wx, wy] = place(him.x + WIND.x, him.z + WIND.z, true), a = Math.atan2(wy - oy, wx - ox); g.save(); g.translate(R, R); g.rotate(a); g.strokeStyle = 'rgb(255 255 255 / 0.5)'; g.lineWidth = 1.5; g.lineCap = 'round';
        for (let i = 0; i < 5; i++) { const x = (((search.time * 13 + i * 31) % (R * 2)) - R), y = ((i * 2 + 2) % 5 - 2) * R * 0.36; g.beginPath(); g.moveTo(x - 11, y); g.lineTo(x, y); g.moveTo(x - 3.5, y - 3); g.lineTo(x, y); g.lineTo(x - 3.5, y + 3); g.stroke(); } g.restore();
        g.lineCap = 'round'; search.trail.forEach((p, i, all) => { if (!i) return; const q = all[i - 1], [x0, y0] = place(q.x, q.z, true), [x1, y1] = place(p.x, p.z, true); g.strokeStyle = p.s ? `rgb(120 205 255 / ${(0.55 + 0.45 * p.s).toFixed(2)})` : 'rgb(255 253 244 / 0.38)'; g.lineWidth = p.s ? 2 + 3 * p.s : 1.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }); g.restore();
        hole(LAIR, 3.5); for (const p of search.finds) { const [x, y, away] = place(p.x, p.z); if (!away) dot(x, y, 3.4, '#4f86bd', CREAM); }
      },
      says: (e) => (e.type === 'clear' ? { text: `${e.ram ? 'Bramble! ' : 'Wool! '}+${e.points}`, big: true } : e.type === 'cold' ? { text: 'Lost the scent', bad: true } : null),
      took: ({ tally: T }) => `Bramble found in ${minutes(T.time)}, ${T.lost ? `scent lost ${T.lost === 1 ? 'once' : `${T.lost} times`}` : 'scent never lost'}`,
      parts: ({ tally: T }) => [['Wool and Bramble found', T.parts.found], [`Kept the scent${T.best > 1 ? `, ${T.best} in a row` : ''}`, T.parts.row], ['Time to spare', T.parts.time]],
    },
  },
  picnic: {
    Rules: Picnic, scenery: createGeese, name: 'The Picnic', lead: 'Picnic', stop: 'Leave the picnic', again: 'Steal it again', keep: 'dog-in-a-field.picnic', rosettes: PICNIC_ROSETTES, wide: 1, rim: true,
    icon: '<path fill="none" stroke="currentColor" stroke-width="5.4" stroke-linecap="round" d="M3.9 7.200c.3 2.200 1 3.800 2.200 5.100M10.200 15.700c1.300.4 2.500.4 3.800 0M17.900 12.300c1.200-1.300 1.900-2.900 2.200-5.100" /><path fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round" d="M3.800 5V2.600M6.600 13l3 2.400M17.400 13l-3 2.400M20.200 5V2.600" />',
    prompt: true,
    brief: 'Steal the picnic and eat it in the tall grass, where geese cannot see. Jump to look over it. Keep out of their light, and freeze if one stares. <span class="if-keys"><kbd>Shift</kbd> runs, but they will hear.</span><span class="if-touch">Push the stick to its rim to run, but they will hear.</span>',
    short: 'Steal the food and eat it in the tall grass. Keep out of the light. Push the stick to its rim to run, but they will hear.',
    call: () => ({ type: 'honk', rate: 0.9 + Math.random() * 0.25, gain: 0.8 }),
    board: {
      reach: 30, clock: minutes, count: ({ tally: T }) => `${T.eaten} of ${TREATS} eaten`,
      chain: (picnic) => { const text = picnic.word; return text ? { left: picnic.hunted ? 1 : picnic.wary, text, tell: true } : null; },
      goal(picnic) { const { him } = picnic; if (picnic.hunted || !him || picnic.eating >= 0) return { x: 0, z: 0, high: 0, near: Infinity, lined: false }; const p = picnic.lead(him); return { x: p.x, z: p.z, high: picnic.carry ? 2 : 1.1, near: 0, lined: !!picnic.carry }; },
      // The lawn, the clumps of tall grass, the rug, and every goose he has lately seen, with what it can see.
      draw(picnic, { g, R, k, place, dot, hole }) {
        const [cx, cy] = place(LAWN.x, LAWN.z, true), tall = 'rgb(214 186 96 / 0.50)'; g.save(); g.beginPath(); g.arc(R, R, R - 2, 0, PI * 2); g.clip(); g.fillStyle = g.strokeStyle = tall; g.lineWidth = LAWN.band * k; g.beginPath(); g.arc(cx, cy, (LAWN.r + LAWN.band / 2) * k, 0, PI * 2); g.stroke(); for (const [a, b, r] of CLUMPS) { const [x, y] = place(LAWN.x + a, LAWN.z + b, true); g.beginPath(); g.arc(x, y, r * k, 0, PI * 2); g.fill(); }
        if (picnic.carry) { g.strokeStyle = GOLD; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, (LAWN.r + 0.5) * k, 0, PI * 2); g.stroke(); }
        g.fillStyle = '#d8402c'; g.beginPath(); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const u = a * LAWN.wide, v = b * LAWN.long, [x, y] = place(LAWN.x + Math.cos(LAWN.turn) * u + Math.sin(LAWN.turn) * v, LAWN.z - Math.sin(LAWN.turn) * u + Math.cos(LAWN.turn) * v, true); g.lineTo(x, y); } g.closePath(); g.fill(); g.strokeStyle = CREAM; g.lineWidth = 1.2; g.stroke();
        if (picnic.loud > 1.2) { g.strokeStyle = 'rgb(255 253 244 / 0.7)'; g.lineWidth = 1.2; g.beginPath(); g.arc(R, R, picnic.loud * k, 0, PI * 2); g.stroke(); }
        for (const o of picnic.geese) { if (o.known <= 0) continue; const [x, y] = place(o.x, o.z, true), tone = o.mood === 'chase' ? '255 90 60' : o.aware > 0.33 ? '255 170 60' : '255 253 244'; g.globalAlpha = min(1, o.known / 2); if (o.reach > 1) { g.fillStyle = `rgb(${tone} / 0.34)`; g.beginPath(); g.moveTo(x, y); for (let i = 0; i <= 8; i++) { const a = o.heading + o.look + (i / 4 - 1) * VIEW, [X, Y] = place(o.x + Math.sin(a) * o.reach, o.z + Math.cos(a) * o.reach, true); g.lineTo(X, Y); } g.closePath(); g.fill(); } dot(x, y, 2.8, `rgb(${tone})`, '#1c1512'); } g.globalAlpha = 1; g.restore(); hole(picnic.way, 3.5);
      },
      says: (e) => (e.type === 'take' ? { text: `Got the ${e.name}!` } : e.type === 'clear' ? { text: `${e.times > 1 ? 'Unseen! ' : 'Yum! '}+${e.points}${e.times > 1 ? ` ×${e.times}` : ''}`, big: true } : e.type === 'spotted' ? { text: 'Honk!', bad: true } : e.type === 'pecked' ? { text: e.name ? `Pecked! The ${e.name} ${e.name === 'sausages' ? 'are' : 'is'} back on the rug` : 'Pecked!', bad: true } : null),
      took: ({ tally: T }) => `All of it eaten in ${minutes(T.time)}, ${T.seen ? `chased ${T.seen === 1 ? 'once' : `${T.seen} times`}` : 'and nobody saw a thing'}`,
      parts: ({ tally: T }) => [['Things eaten', T.parts.food], [`Unseen${T.best > 1 ? `, up to ×${T.best}` : ''}`, T.parts.row], ['Time to spare', T.parts.time]],
    },
  },
};
