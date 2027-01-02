// Plays every game with every dog in a real browser, and passes or fails. This is what runs on every change (.github/workflows/test.yml).
//   npm test                    everything: a minute or two
//   npm test -- kite wolfie     only the named games, dogs, or `opening`, `film`, `meadow` and `vale`
//   npm test -- --part 2/6      the second of six equal shares, to spread the work over several computers
// For each dog: the opening screen, the film, the meadow, and each game from end to end. He runs in through its log on the real keys, a simple player (players.js) plays a round, and the card at the end is read.
// It fails if the page reports an error, if a round cannot be finished, or if anything there is to draw never reaches the picture. It does not mind how good the score is, so tuning does not upset it.
// A picture of each is left in test-pictures/, and all of them together in test-pictures/all.jpg. New dogs (dogs.js) and games (games.js) are found by themselves; a new game needs a player in players.js.
// CHROME=/path/to/chrome uses another browser than the one found.
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { chromium } from 'playwright-core';
import { DOGS } from '../src/dogs.js';

const root = fileURLToPath(new URL('..', import.meta.url)), out = `${root}test-pictures/`, began = Date.now();
const MOST = 600, EVERY = 15, TRIES = 3;       // seconds a round may last, seconds between looks at it, and how many rounds the player may have to finish one
const here = process.env.CHROME ?? ['/opt/pw-browsers/chromium'].find(existsSync);
// The clouds are painted once, at a size that takes a processor ten seconds and more. Smaller ones do here.
const clouds = { name: 'small-clouds', transform: (code, id) => (id.endsWith('/src/sky.js') ? code.replace('canvas(1024)', 'canvas(256)').replace('canvas(size)', 'canvas(size / 4)').replace('side = size / TILES', 'side = size / 4 / TILES') : null) };
const server = await createServer({ root, plugins: [clouds], logLevel: 'error', server: { port: 0, hmr: false, forwardConsole: false }, optimizeDeps: { include: ['three'] } }); await server.listen();
// Drawn by the processor, so that it gives the same answer on any computer, with or without a graphics card. Each page has a browser to itself, as the pages of one browser wait for each other to draw.
const launch = () => chromium.launch({ ...(here ? { executablePath: here } : { channel: 'chrome' }), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'] });
const results = [], pictures = []; rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
const need = (ok, why) => { if (!ok) throw new Error(why); };
const BAD = /GL_INVALID|INVALID_|will be (silent|heard)/;       // warnings that mean something is wrong

async function open(dog) {
  const browser = await launch(), page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = []; page.setDefaultTimeout(120000);
  page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && BAD.test(m.text()))) errors.push(m.text().replace(/\n\s*\n/g, '\n').slice(0, 1500)); });
  page.on('pageerror', (e) => errors.push(e.stack ?? String(e))); page.on('requestfailed', (r) => errors.push(`could not load ${r.url()}`)); page.on('crash', () => errors.push('the page crashed'));
  await page.addInitScript({ path: `${root}tools/test-page.js` }); await page.goto(`${server.resolvedUrls.local[0]}?dog=${dog}`);
  await page.waitForFunction(() => window.dogScene || document.querySelector('.notice.failed'), null, { polling: 100 });
  need(await page.evaluate(() => !!window.dogScene), `the page did not open: ${errors.join('\n')}`);
  const about = await page.evaluate(() => check.start()); await page.waitForFunction(() => { check.tick(); return getComputedStyle(document.getElementById('notice')).visibility === 'hidden'; }, null, { polling: 50 }); need(about.dog === dog, `asked for ${dog} and got ${about.dog}`);
  return { page, browser, errors, about, run: (f, ...a) => page.evaluate(([f, a]) => check[f](...a), [f, a]) };
}
const snap = async ({ page }, name) => { await page.screenshot({ path: `${out}${name}.jpg`, quality: 85, type: 'jpeg' }); if (!pictures.includes(name)) pictures.push(name); };
// Every kind of thing there is to draw has to have been seen at some time.
const unseen = async ({ run }, of) => (await run('seen', of)).kinds.filter((k) => !k.seen);
async function visible(tab, of, what) {
  need((await tab.run('seen', of)).kinds.length, `nothing was drawn for ${what}`); const lost = await unseen(tab, of); need(!lost.length, `${what}: never seen in the picture, ${lost.map((k) => `part ${k.first} (the one with ${k.own.join(', ')}), which was ${k.drawn ? 'drawn all the same' : 'never drawn'}`).join('; ')}`);
}

