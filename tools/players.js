// Simple players, one for each game, who know only what a person could see. The checks play with them: `npm test` in the page (test.mjs), and tools/*-check.mjs without one, to help with tuning.
// To add one: a function here that takes the game's rules and gives a function of him, asked once a step, that returns what he is told to do ({ forward, turn, jump, dash }); then name it in PLAYERS, as the game is named in games.js.
import { DT } from '../src/runner.js';
import { deep, LAWN, VIEW } from '../src/terrain.js';
import { FOLD } from '../src/herd.js';
import { within, OPEN } from '../src/hollow.js';
import { warrens } from '../src/warren.js';
import { buried } from '../src/bury.js';
import { STOPS } from '../src/hours.js';
import { WIND, FAR, winding } from '../src/search.js';
import { RAYS, CREEP } from '../src/picnic.js';

const { sin, cos, hypot, atan2, sqrt, min, max, abs, sign, PI } = Math, wrap = (a) => a - PI * 2 * Math.round(a / (PI * 2)), clamp = (x, a, b) => min(b, max(a, x)), rand = () => Math.random();

// Steers for a spot a few metres behind the sheep, going round it if it is in the way.
export function herd(flock) {
  let target = null, since = 0;
  return (him) => {
    const out = flock.sheep.filter((s) => !s.home); if (!out.length) return {};
    if (!target || target.home || (since += DT) > 25) { since = 0; target = out.reduce((a, b) => (hypot(a.x - him.x, a.z - him.z) < hypot(b.x - him.x, b.z - him.z) ? a : b)); }
    const s = target, hx = FOLD.x - s.x, hz = FOLD.z - s.z, h = hypot(hx, hz), ux = hx / h, uz = hz / h, rx = him.x - s.x, rz = him.z - s.z, d = hypot(rx, rz), behind = -(rx * ux + rz * uz) / d;
    let gx, gz; if (behind > 0.9) { gx = s.x; gz = s.z; }
    else { const side = Math.sign(rx * uz - rz * ux) || 1, k = behind > 0.2 ? 0.4 : 1; gx = s.x - ux * 5.5 + uz * side * 7 * k; gz = s.z - uz * 5.5 - ux * side * 7 * k; }
    const err = wrap(atan2(gx - him.x, gz - him.z) - him.heading); return { forward: abs(err) < 1 ? 1 : him.v > 1.5 ? 0 : 0.4, turn: max(-1, min(1, err * 2.5)) };
  };
}

// What a player might press. Keys are all or nothing, and seen a tenth of a second late.
export function ring(ring, sloppy = 0.12) {
  let out = 0, aimed = null, late = [];
  return (him) => {
    const o = ring.next, q = within(o, him.x, him.z), v = max(1, him.v); if (aimed !== o) { aimed = o; out = (rand() * 2 - 1) * sloppy; }
    const to = ring.lead(him);
    const err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading), turn = abs(err) < 0.05 ? 0 : clamp(sign(err) * (o.kind === 'weave' ? 1 : min(1, abs(err) * 4)), -1, 1);
    const reach = v * (0.085 + sqrt(21 * (0.42 + 0.32 * clamp(v / 7, 0, 1))) / 10.5), jump = o.kind === 'hurdle' && abs(q.across) < 1.2 && !him.air && abs(q.along - (o.from + o.to) / 2 + reach + out * v) < v * DT * 0.6;
    late.push(turn); return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}

// Goes where the arrow on the grass points (`lead` in chase.js) and leaps when the ring round the bow turns gold, up to `sloppy` seconds late.
export function kite(chase, sloppy = 0.25) {
  let wait = -1; const late = [];
  return (him) => {
    const to = chase.lead(him), err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(sign(err) * Math.min(1, abs(err) * 3), -1, 1));
    if (wait < 0 && chase.ripe) wait = rand() * sloppy; const jump = wait >= 0 && (wait -= DT) < 0; return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}

