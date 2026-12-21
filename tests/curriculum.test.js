// Runs every topic x level many times and checks each question is well-formed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, LEVELS } from '../src/curriculum/index.js';
import { makeQuestion, topicsFor, buildQuiz } from '../src/lib/engine.js';

const levelIds = new Set(LEVELS.map((l) => l.id));

for (const [key, t] of Object.entries(TOPICS)) {
  for (const level of Object.keys(t.levels)) {
    test(`${key} @ ${level}`, () => {
      assert.ok(levelIds.has(level), `unknown level id "${level}" in topic ${key}`);
      for (let i = 0; i < 300; i++) {
        const q = makeQuestion(key, level);
        for (const f of ['bm', 'en', 'ex']) {
          assert.equal(typeof q[f], 'string');
          assert.ok(!/undefined|NaN/.test(q[f]), `${f} has undefined/NaN: ${q[f]}`);
        }
        assert.ok(Number.isFinite(q.a) || typeof q.a === 'string', 'answer invalid');
        assert.equal(q.o.length, 4, `expected 4 options, got ${q.o.length}`);
        assert.equal(new Set(q.o.map((o) => o.v)).size, 4, 'duplicate options');
        assert.equal(q.o.filter((o) => o.v === q.a).length, 1, 'correct answer must appear exactly once');
        if (typeof q.a === 'number') assert.ok(q.a > 0, 'answer should be positive');
      }
    });
  }
}

test('mixed quiz builds 10 questions for every level that has content', () => {
  for (const l of LEVELS) {
    if (!topicsFor(l.id).length) continue;
    assert.equal(buildQuiz('mix', l.id).length, 10);
  }
});
