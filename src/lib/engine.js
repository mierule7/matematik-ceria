// Pure quiz logic (no DOM), so it can be unit-tested.
import { S, P, N, rd } from './helpers.js';
import { TOPICS } from '../curriculum/index.js';

export const topicsFor = (level) => Object.keys(TOPICS).filter((k) => TOPICS[k].levels[level]);

// Build 4 shuffled choices. A question may supply its own `o` (e.g. text answers).
export function makeOptions(q) {
  if (q.o) return S(q.o);
  const s = q.s || 1, f = q.f || N, set = new Set([q.a]);
  for (const d of S([1, -1, 2, -2, 5, -5, 10, -10, 3, -3])) {
    if (set.size > 3) break;
    const v = rd(q.a + d * s);
    if (v > 0) set.add(v);
  }
  return S([...set]).map((v) => ({ v, t: f(v) }));
}

export function makeQuestion(topicKey, level) {
  const t = TOPICS[topicKey];
  const q = t.gen(t.levels[level]);
  q.o = makeOptions(q);
  q.t = topicKey; // which topic this came from
  return q;
}

export function buildQuiz(topic, level, count = 10) {
  const pool = topic === 'mix' ? topicsFor(level) : [topic];
  return Array.from({ length: count }, () => makeQuestion(P(pool), level));
}

// total defaults to 10 so the thresholds stay 9 / 6 / 3 for a 10-question round.
export const starsFor = (score, total = 10) => { const r = score / total; return r >= 0.9 ? 3 : r >= 0.6 ? 2 : r >= 0.3 ? 1 : 0; };
