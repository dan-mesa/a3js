// What he has found in the open meadow, as shown on the pause screen: one of each buried thing and each colour of rabbit, and how many he has had of it. Those he has never found are only shadows.
import { found } from './finds.js';
import { DOG } from './anatomy.js';

const line = (d, w = 3) => `<path fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" />`;
export const BONE = '<path d="M7.300 20.600a2.700 2.700 0 0 1-1.900-2 2.700 2.700 0 0 1-2-1.900 2.650 2.650 0 0 1 4.300-2.700l6.300-6.300a2.650 2.650 0 0 1 2.700-4.300 2.700 2.700 0 0 1 1.900 2 2.700 2.700 0 0 1 2 1.900 2.650 2.650 0 0 1-4.300 2.700l-6.300 6.300a2.650 2.650 0 0 1-2.700 4.300z" />';
export const RABBIT = document.querySelector('#got-rabbits').parentElement.querySelector('svg').innerHTML;
const SHELF = [
  ['bones', 'bone', 'Bones', '#b59a66', BONE],
  ['bones', 'ball', 'Lost balls', '#a9b51c', '<path d="M12 3a9 9 0 0 0-5.600 1.950c2.600 1.700 4.200 4.200 4.200 7.050s-1.600 5.350-4.200 7.050a9 9 0 0 0 11.200 0c-2.600-1.700-4.200-4.200-4.200-7.050s1.600-5.350 4.200-7.050A9 9 0 0 0 12 3zM5 6.300a9 9 0 0 0 0 11.400c2.200-1.300 3.700-3.400 3.700-5.700S7.200 7.600 5 6.300zM19 6.300c-2.200 1.300-3.700 3.400-3.700 5.700s1.500 4.400 3.700 5.700a9 9 0 0 0 0-11.400z" />'],
  ['bones', 'shoe', 'Horseshoes', '#6d625a', line('M7 19.500C4.400 15.500 3.800 4.500 12 4.500s7.600 11 5 15', 4)],
  ['bones', 'boot', 'Old boots', '#7a4522', '<path d="M8 3h8.500v9.600l3.300 2.100c1 .6 1.500 1.500 1.500 2.600v.7H8zM8 19.300h13.300V21H8z" />'],
  ['bones', 'key', 'Golden keys', '#d99a12', `${line('M11.500 12.500L20 4M16.500 7.500l3 3M14 10l2 2', 2.4)}<path fill-rule="evenodd" d="M8 10.300a5.200 5.200 0 1 0 0 10.400 5.200 5.200 0 0 0 0-10.400zm0 3a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z" />`],
  ['bones', 'crown', 'Crowns', '#d99a12', '<path d="M3 7.500l4.600 3.800L12 4.500l4.400 6.800L21 7.500l-1.700 9.300H4.700zM4.800 18.200h14.400V20H4.800z" />'],
  ['rabbits', 'brown', 'Brown rabbits', '#a87845', RABBIT], ['rabbits', 'black', 'Black rabbits', '#2a221c', RABBIT], ['rabbits', 'white', 'White rabbits', '#fffdf4', RABBIT],
];
// The whole of it as HTML, or nothing if he has not found anything yet.
export function shelf() {
  if (!found('bones').n && !found('rabbits').n) return '';
  return `<h3>${DOG.name}’s finds</h3><ul class="shelf">${SHELF.map(([what, kind, name, colour, icon]) => { const n = found(what).kinds[kind] ?? 0; return `<li class="${n ? kind : 'unfound'}" title="${n ? name : 'Not found yet'}"><svg viewBox="0 0 24 24" fill="currentColor" style="color:${colour}" role="img" aria-label="${n ? name : 'Not found yet'}">${icon}</svg><b>${n ? n.toLocaleString('en') : '?'}</b></li>`; }).join('')}</ul>`;
}