async function opening(tab, dog) {
  await tab.run('fresh'); const r = await tab.run('opening'); need(!r.broken, r.broken); await snap(tab, `${dog}-opening`); await visible(tab, 'the dog', dog); return 'seen from all round';
}
async function film(tab, dog) {
  await tab.page.click('#play'); need(await tab.page.waitForFunction(() => { check.tick(); return check.where('film') && check.settled(); }, null, { polling: 20 }), 'the film never began'); await tab.run('fresh');
  const shots = await tab.run('shots'); let t = 0, with_ = 0; for (const [i, s] of shots.entries()) { const r = await tab.run('shot', t, s.middle); t = s.middle; need(r.spread > 4, `shot ${i + 1}, ${s.name}, is all one colour`); if (r.dog) with_++; if (i === shots.length >> 1) await snap(tab, `${dog}-film`); }
  need(with_ > shots.length / 2, `${dog} is in only ${with_} of ${shots.length} shots`); need(await tab.run('until', 'menu', 60), 'the film never ended'); return `${shots.length} shots`;
}
async function enter({ page, run }) { if (await run('where', 'menu')) { await page.click('#run'); await page.waitForFunction(() => { check.tick(); return check.where('meadow') && check.settled(); }, null, { polling: 20 }); } }
async function meadow(tab, dog) {
  await enter(tab); await tab.run('fresh'); let r, from = true; do { r = await tab.run('roam', from, { every: 10, least: 40, most: MOST / 2 }); from = false; need(!r.broken, r.broken); if (r.picture) await snap(tab, `${dog}-meadow`); } while (r.picture);
  await visible(tab, 'the meadow', 'The meadow'); const { looks } = await tab.run('seen', 'the meadow'); return `everything in it seen, looked at ${looks} times`;
}
async function vale(tab, dog) {
  await enter(tab); await tab.run('fresh'); let n = 0, r; while (!(r = await tab.run('visit', n)).done) { need(!r.broken, r.broken); if (r.picture) await snap(tab, `${dog}-vale`); n++; }
  await visible(tab, 'the vale', 'The land round the start'); return `${n} stops, and everything in it seen`;
}
async function round(tab, dog, game) {
  const { page, run } = tab, name = `${dog}-${game.id}`; await enter(tab);
  await run('fresh'); need(await run('stand', game.id), 'no log leads to it: see LEADS in src/hollow.js'); const from = await run('place');
  await page.keyboard.down('ArrowUp'); const came = await run('until', 'game'); await page.keyboard.up('ArrowUp'); const at = await run('place');
  need(came, Math.hypot(at.x - from.x, at.z - from.z) < 1 ? 'the forward key does not move him' : 'running into its log did not start it'); need(at.kind === game.id, `its log led to ${at.kind}`);
  let r; for (let attempt = 0; attempt < TRIES; attempt++) {
    if (attempt) { await page.keyboard.press('Escape'); await page.click('#afresh'); need(await run('until', 'game'), 'it did not start again from the pause screen'); }
    need(await run('hand', game.id, attempt), 'nobody knows how to play it: add a player to tools/players.js');
    do { r = await run('on', game.id, { every: EVERY, most: MOST }); need(!r.broken, r.broken); if (process.env.TRACE) console.log(name, attempt, JSON.stringify(r), JSON.stringify((await run('seen', game.id)).kinds.map((k) => [k.first, k.many, k.drawn, k.seen]))); if (r.picture) await snap(tab, name); } while (r.picture); if (tab.errors.length || (r.done && !(await unseen(tab, game.id)).length)) break;        // some things come out only now and then, so another round may show them
  }
  need(r.done, `not finished in ${TRIES} rounds of ${MOST / 60} minutes`); await visible(tab, game.id, game.name); const { looks, without } = await run('seen', game.id); need(without <= looks * 0.2, `${dog} could not be seen in ${without} of ${looks} looks`);
  await run('wait', 3.2); await page.waitForTimeout(900); const { tally: T, card } = await run('result'); await snap(tab, `${name}-card`);
  need(card, 'no card was shown at the end'); need(T.score > 0, `it was finished with ${T.score} points`); need(+card.sum === T.score, `the card says ${card.sum} points, not ${T.score}`); need(game.tiers.includes(T.rosette) && card.won.startsWith(T.rosette), `the card says "${card.won}" for ${T.rosette}`);
  if (T.parts) { const sum = Object.values(T.parts).reduce((a, b) => a + b, 0); need(Math.abs(sum - T.score) < 1, `the parts of the score come to ${sum}, not ${T.score}`); }
  await page.click('#roam'); need(await run('until', 'meadow'), 'he could not go back to the meadow'); return `${T.rosette}, ${T.score} points in ${Math.round(T.time)} s, looked at ${looks} times`;
}

