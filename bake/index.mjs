// Makes the dogs. Run: npm run bake, or npm run bake -- wolfie for just one of them. Each is made by make.mjs, all at once.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { IDS } from '../src/dogs.js';

const asked = process.argv.slice(2), make = fileURLToPath(new URL('./make.mjs', import.meta.url));
for (const id of asked) if (!IDS.includes(id)) throw new Error(`no such dog: ${id}. There are: ${IDS.join(', ')}`);
const made = await Promise.all((asked.length ? asked : IDS).map((id) => new Promise((done) => spawn(process.execPath, [make, id], { stdio: 'inherit' }).on('exit', done))));
process.exit(made.some((code) => code) ? 1 : 0);
