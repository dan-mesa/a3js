// Dev tool: renders frames of the page in headless Chrome and saves them, so work can be judged by eye.
//   node tools/shoot.mjs - "" --steps file.mjs   drives the page with real clicks and keys; add --touch 1 for a touch screen,
//                                                --autoplay document-user-activation-required for the browser's usual rule on sound
//   node tools/shoot.mjs <out.jpg> "<url query>" [--size 1280x720] [--js "<expression>" | --jsfile file] [--port 5199]
// With --js, the expression runs in the page; if it returns a data: URL that image is saved, anything else is printed.
// `sheet(frames, columns, width)` is available to it (see window.dogScene.sheet in src/main.js).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const args = process.argv.slice(2), opt = {};
for (let i = args.length - 2; i >= 0; i--) if (args[i].startsWith('--')) { opt[args[i].slice(2)] = args[i + 1]; args.splice(i, 2); }
if (opt.jsfile) opt.js = readFileSync(opt.jsfile, 'utf8');
const [out, query = ''] = args, [w, h] = (opt.size ?? '1280x720').split('x').map(Number);
const profile = mkdtempSync(join(tmpdir(), 'shoot-'));
const chrome = spawn(CHROME, ['--headless=new', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--no-first-run',
  `--autoplay-policy=${opt.autoplay ?? 'no-user-gesture-required'}`, '--remote-debugging-port=0', `--user-data-dir=${profile}`, `--window-size=${w},${h}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const done = (code) => { chrome.kill(); setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(code); }, 300); };
const wsUrl = await new Promise((r) => { let s = ''; chrome.stderr.on('data', (d) => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) r(m[0]); }); });
const ws = new WebSocket(wsUrl); await new Promise((r) => (ws.onopen = r));
let id = 0, broken = false; const wait = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { const p = wait.get(m.id); wait.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); }
  if (m.method === 'Runtime.consoleAPICalled' && (opt.log || ['error', 'warning'].includes(m.params.type))) console.log(`[${m.params.type}]`, m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 3000));
  if (m.method === 'Runtime.exceptionThrown' && (broken = true)) console.log('[exception]', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
};
const send = (method, params = {}, sessionId) => new Promise((a, b) => { wait.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Runtime.enable', {}, s); await send('Page.enable', {}, s);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: +(opt.dpr ?? 1), mobile: !!opt.touch }, s);
  if (opt.touch) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }, s);
  await send('Page.navigate', { url: `http://localhost:${opt.port ?? 5199}/${query}` }, s);
  const run = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, s);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const t0 = Date.now();
  while (!(await run('!!window.dogScene'))) { if (broken || Date.now() - t0 > 20000) throw new Error('page never became ready'); await new Promise((r) => setTimeout(r, 150)); }
  await new Promise((r) => setTimeout(r, +(opt.wait ?? 400)));
  if (opt.steps) { // a module that drives the page like a person: export default async ({ run, shot, sleep, click, move, mouse, touch, key, hold, release }) => {}
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), mouse = (type, x, y) => send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }, s);
    await (await import(resolve(opt.steps))).default({ run, sleep, move: (x, y) => mouse('mouseMoved', x, y), mouse,
      touch: (type, ...points) => send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y, id], i) => ({ x, y, id: id ?? i })) }, s), // touchStart, touchMove: every finger down; touchEnd: the ones that lift, or all
      turn: (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: +(opt.dpr ?? 1), mobile: !!opt.touch }, s),
      shot: async (file) => writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 }, s)).data, 'base64')),
      click: async (x, y) => { await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); },
      hold: (code, key = code) => send('Input.dispatchKeyEvent', { type: 'keyDown', key, code }, s), release: (code, key = code) => send('Input.dispatchKeyEvent', { type: 'keyUp', key, code }, s),
      key: async (key, code = key, text) => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, text }, s); await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code }, s); } });
    done(0); await new Promise(() => {});
  }
  let v;
  if (opt.js) v = await run(`(async()=>{ ${opt.js.includes('return') ? opt.js : `return (${opt.js})`} })()`);
  if (typeof v === 'string' && v.startsWith('data:')) writeFileSync(out, Buffer.from(v.split(',')[1], 'base64'));
  else {
    if (v !== undefined) console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
    if (!opt.js) writeFileSync(out, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 }, s)).data, 'base64'));
  }
  done(0);
} catch (e) { console.error(String(e.stack ?? e)); done(1); }