// Goes where the arrow on the grass points (`lead` in throw.js) and leaps when the ring round the disc turns gold, up to `sloppy` seconds late. `how`: flat never leaps; reads knows from the start where the wind will take it.
export function discs(game, sloppy = 0.2, how) {
  let wait = -1; const late = [];
  return (him) => {
    const f = game.flight, to = how === 'reads' && game.mode === 'fly' && game.since < f.meet - 0.5 ? f.place(f.meet, {}) : game.lead(him), err = wrap(atan2(to.x - him.x, to.z - him.z) - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(sign(err) * Math.min(1, abs(err) * 3), -1, 1));
    if (wait < 0 && game.ripe && how !== 'flat') wait = rand() * sloppy; const jump = wait >= 0 && (wait -= DT) < 0; return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: late.length > 6 ? late.shift() : 0, jump };
  };
}

// Sees how strong the scent is, which way the wind blows, and the wisps within `reach`. Without any, goes across the wind, one way and then farther the other. Looks `slow` seconds late.
export function bramble(search, slow = 0.25) {
  let side = rand() < 0.5 ? 1 : -1, cast = 9, gone = 0, hop = 2; const late = [];
  return (him) => {
    const o = search.thing, { down, side: off } = search.drift(him.x, him.z), d = clamp(down - 3.5, 0, FAR), m = winding(d, search.time, o.luck), to = { x: o.x + WIND.x * d - WIND.z * m, z: o.z + WIND.z * d + WIND.x * m };
    let want, jump = false; const near = abs(off) < search.reach && down > -2 && down < FAR - 4;                          // a wisp he can see: make for the band, a little up the wind
    if (near || hypot(him.x - o.x, him.z - o.z) < 2.5) { want = atan2(to.x - him.x, to.z - him.z); cast = 9; gone = 0; hop = 1.5; }
    else { gone += Math.max(him.v, 0) * DT; if (gone > cast) { gone = -cast; cast += 12; side = -side; } want = atan2(-side * WIND.z - WIND.x * 0.12, side * WIND.x - WIND.z * 0.12); if (down < -2) want = atan2(WIND.x, WIND.z); if ((hop -= DT) < 0) { jump = true; hop = 4; } }
    const err = wrap(want - him.heading); late.push(abs(err) < 0.05 ? 0 : clamp(err * 2.5, -1, 1)); return { forward: 1, turn: late.length > slow / DT ? late.shift() : 0, jump };
  };
}

// Looks ahead a second or two each way, keeps out of the light, and waits in tall grass if there is no way on. Looks `slow` seconds late. `rush` runs straight in and out instead.
export function picnic(picnic, slow = 0.25, rush) {
  let want = 0, think = 0, still = false, froze = false; const late = [];
  // How dangerous a place will be, `t` seconds from now, as far as he can tell.
  const risk = (x, z, t) => {
    if (deep(x, z) > 0.6) return 0; let sum = 0.05;
    for (const g of picnic.geese) { if (g.nap) continue; const gx = g.x + sin(g.heading) * g.v * t, gz = g.z + cos(g.heading) * g.v * t, d = hypot(x - gx, z - gz), u = (wrap(atan2(x - gx, z - gz) - g.heading - g.look) / VIEW + 1) * RAYS / 2; if (d < 2.6) sum += 2.5; if (d < 12 && g.down < 0.5) { if (u > 0 && u < RAYS) { if (d < g.far[Math.floor(u)] + 0.5) sum += 3 - d / 6; } else if (u > -7 && u < RAYS + 7) sum += 0.5; } }
    return sum;
  };
  return (him) => {
    const to = !rush && picnic.wary > 0.4 && picnic.cover < 0.5 && picnic.shelter || picnic.lead(him);
    if ((think -= DT) < 0) {
      think = 0.2; want = atan2(to.x - him.x, to.z - him.z); still = !rush && picnic.hunted && picnic.cover > 0.8; const stare = !rush && !picnic.hunted && picnic.cover < 0.5 && picnic.geese.filter((g) => !g.nap && g.aware > 0.15); if (stare && picnic.wary > 0.33) froze = true; else if (!stare || !stare.length) froze = false; if (stare && froze && stare.every((g) => hypot(g.x - him.x, g.z - him.z) > 2.6)) still = true;
      if (!rush && picnic.reached && !picnic.hunted) {
        let best = Infinity; const home = hypot(to.x - him.x, to.z - him.z);
        for (let k = -6; k <= 6; k++) { const a = want0(him, to) + k * 0.42; let cost = 0; for (const s of [1.2, 2.4, 3.6, 5]) { const x = him.x + sin(a) * s, z = him.z + cos(a) * s; cost += risk(x, z, s / CREEP) * (1.4 - s * 0.15); } const s = Math.min(home, 3); cost += (hypot(him.x + sin(a) * s - to.x, him.z + cos(a) * s - to.z) - home) * 0.55 + abs(wrap(a - him.heading)) * 0.12; if (cost < best) { best = cost; want = a; } }
        if (picnic.cover > 0.6 && picnic.out < LAWN.r + 3 && (best > 1.9 || picnic.wary > 0.3)) still = true;
      }
    }
    const err = wrap(want - him.heading); late.push(still ? [0, 0] : [1, abs(err) < 0.05 ? 0 : clamp(err * 2.5, -1, 1)]); const [forward, turn] = late.length > slow / DT ? late.shift() : [1, 0]; return { forward, turn, dash: !!rush };
  };
  function want0(him, to) { return atan2(to.x - him.x, to.z - him.z); }
}

