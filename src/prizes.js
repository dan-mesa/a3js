// What he has won: the best round of each game, and the best rosette, which hangs on that game's signposts in the meadow. Kept by the browser under the game's `keep`
// (games.js). Some browsers refuse to keep anything; then the scores are forgotten, and the rosettes hang until the page is closed.
import { GAMES } from './games.js';

const TIERS = ['', 'Bronze', 'Silver', 'Gold'], hung = {};
const recall = (at) => { try { return JSON.parse(localStorage.getItem(at)); } catch { return null; } }, keep = (at, best) => { try { localStorage.setItem(at, JSON.stringify(best)); } catch {} };
// Rounds played before rosettes were kept have only a score, so theirs is worked out from it.
const tier = (kind, was) => (was ? Math.max(0, TIERS.indexOf(was.rosette ?? kind.rosettes?.find(([, least]) => was.score >= least)?.[0])) : 0);

// The rosette that hangs on a game's signposts: 0 for none, then 1, 2 and 3 for bronze, silver and gold. Cheap enough to ask every frame.
export const rosette = (name) => (GAMES[name] ? (hung[name] ??= tier(GAMES[name], recall(GAMES[name].keep))) : 0);

// Notes a finished round. Returns the best round before it, if any, whether this one beat it, and whether it won a better rosette than the one that hung there.
export function award(name, { score, time, rosette: won }) {
  const kind = GAMES[name], was = recall(kind.keep), best = !was || score > was.score, had = Math.max(rosette(name), tier(kind, was)), now = Math.max(had, TIERS.indexOf(won));
  hung[name] = now; if (best || now > had) keep(kind.keep, { ...(best ? { score, time } : was), rosette: TIERS[now] });
  return { was, best, better: now > had };
}
