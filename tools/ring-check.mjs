// Dev tool: runs the show ring by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, and what was knocked or missed.
// The player here steers along the line of the course and jumps when he judges it right; `sloppy` is how far out he is, in seconds either way. Run: node tools/ring-check.mjs [rounds] [sloppy]
globalThis.location = { search: '' };
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Ring, RING, WAY, ROUTE, POLES, COUNT } = await import('../src/ring.js'), { within, spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, sqrt, min, max, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => min(b, max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again

// What a player might press. Keys are all or nothing, and seen a tenth of a second late.
export function player(ring, sloppy) {
  let out = 0, aimed = null, late = [];
  return (him) => {
    const o = ring.next, q = within(o, him.x, him.z), v = max(1, him.v); if (aimed !== o) { aimed = o; out = (rand() * 2 - 1) * sloppy; }
    let to;
    if (o.kind === 'weave' && q.along > -6) { const S = POLES.apart, a = q.along + 1.0, k = Math.round(q.along / S + 0.35); to = spot(o, max(a, 0), 0.62 * cos(PI * max(a, 0) / S) + 0 * k); }
    else { const back = max(0, -q.along + o.from); to = spot(o, back < 3 ? o.to + 3 : o.from - min(back * 0.5, 8)); }
    const err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading), turn = abs(err) < 0.05 ? 0 : clamp(sign(err) * (o.kind === 'weave' ? 1 : min(1, abs(err) * 4)), -1, 1);
    const reach = v * (0.085 + sqrt(21 * (0.42 + 0.32 * clamp(v / 7, 0, 1))) / 10.5), jump = o.kind === 'hurdle' && abs(q.across) < 1.2 && !him.air && abs(q.along - (o.from + o.to) / 2 + reach + out * v) < v * DT * 0.6;
    late.push(turn); return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}
const rounds = +(process.argv[2] ?? 8), sloppy = +(process.argv[3] ?? 0.12), all = [];
for (let n = 0; n < rounds; n++) {
  seed = n * 7919 + 1; const ring = new Ring(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => ring.block(x, z, r, true) }), play = player(ring, sloppy), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); ring.begin(); him.held = 1.4;
  let i = 0; for (; i < 150 / DT && !ring.done; i++) { him.step({ ...play(him), most: ring.pace(him) }); ring.step(him); for (const e of ring.events) if (e.type !== 'pole' && e.type !== 'whistle') log.push(`${ring.tally.time.toFixed(0)}s ${e.type}${e.type === 'clear' ? e.n + 1 + (e.neat ? '*' : '') : ''}`); ring.events.length = 0; if (process.env.TRACE && i % 20 === 0) { const q = within(ring.next, him.x, him.z); console.log((i * DT).toFixed(1), ring.tally.next + 1, ring.next.kind, q.along.toFixed(1), q.across.toFixed(1), 'v', him.v.toFixed(1)); } }
  const T = ring.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `stuck before ${T.next + 1} of ${COUNT}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  bars ${T.faults} missed ${T.missed} poles ${T.slips}  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
