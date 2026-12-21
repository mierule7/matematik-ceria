import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { STAGES } from '../src/quest/stages.js';
import { TOPICS, LEVELS } from '../src/curriculum/index.js';
import { topicsFor } from '../src/lib/engine.js';
import { buildStage, stagePool, isUnlocked, questDone, normalise } from '../src/lib/quest.js';

test('stage data is consistent', () => {
  const css = fs.readFileSync('src/styles.css', 'utf8');
  assert.equal(new Set(STAGES.map((s) => s.id)).size, STAGES.length, 'duplicate stage id');
  for (const s of STAGES) {
    for (const t of s.topics) assert.ok(TOPICS[t], `stage ${s.id} uses unknown topic ${t}`);
    assert.ok(css.includes(`.th-${s.id}`), `missing .th-${s.id} colour class in styles.css`);
    for (const k of ['bm', 'en']) assert.ok(s.story[k] && s.reward[k] && s[k]);
  }
});

for (const l of LEVELS) {
  if (!topicsFor(l.id).length) continue;
  test(`every stage builds valid questions at ${l.id}`, () => {
    STAGES.forEach((s, i) => {
      assert.ok(stagePool(s, l.id).length > 0);
      for (let r = 0; r < 20; r++) {
        const qs = buildStage(i, l.id);
        assert.equal(qs.length, s.q);
        for (const q of qs) {
          assert.equal(q.o.length, 4);
          assert.equal(q.o.filter((o) => o.v === q.a).length, 1);
        }
      }
    });
  });
}

test('stages unlock in order', () => {
  assert.ok(isUnlocked([], 0));
  assert.ok(!isUnlocked([], 1));
  assert.ok(isUnlocked([2], 1));
  assert.ok(!isUnlocked([2, 0], 2));
  assert.ok(!questDone(normalise([1, 1])));
  assert.ok(questDone(normalise(STAGES.map(() => 1))));
  assert.equal(normalise([null, 3]).length, STAGES.length);
});
