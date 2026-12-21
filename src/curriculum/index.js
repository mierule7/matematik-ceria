// Topic registry. To add a topic: create src/curriculum/topics/<key>.js,
// then import it here and add it to the list. Nothing else changes.
import add from './topics/add.js';
import sub from './topics/sub.js';
import mul from './topics/mul.js';
import div from './topics/div.js';
import wang from './topics/wang.js';
import masa from './topics/masa.js';
import pec from './topics/pec.js';

export { LEVELS } from './levels.js';
export const TOPICS = Object.fromEntries([add, sub, mul, div, wang, masa, pec].map((t) => [t.key, t]));