// Wanders about inside the circle of logs for a while, hopping now and then, then digs up something buried, and then goes from warren to warren and sprints after rabbits. `game` is the whole game (game.js). Anything new to be found out there should be looked for here.
export function meadow(game) {
  let to = null, hop = 3, time = 0, prey = null, tired = 0, dug = false, late = false; const near = (x, z, him) => hypot(x - him.x, z - him.z);
  return (him) => {
    time += DT; hop -= DT; tired -= DT; if (!late && time > 45) { late = true; game.minutes = STOPS.find((s) => s.name === 'night').at + 0.5; }       // no need to wait for the fireflies to come out
    if (game.bury.busy) { dug = true; to = null; return {}; }
    if (!dug && time > 20) { const s = game.bury.on ?? buried(him.x, him.z, 150).reduce((a, b) => (!a || near(b.x, b.z, him) < near(a.x, a.z, him) ? b : a), null); if (s) { const err = wrap(atan2(s.x - him.x, s.z - him.z) - him.heading); return { forward: abs(err) > 1.2 && near(s.x, s.z, him) < 6 ? 0.4 : 1, turn: abs(err) < 0.05 ? 0 : clamp(err * 2.5, -1, 1) }; } }
    if (prey && (prey.state === 'down' || near(prey.x, prey.z, him) > 50)) { prey = to = null; tired = 2; }
    if (!to || near(to.x, to.z, him) < 4) { const a = rand() * PI * 2, r = 12 + rand() * 26, all = time > 35 ? warrens(him.x, him.z, 150) : []; to = all.length ? all[Math.floor(rand() * all.length)] : { x: OPEN.x + sin(a) * r, z: OPEN.z + cos(a) * r }; }
    if (!prey && time > 35 && tired < 0) { const up = game.warren.rabbits.filter((r) => r.state !== 'down' && near(r.x, r.z, him) < 45); prey = up.length ? up.reduce((a, b) => (near(a.x, a.z, him) < near(b.x, b.z, him) ? a : b)) : null; }
    const lead = prey ? clamp(near(prey.x, prey.z, him) / 14, 0, 0.5) * prey.v : 0, at = prey ? { x: prey.x + sin(prey.heading) * lead, z: prey.z + cos(prey.heading) * lead } : to; let want = atan2(at.x - him.x, at.z - him.z);
    for (const h of game.logs) if (near(h.x, h.z, him) < 11 && cos(atan2(h.x - him.x, h.z - him.z) - him.heading) > 0.3) want = atan2(h.x - him.x, h.z - him.z) + 1.2;       // round any log, not through it
    const jump = !prey && hop < 0; if (jump) hop = 6; const err = wrap(want - him.heading); return { forward: abs(err) > 1.9 && him.v > 3 ? 0 : 1, turn: abs(err) < 0.04 ? 0 : clamp(err * 3, -1, 1), sprint: !!prey, jump };
  };
}

export const PLAYERS = { meadow, herd, ring, kite, throw: discs, bramble, picnic };
