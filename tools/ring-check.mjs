// Dev tool: runs the show ring by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, and what was knocked or missed.
// The player here goes where the arrow on the grass points (`lead` in ring.js) and jumps when he judges it right; `sloppy` is how far out he is, in seconds either way. Run: node tools/ring-check.mjs [rounds] [sloppy]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Ring, RING, WAY, ROUTE, POLES, COUNT } = await import('../src/ring.js'), { within, spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, sqrt, min, max, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => min(b, max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again
const { ring: player } = await import('./players.js');
const rounds = +(process.argv[2] ?? 8), sloppy = +(process.argv[3] ?? 0.12), all = [];
for (let n = 0; n < rounds; n++) {
  seed = n * 7919 + 1; const ring = new Ring(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => ring.block(x, z, r, true) }), play = player(ring, sloppy), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); ring.begin(); him.held = 1.4;
  let i = 0; for (; i < 150 / DT && !ring.done; i++) { him.step({ ...play(him), most: ring.pace(him) }); ring.step(him); for (const e of ring.events) if (e.type !== 'pole' && e.type !== 'whistle') log.push(`${ring.tally.time.toFixed(0)}s ${e.type}${e.type === 'clear' ? e.n + 1 + (e.neat ? '*' : '') : ''}`); ring.events.length = 0; if (process.env.TRACE && i % 20 === 0) { const q = within(ring.next, him.x, him.z); console.log((i * DT).toFixed(1), ring.tally.next + 1, ring.next.kind, q.along.toFixed(1), q.across.toFixed(1), 'v', him.v.toFixed(1)); } }
  const T = ring.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `stuck before ${T.next + 1} of ${COUNT}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  bars ${T.faults} missed ${T.missed} poles ${T.slips}  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
