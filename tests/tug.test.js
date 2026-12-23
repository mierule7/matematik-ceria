import test from 'node:test';
import assert from 'node:assert/strict';
import { newTug, pull, tick, outcome, timeLeft, fmtTime, TUG_LIMIT, RIVAL } from '../src/lib/tug.js';
import { tugSvg, STEP_PX } from '../src/ui/tugScene.js';
import { starsFor } from '../src/lib/engine.js';
import { GAMES, COUNTS, DEFAULT_SETTINGS } from '../src/games/index.js';

test('right answers pull toward the player, wrong answers toward the rival', () => {
  const s = newTug();
  pull(s, true); pull(s, true); assert.equal(s.pos, 2);
  pull(s, false); assert.equal(s.pos, 1);
  assert.equal(s.attempts, 3); assert.equal(s.correct, 2);
});

test('rival pulls on its schedule and the player wins by reaching the line', () => {
  const s = newTug({ minutes: 5, rival: 'high' });
  let pulls = 0;
  for (let i = 0; i < RIVAL.high * 2; i++) if (tick(s)) pulls++;
  assert.equal(pulls, 2); assert.equal(s.pos, -2);
  const w = newTug(); for (let i = 0; i < TUG_LIMIT; i++) pull(w, true);
  assert.equal(outcome(w), 'win');
});

test('rope is capped and the match can be lost, drawn or decided on time', () => {
  const l = newTug(); for (let i = 0; i < 20; i++) pull(l, false);
  assert.equal(l.pos, -TUG_LIMIT); assert.equal(outcome(l), 'lose');
  const t = newTug({ minutes: 3 }); assert.equal(outcome(t), null);
  t.active = t.total; assert.equal(outcome(t), 'draw');
  t.pos = 2; assert.equal(outcome(t), 'win'); t.pos = -1; assert.equal(outcome(t), 'lose');
  assert.equal(timeLeft(t), 0); assert.equal(fmtTime(272), '4:32');
});

test('tug scene puts the ribbon where the rope is, with no inline styles', () => {
  assert.ok(tugSvg(3).includes(`translate(${-3 * STEP_PX} 0)`));
  assert.ok(tugSvg(-2).includes(`translate(${2 * STEP_PX} 0)`));
  assert.ok(!/\sstyle=/.test(tugSvg(0)));
});

test('stars scale with the number of questions', () => {
  assert.equal(starsFor(9), 3); assert.equal(starsFor(6), 2); assert.equal(starsFor(3), 1); assert.equal(starsFor(2), 0);
  assert.equal(starsFor(5, 5), 3); assert.equal(starsFor(3, 5), 2); assert.equal(starsFor(14, 15), 3);
});

test('game registry is well-formed', () => {
  assert.equal(new Set(GAMES.map((g) => g.id)).size, GAMES.length);
  for (const g of GAMES) {
    assert.ok(g.bm && g.en && g.ic && g.desc.bm && g.desc.en && g.rules.bm && g.rules.en && g.tags.length);
    for (const k of g.settings) assert.ok(['count', 'dur', 'rival', 'show'].includes(k));
  }
  assert.ok(COUNTS[DEFAULT_SETTINGS.count]);
});
