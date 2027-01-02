// Dev tool: looks for Bramble by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, and how often the scent was lost.
// The player here knows only what a person can see: how strong the scent is, which way the wind blows, and the wisps of scent within `reach` of him. Without any, it goes across the wind,
// one way and then farther the other. It looks `slow` seconds late. Run: node tools/search-check.mjs [rounds] [slow]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Search, WAY, WIND, FAR, THINGS, winding } = await import('../src/search.js'), { spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again
const { bramble: player } = await import('./players.js');
const rounds = +(process.argv[2] ?? 8), slow = +(process.argv[3] ?? 0.25), all = [];
for (let n = 0; n < rounds; n++) {
  seed = n * 7919 + 1; rand(); const search = new Search(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => search.block(x, z, r) }), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); search.begin(); search.running = true; him.held = 1.4; const play = player(search, slow);
  let said = ''; for (let i = 0; i < 400 / DT && !search.done; i++) {
    him.step({ ...play(him), most: search.pace(him) }); search.step(him); const T = search.tally; for (const e of search.events) if (['clear', 'cold'].includes(e.type)) log.push(`${T.time.toFixed(0)}s ${e.type}`); search.events.length = 0;
    if (process.env.TRACE && (search.word !== said || i % 120 === 0)) { said = search.word; const d = search.drift(him.x, him.z); console.log((i * DT).toFixed(1), said, 'scent', search.scent.toFixed(2), 'down', d.down.toFixed(1), 'side', d.side.toFixed(1), 'v', him.v.toFixed(1), 'deep', deep(him.x, him.z).toFixed(2)); }
  }
  const T = search.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `only ${T.found} of ${THINGS}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  lost ${T.lost}  walked ${(search.trail.length * 0.8).toFixed(0)} m  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
