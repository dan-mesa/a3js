// The games he can run to, each at the far end of a hollow log. For each: its rules, how it is drawn, and what is said about it. Which log leads where is in hollow.js (LEADS), and
// what its signpost and kite show in log.js (MARKS). To add one, give it a name in all three.
//
// Rules are a class that takes { block } and has: on, running, events, way (the log he comes and goes by), logs (every log there), begin(), end(), step(him), block(x, z, r, him),
// pace(him), lying (what presses the grass down), done, busy (whether leaving now would lose something) and tally: { score, time, rosette, best }.
// `keep` is where prizes.js keeps the best round and rosette, and `rosettes` the least score for each rosette, best first: [['Gold', 5000], ...]. The rosette then hangs on the signposts by itself.
// `prompt` is for a game where the clock starts soon: what to do is shown at once. Scenery is a function of (renderer, rules) that gives a group with show(rules, x, z, camera, glow, light), cheer(event, time) and hide().
import { Herd, FOLD, WAY, COUNT, TOGETHER, MOST, ROSETTES as HERD_ROSETTES } from './herd.js';
import { createFlock } from './sheep.js';
import { Ring, ROUTE, BEGIN, FINISH, COUNT as THINGS, FAULT, ROSETTES as RING_ROSETTES } from './ring.js';
import { createCourse } from './hurdles.js';

const { min, max } = Math, CREAM = '#fffdf4', GOLD = '#ffc94d';
const minutes = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, tenths = (t) => { const n = Math.floor(t * 10 + 1e-6); return `${Math.floor(n / 600)}:${String(Math.floor(n / 10) % 60).padStart(2, '0')}.${n % 10}`; };
const SHEEP = { black: 'The black sheep! ', lamb: 'A lamb! ', ewe: '' };
const many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;

export const GAMES = {
  herd: {
    Rules: Herd, scenery: createFlock, name: 'The Sheepfold', lead: 'Sheep to herd', stop: 'Stop herding', again: 'Herd again', keep: 'dog-in-a-field.herding', rosettes: HERD_ROSETTES, wide: 1,
    icon: '<path d="M8.6 5.6a3.3 3.3 0 0 1 5.2-.5 3.2 3.2 0 0 1 4.9 2 3.2 3.2 0 0 1 1.5 5.4 3 3 0 0 1-2.4 3.9v3a.9.9 0 0 1-1.8 0v-2.6a3.4 3.4 0 0 1-3.8.3v2.3a.9.9 0 0 1-1.8 0v-3a3 3 0 0 1-2.5-2.9c-2.3.6-4.9.1-5.3-1.7-.3-1.3.7-2 1.9-2.3C5 6.9 6.5 5.4 8.6 5.6z" />',
    brief: 'Ten sheep have strayed. Get behind them and drive them to the flags. <span class="if-keys">With a sheep between him and home, he barks and it runs.</span> Bring them in together for more points.',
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
    Rules: Ring, scenery: createCourse, name: 'The Show Ring', lead: 'Show ring', stop: 'Leave the ring', again: 'Run again', keep: 'dog-in-a-field.ring', rosettes: RING_ROSETTES, wide: 0.9,
    icon: '<path d="M4 3.6a1 1 0 0 1 2 0v2.2h12V3.6a1 1 0 0 1 2 0V20a1 1 0 0 1-2 0v-2.4H6V20a1 1 0 0 1-2 0zM6 8v3h12V8zm0 5.2v2.3h12v-2.3z" />',
    prompt: true,
    brief: `Follow the gold arrow. Jump so that he is highest over the bar, and follow the gold line between the poles. Clean runs multiply your points. A knocked bar costs ${FAULT} seconds.`,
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
  },
};
