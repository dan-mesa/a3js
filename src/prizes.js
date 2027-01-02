// What each dog has won: his best round of each game, and his best rosette, which hangs on that game's signposts in the meadow while he is the one running about. Kept by the browser under
// the game's `keep` (games.js) and the dog's id. Some browsers refuse to keep anything; then the scores are forgotten, and the rosettes hang until the page is closed.
import { GAMES } from './games.js';
import { DOG } from './anatomy.js';
import { his } from './finds.js';

const TIERS = ['', 'Bronze', 'Silver', 'Gold'], hung = {};
// Before there were prizes for each dog there was one set, kept without a name. Those are Arlo's, and stay where they are.
const place = (kind) => (DOG.id === 'arlo' ? kind.keep : his(kind.keep));
const recall = (at) => { try { return JSON.parse(localStorage.getItem(at)); } catch { return null; } }, keep = (at, best) => { try { localStorage.setItem(at, JSON.stringify(best)); } catch {} };
// Rounds played before rosettes were kept have only a score, so theirs is worked out from it.
const tier = (kind, was) => (was ? Math.max(0, TIERS.indexOf(was.rosette ?? kind.rosettes?.find(([, least]) => was.score >= least)?.[0])) : 0);

// The rosette that hangs on a game's signposts: 0 for none, then 1, 2 and 3 for bronze, silver and gold. Cheap enough to ask every frame.
export const rosette = (name) => (GAMES[name] ? ((hung[DOG.id] ??= {})[name] ??= tier(GAMES[name], recall(place(GAMES[name])))) : 0);

// His best round of a game, if he has finished one: { score, time, rosette }.
export const best = (name) => recall(place(GAMES[name]));

// Notes a finished round. Returns his best round before it, if any, whether this one beat it, and whether it won a better rosette than the one that hung there.
export function award(name, { score, time, rosette: won }) {
  const kind = GAMES[name], at = place(kind), was = recall(at), better = !was || score > was.score, had = Math.max(rosette(name), tier(kind, was)), now = Math.max(had, TIERS.indexOf(won));
  hung[DOG.id][name] = now; if (better || now > had) keep(at, { ...(better ? { score, time } : was), rosette: TIERS[now] });
  return { was, best: better, better: now > had };
}
