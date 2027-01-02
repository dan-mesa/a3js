// Dev tool: chases the runaway kite by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, and leaps that missed.
// The player here goes where the arrow on the grass points (`lead` in chase.js) and leaps when the ring round the bow turns gold, up to `sloppy` seconds late. Run: node tools/chase-check.mjs [rounds] [sloppy]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep, hash, woods } = await import('../src/terrain.js'), { Chase, WAY, BOWS } = await import('../src/chase.js'), { spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again

// Single trees stand in the way too: the same ones as in world.js would need a screen, so here only whole woods stop him.
const trees = (x, z, r) => { const i = Math.floor(x / 8), j = Math.floor(z / 8); for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) { const X = (a + 0.12 + hash(a, b, 1) * 0.76) * 8, Z = (b + 0.12 + hash(a, b, 2) * 0.76) * 8; if (hash(a, b, 3) >= woods(X, Z) * 0.62 + 0.004) continue; const d = hypot(x - X, z - Z), gap = 0.25 + r - d; if (gap > 0) return { gap, x: (x - X) / (d || 1), z: (z - Z) / (d || 1) }; } return null; };
export function player(chase, sloppy) {
  let wait = -1; const late = [];
  return (him) => {
    const to = chase.lead(him), err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(sign(err) * Math.min(1, abs(err) * 3), -1, 1));
    if (wait < 0 && chase.ripe) wait = rand() * sloppy; const jump = wait >= 0 && (wait -= DT) < 0; return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}
const rounds = +(process.argv[2] ?? 8), sloppy = +(process.argv[3] ?? 0.25), all = [];
for (let n = 0; n < rounds; n++) {
  seed = n * 7919 + 1; const chase = new Chase({ block: trees }), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => chase.block(x, z, r) }), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); chase.begin(); chase.running = true; him.held = 1.4; const play = player(chase, sloppy);
  let was = '', most = 0; for (let i = 0; i < 300 / DT && !chase.done; i++) {
    him.step({ ...play(him), most: chase.pace(him) }); chase.step(him); most = Math.max(most, hypot(chase.tip.x - him.x, chase.tip.z - him.z)); const T = chase.tally;
    for (const e of chase.events) if (['clear', 'missed', 'away'].includes(e.type)) log.push(`${T.time.toFixed(0)}s ${e.type}${e.neat ? '*' : ''}`); chase.events.length = 0;
    if (process.env.TRACE && (chase.mode !== was || i % 60 === 0)) { was = chase.mode; console.log((i * DT).toFixed(1), chase.mode, 'off', hypot(chase.tip.x - him.x, chase.tip.z - him.z).toFixed(1), 'high', chase.high.toFixed(2), 'v', him.v.toFixed(1), chase.v.toFixed(1), 'wood', woods(him.x, him.z).toFixed(2), 'deep', deep(him.x, him.z).toFixed(2)); }
  }
  const T = chase.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `only ${T.bows} of ${BOWS}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  missed ${T.missed}  farthest ${most.toFixed(0)} m  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
