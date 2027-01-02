// The two lights of the portrait and the film, and all there is to say about a light. hours.js has those of the meadow.
// sun: which way it is and how high, in degrees. col: what it gives. sky, ground: what comes from above and below. haze, hazeSun: what far things fade into, away from the sun and towards it. disc: the sun itself. mist: how thick per metre, and how deep.
// warm: 0 by day, 1 when the sun is low. night: 1 for a dark sky with stars. dim: how much is left of light that is not worked out, such as what the grass throws back. flies: fireflies.
import { SUN } from './shared.js';

export const DAY = { sun: SUN, col: [2.42, 2.12, 1.68], sky: [0.36, 0.45, 0.6], ground: [0.2, 0.22, 0.1], warm: 0, night: 0, mist: [0, 2], mistCol: [0.62, 0.62, 0.62], haze: [0.46, 0.62, 0.80], hazeSun: [1.0, 0.84, 0.58], disc: [1, 0.86, 0.62], dim: 1, flies: 0, exposure: 1.22 };
export const MORNING = { ...DAY, sun: [62, 12.5], col: [2.75, 1.86, 1.05], sky: [0.40, 0.43, 0.54], ground: [0.25, 0.21, 0.10], warm: 1, mist: [0.020, 1.7], mistCol: [0.66, 0.58, 0.52], haze: [0.60, 0.58, 0.60], hazeSun: [1.25, 0.78, 0.42], disc: [1, 0.70, 0.40], exposure: 1.30 };