// Several pages at once, each with one dog, taking whatever is left to do for him.
async function work(dog, jobs, tab = null) {
  while (jobs.length) {
    const job = jobs.shift(), t = Date.now(); let said, why = null;
    try { tab ??= await open(dog); said = await job.run(tab, dog, job.game); } catch (e) { why = e.message; }
    if (tab?.errors.length) why = [why, ...new Set(tab.errors)].filter(Boolean).join('\n');
    results.push({ ok: !why }); console.log(`${why ? 'FAIL' : 'ok  '}  ${dog.padEnd(8)} ${job.name.padEnd(18)} ${why ? why.split('\n').slice(0, 14).join('\n        ') : said}  (${((Date.now() - t) / 1000).toFixed(0)} s)`);
    if (why) { if (tab) await snap(tab, `${dog}-${job.id}-FAILED`).catch(() => {}); await tab?.browser.close(); tab = null; }       // the next starts afresh, so that one fault is not blamed on another
  }
  await tab?.browser.close();
}
async function sheet() {
  const browser = await launch(), page = await browser.newPage({ viewport: { width: 1600, height: 900 } }); pictures.sort();
  await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font:16px sans-serif}figure{margin:0}img{width:100%;display:block}</style>${pictures.map((p) => `<figure><img src="data:image/jpeg;base64,${readFileSync(`${out}${p}.jpg`).toString('base64')}">${p}</figure>`).join('')}`);
  await page.screenshot({ path: `${out}all.jpg`, type: 'jpeg', quality: 80, fullPage: true }); await browser.close();
}

let code = 1; try {
  const dogs = Object.keys(DOGS), asked = process.argv.slice(2), at = asked.indexOf('--part'), [part, parts] = at < 0 ? [1, 1] : asked.splice(at, 2)[1].split('/').map(Number), who = dogs.filter((d) => !asked.some((a) => dogs.includes(a)) || asked.includes(d)); let first = await open(who[0]); const { games } = first.about;      // which games there are, only the page can say
  const all = [{ id: 'opening', name: 'Opening screen', run: opening }, { id: 'film', name: 'The film', run: film }, { id: 'meadow', name: 'The meadow', run: meadow }, { id: 'vale', name: 'Round the start', run: vale }, ...games.map((game) => ({ id: game.id, name: game.name, game, run: round }))];
  const odd = asked.find((a) => !dogs.includes(a) && !all.some((j) => j.id === a)); need(!odd, `there is no "${odd}". Dogs: ${dogs.join(', ')}. Games: ${all.map((j) => j.id).join(', ')}`);
  const jobs = all.filter((j) => !asked.some((a) => all.some((k) => k.id === a)) || asked.includes(j.id));
  const shares = who.map((dog, d) => ({ dog, left: jobs.filter((_, i) => (d * jobs.length + i) % parts === part - 1) })).filter((s) => s.left.length);
  const pages = Math.max(1, Math.min(4, cpus().length)), each = Math.max(1, Math.floor(pages / shares.length)), lines = shares.flatMap(({ dog, left }) => { return Array.from({ length: Math.min(each, left.length) }, () => () => { const tab = first?.about.dog === dog ? first : null; if (tab) first = null; return work(dog, left, tab); }); });
  await Promise.all(Array.from({ length: pages }, async () => { while (lines.length) await lines.shift()(); })); await first?.browser.close();
  await sheet(); const bad = results.filter((r) => !r.ok).length; code = bad ? 1 : 0;
  console.log(`\n${bad ? `${bad} of ${results.length} failed` : `All ${results.length} passed`} in ${((Date.now() - began) / 1000).toFixed(0)} s. Pictures are in test-pictures/`);
} catch (e) { console.error(e); } finally { await server.close(); }
process.exit(code);
