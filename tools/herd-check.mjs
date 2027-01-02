// Dev tool: plays the herding game by itself, with the real rules and the real dog, and reports how each round went: seconds taken, points,
// and any sheep left out. The player here is a plain one: it goes round behind the nearest sheep, then drives it at the flags. Run: node tools/herd-check.mjs [rounds] [first]
globalThis.location = { search: '' };
await import('./who.mjs');
const { Runner, DT } = await import('../src/runner.js'), { height, slope, deep } = await import('../src/terrain.js'), { Herd, FOLD, START, COUNT } = await import('../src/herd.js');
const { sin, cos, hypot, atan2, min, max, abs, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), LIMIT = 420;
let seed = 1; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; Math.random = rand;   // so that a round can be played again
const { herd: player } = await import('./players.js');
const rounds = +(process.argv[2] ?? 12), first = +(process.argv[3] ?? 1) - 1, all = [];
for (let n = first; n < first + rounds; n++) {
  seed = n * 7919 + 1; const herd = new Herd(), him = new Runner({ ground: height, slope, deep, block: (x, z, r) => herd.block(x, z, r, true) }), play = player(herd), home = []; him.place(START.x, START.z, START.heading); herd.begin(rand);
  const strayed = herd.sheep.map((s) => Math.round(s.far)); let wet = 0, i = 0;
  for (; i < LIMIT / DT && !herd.tally.done; i++) { herd.running = true; him.step({ ...play(him), most: herd.pace(him) }); herd.step(him); for (const e of herd.events) if (e.type === 'home') home.push(`${Math.round(herd.tally.time)}s${e.times > 1 ? `x${e.times}` : ''}`); herd.events.length = 0; for (const s of herd.sheep) if (deep(s.x, s.z) > 0.3) wet += DT; }
  const T = herd.tally; all.push(T.time); console.log(`${String(n + 1).padStart(2)}  ${T.done ? `${Math.round(T.time)}s`.padStart(4) : `${COUNT - T.home} left`}  ${String(T.score).padStart(5)} ${T.rosette ?? '-'}  ${JSON.stringify(T.parts)}  tall grass ${wet.toFixed(0)}s  from ${strayed.join(' ')}  home ${home.join(' ')}`);
}
all.sort((a, b) => a - b); console.log(`middle round ${Math.round(all[all.length >> 1])}s`);
