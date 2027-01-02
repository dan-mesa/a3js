// Dev tool: steals the picnic by itself, with the real rules and the real dog, and reports how each round went: seconds, points, rosette, how often he was seen and pecked.
// The player here knows only what a person can see: where the geese are and the light that shows what they see. It looks ahead a second or two each way, keeps out of the light, and waits in
// tall grass if there is no way on. It looks `slow` seconds late. `rush` runs straight in and out instead. Run: node tools/picnic-check.mjs [rounds] [slow] [rush|creep] [first round]
globalThis.location = { search: '' };
await import('./who.mjs');
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again. Before the imports: picnic.js takes its own copy of random
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep, LAWN, VIEW } = await import('../src/terrain.js'), { Picnic, WAY, COUNT, RAYS, CREEP } = await import('../src/picnic.js'), { spot } = await import('../src/hollow.js');
const { sin, cos, hypot, atan2, abs, max, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const { picnic: player } = await import('./players.js');
const rounds = +(process.argv[2] ?? 8), slow = +(process.argv[3] ?? 0.25), rush = process.argv[4] === 'rush', from0 = +(process.argv[5] ?? 0), all = [];
for (let n = from0; n < from0 + rounds; n++) {
  seed = n * 7919 + 1; rand(); const picnic = new Picnic(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => picnic.block(x, z, r, true) }), log = [], from = spot(WAY, 4.5); him.place(from.x, from.z, WAY.heading); picnic.begin(); picnic.running = true; him.held = 1.4; const play = player(picnic, slow, rush); let strain = 0;
  for (let i = 0; i < 600 / DT && !picnic.done; i++) {
    const ask = play(him); picnic.dash = ask.dash; him.events.length = 0; him.step({ ...ask, most: picnic.pace(him) }); picnic.step(him); strain = max(strain, him.strain ?? 0); const T = picnic.tally; for (const e of picnic.events) if (['clear', 'spotted', 'pecked', 'take'].includes(e.type)) log.push(`${T.time.toFixed(0)}s ${e.type}`); picnic.events.length = 0;
    if (process.env.TRACE && i % 30 === 0) console.log((i * DT).toFixed(0), picnic.word, 'out', picnic.out.toFixed(1), 'v', him.v.toFixed(1), 'cover', picnic.cover.toFixed(2), picnic.geese.map((g) => `${g.mood}${g.aware.toFixed(1)}@${hypot(g.x - him.x, g.z - him.z).toFixed(0)}`).join(' '));
  }
  const T = picnic.tally; all.push(T.score); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${T.time.toFixed(1)}s` : `only ${T.eaten} of ${COUNT}`}  ${T.score} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  seen ${T.seen}  pecked ${T.pecks}  strain ${strain.toFixed(3)}  ${log.join(', ')}`);
}
all.sort((a, b) => a - b); console.log(`middle score ${all[all.length >> 1]}`);
