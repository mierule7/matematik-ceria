// Mastery Peak: pure logic + path geometry (no DOM), unit-tested.
// Climb PEAK_STEPS steps by answering correctly. A wrong answer does not move you;
// you get a similar question (same topic) to try again. Accuracy decides the stars.
import { topicsFor, makeQuestion } from './engine.js';
import { P } from './helpers.js';

export const PEAK_STEPS = 10;
export const CAMPS = [2, 4, 6, 8];   // steps where a camp tent stands
export const MASTERY = 0.8;           // 80% accuracy = full mastery (3 stars)

export const newPeak = () => ({ steps: 0, attempts: 0, correct: 0, retries: 0, again: null });
export const accuracy = (p) => (p.attempts ? p.correct / p.attempts : 0);
export const isSummit = (p) => p.steps >= PEAK_STEPS;
export const peakStars = (p) => (accuracy(p) >= MASTERY ? 3 : accuracy(p) >= 0.6 ? 2 : 1);

export function applyAnswer(p, ok, topic) {
  p.attempts++;
  if (ok) { p.correct++; p.steps = Math.min(PEAK_STEPS, p.steps + 1); p.again = null; }
  else { p.retries++; p.again = topic; }
  return p;
}
// After a wrong answer, the next question comes from the same topic.
export function nextPeakQuestion(p, level, topic = 'mix') {
  const pool = topic === 'mix' ? topicsFor(level) : [topic];
  return makeQuestion(p.again && pool.includes(p.again) ? p.again : P(pool), level);
}

// Zig-zag trail up the mountain (viewBox 400x260): base camp -> summit.
export const WAY = [[200, 238], [320, 205], [95, 172], [270, 138], [158, 104], [210, 46]];
const SEG = WAY.slice(1).map((b, i) => Math.hypot(b[0] - WAY[i][0], b[1] - WAY[i][1]));
const TOTAL = SEG.reduce((a, b) => a + b, 0);
export function positionAt(step) {
  let d = (Math.max(0, Math.min(PEAK_STEPS, step)) / PEAK_STEPS) * TOTAL;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i] || i === SEG.length - 1) {
      const t = SEG[i] ? Math.min(1, d / SEG[i]) : 0, a = WAY[i], b = WAY[i + 1];
      return { x: Math.round(a[0] + (b[0] - a[0]) * t), y: Math.round(a[1] + (b[1] - a[1]) * t) };
    }
    d -= SEG[i];
  }
}
