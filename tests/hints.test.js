import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TOPICS } from '../src/curriculum/index.js';
import { RULES, KINDS } from '../src/hints/rules.js';
import { makeQuestion } from '../src/lib/engine.js';
import { highlight, legendHtml } from '../src/lib/highlight.js';

test('rules are well-formed and have colour classes', () => {
  const css = fs.readFileSync('src/styles.css', 'utf8');
  assert.equal(new Set(RULES.map((r) => r.id)).size, RULES.length, 'duplicate rule id');
  for (const r of RULES) {
    assert.ok(KINDS[r.cls], `unknown group ${r.cls}`);
    assert.ok(css.includes(`.kw-${r.cls}`), `missing .kw-${r.cls} in styles.css`);
    assert.ok(r.tip.bm && r.tip.en);
    for (const src of [r.bm, r.en, r.any].filter(Boolean)) new RegExp(src, 'gi'); // must compile
  }
});

test('highlight marks numbers, clue words and the question word', () => {
  const a = highlight('Aiman ada 1,250 keping setem. Dia dapat 300 keping lagi. Berapakah jumlah setem?', 'bm');
  for (const id of ['num', 'more', 'total', 'ask']) assert.ok(a.found.has(id), `missing ${id}`);
  assert.match(a.html, /<mark class="kw kw-num"[^>]*>1,250<\/mark>/);
  const b = highlight('Ibu gives 3/4 of them away. How many kuih is that?', 'en');
  assert.ok(b.found.has('frac') && b.found.has('ask'));
  const c = highlight('Pukul berapakah kelas tamat pada 7:45 pagi?', 'bm');
  assert.ok(c.found.has('ask') && c.found.has('time') && c.found.has('num'));
});

test('highlight escapes HTML and legend lists only present groups', () => {
  assert.ok(!highlight('<b>2</b> & 3', 'en').html.includes('<b>'));
  const lg = legendHtml(new Set(['num', 'total']));
  assert.ok(lg.includes('Nombor') && lg.includes('Tambah') && !lg.includes('Bahagi'));
});

// Guard for future topics: every generated question must be readable with hints.
for (const [key, t] of Object.entries(TOPICS)) {
  for (const level of Object.keys(t.levels)) {
    test(`hints cover ${key} @ ${level} (BM and EN)`, () => {
      for (let i = 0; i < 40; i++) {
        const q = makeQuestion(key, level);
        for (const lang of ['bm', 'en']) {
          const { found } = highlight(q[lang], lang);
          assert.ok(found.has('num'), `${lang}: no number highlighted in "${q[lang]}"`);
          assert.ok(found.has('ask'), `${lang}: no question word in "${q[lang]}"`);
          assert.ok([...found].some((id) => !['num', 'ask'].includes(id)), `${lang}: no clue word in "${q[lang]}"`);
        }
      }
    });
  }
}
