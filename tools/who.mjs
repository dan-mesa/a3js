// Lets any of the checks here be run for another dog: DOG=wolfie node tools/run-check.mjs. Imported before anything that depends on who he is.
import { become } from '../src/anatomy.js';

if (process.env.DOG) become(process.env.DOG);
