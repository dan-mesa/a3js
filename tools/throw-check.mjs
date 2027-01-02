// Dev tool: plays the long throw by itself, with the real rules and the real dog, and reports how each round went: points, rosette, and each throw (metres, how high he caught it, or a miss).
// The player here goes where the arrow on the grass points (`lead` in throw.js) and leaps when the ring round the disc turns gold, up to `sloppy` seconds late. Run: node tools/throw-check.mjs [rounds] [sloppy] [flat: never leaps, or reads: knows from the start where the wind will take it]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Throw, WAY, COUNT } = await import('../src/throw.js'), { spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again

export function player(game, sloppy, how) {
  let wait = -1; const late = [];
  return (him) => {
    const f = game.flight, to = how === 'reads' && game.mode === 'fly' && game.since < f.meet - 0.5 ? f.place(f.meet, {}) : game.lead(him), err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(sign(err) * Math.min(1, abs(err) * 3), -1, 1));
    if (wait < 0 && game.ripe && how !== 'flat') wait = rand() * sloppy; const jump = wait >= 0 && (wait -= DT) < 0; return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}
const rounds = +(process.argv[2] ?? 8), sloppy = +(process.argv[3] ?? 0.2), how = process.argv[4], all = [];
for (let n = 0; n < rounds; n++) {
  seed = n * 7919 + 1; const game = new Throw(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => game.block(x, z, r) }), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); game.begin(); game.running = true; him.held = 1.4; const play = player(game, sloppy, how); let gold = 0;
  for (let i = 0; i < 400 / DT && !game.done; i++) {
    him.step({ ...play(him), most: game.pace(him) }); game.step(him); const T = game.tally, d = game.disc; if (game.ripe) gold += DT;
    for (const e of game.events) { if (e.type === 'clear') log.push(`${e.metres}m${e.leapt ? '^' : ''}${e.neat ? '*' : ''}`); if (e.type === 'missed') log.push(`miss by ${hypot(d.x - him.x, d.z - him.z).toFixed(1)}`); } game.events.length = 0;
    if (process.env.TRACE && i % 15 === 0) { const s = game.mode === 'fly' ? game.spot() : him; console.log((i * DT).toFixed(1), game.mode, T.n, 'to disc', hypot(d.x - him.x, d.z - him.z).toFixed(1), 'up', d.up.toFixed(2), 'to spot', hypot(s.x - him.x, s.z - him.z).toFixed(1), 'v', him.v.toFixed(1), 'pace', game.pace(him).toFixed(1), game.ripe ? 'RIPE' : '', him.air ? 'air' : ''); }
  }
  const T = game.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(0)}s` : `only ${T.n} of ${COUNT}`}  ${T.score} ${T.rosette ?? '-'}  caught ${T.caught}  gold ${(gold / COUNT).toFixed(2)}s each  ${JSON.stringify(T.parts)}  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
