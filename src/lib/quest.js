// Pure quest logic (no DOM), unit-tested.
import { STAGES } from '../quest/stages.js';
import { topicsFor, makeQuestion } from './engine.js';
import { P } from './helpers.js';

export const MAX_HEARTS = 3;
export const COINS_PER_CORRECT = 10;

// Topics a stage may use at a level (falls back to every topic of that level).
export function stagePool(stage, level) {
  const avail = topicsFor(level), pool = stage.topics.filter((t) => avail.includes(t));
  return pool.length ? pool : avail;
}
export const buildStage = (i, level) => {
  const pool = stagePool(STAGES[i], level);
  return Array.from({ length: STAGES[i].q }, () => makeQuestion(P(pool), level));
};
// prog = array of stars per stage for one level. A stage opens when the previous one is cleared.
export const isUnlocked = (prog, i) => i === 0 || (prog[i - 1] || 0) > 0;
export const questDone = (prog) => STAGES.every((_, i) => (prog[i] || 0) > 0);
export const normalise = (prog = []) => STAGES.map((_, i) => prog[i] || 0);
