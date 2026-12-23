import test from 'node:test';
import assert from 'node:assert/strict';
import { PEAK_STEPS, CAMPS, newPeak, applyAnswer, isSummit, accuracy, peakStars, positionAt, WAY, nextPeakQuestion } from '../src/lib/peak.js';
import { sceneSvg } from '../src/ui/peakScene.js';

test('trail starts at base camp, ends at the summit and always climbs overall', () => {
  assert.deepEqual(positionAt(0), { x: WAY[0][0], y: WAY[0][1] });
  assert.deepEqual(positionAt(PEAK_STEPS), { x: WAY.at(-1)[0], y: WAY.at(-1)[1] });
  for (let s = 1; s <= PEAK_STEPS; s++) assert.ok(positionAt(s).y < positionAt(s - 1).y, `step ${s} should be higher`);
  assert.ok(CAMPS.every((c) => c > 0 && c < PEAK_STEPS));
});

test('only correct answers climb; wrong answers cause a retry of the same topic', () => {
  const p = newPeak();
  applyAnswer(p, false, 'wang');
  assert.equal(p.steps, 0); assert.equal(p.retries, 1); assert.equal(p.again, 'wang');
  assert.equal(nextPeakQuestion(p, 't3').t, 'wang');
  applyAnswer(p, true, 'wang');
  assert.equal(p.steps, 1); assert.equal(p.again, null);
});

test('summit and stars depend on accuracy (80% = mastery)', () => {
  const run = (wrong) => { const p = newPeak(); for (let i = 0; i < wrong; i++) applyAnswer(p, false, 'add'); while (!isSummit(p)) applyAnswer(p, true, 'add'); return p; };
  assert.equal(peakStars(run(0)), 3);
  assert.equal(peakStars(run(2)), 3);   // 10/12 = 83%
  assert.equal(peakStars(run(3)), 2);   // 10/13 = 77%
  assert.equal(peakStars(run(8)), 1);   // 10/18 = 56%
  assert.ok(accuracy(run(0)) === 1);
});

test('scene renders the avatar at the right spot and lights camps as you climb', () => {
  const at0 = sceneSvg(0), at5 = sceneSvg(5), p = positionAt(5);
  assert.ok(at5.includes(`translate(${p.x} ${p.y})`));
  assert.equal((at0.match(/class="camp on"/g) || []).length, 1, 'only base camp lit at the start');
  assert.ok((sceneSvg(PEAK_STEPS).match(/class="camp on"/g) || []).length === 1 + CAMPS.length);
  assert.ok(!/\sstyle=/.test(at5), 'no inline style attributes (strict CSP)');
});
