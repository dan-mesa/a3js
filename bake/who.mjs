// Which dog is being made. Imported before anything that depends on it.
import { become } from '../src/anatomy.js';
import { FIRST } from '../src/dogs.js';

become(process.argv[2] ?? FIRST);
