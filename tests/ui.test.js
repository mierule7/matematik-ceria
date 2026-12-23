// Drives the real UI (src/main.js) in a fake browser and plays a quest like a child would.
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

// Make shuffling deterministic: with a constant random the correct answer is always option 0.
Math.random = () => 0.5;
const dom = new JSDOM('<main id="app"></main>', { url: 'https://localhost/' });
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;

await import('../src/main.js');
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const click = (s) => { const e = typeof s === 'string' ? $(s) : s; assert.ok(e, `missing ${s}`); e.click(); };
const answer = (idx) => { $$('.o')[idx].click(); click('#nx'); };

test('quest: lose all hearts, retry, win, unlock next stage', () => {
  click('#qb');
  assert.equal($$('.node').length, 4);
  assert.equal($$('.node').filter((n) => n.disabled).length, 3, 'only stage 1 open at first');

  click('.node'); click('#gs');                       // stage 1
  for (let i = 0; i < 3; i++) answer(1);              // 3 wrong answers
  assert.match($('.res').textContent, /Hati habis/);

  click('#rt'); click('#gs');                         // try again
  for (let i = 0; i < 6; i++) answer(0);              // 6 correct
  assert.match($('.res').textContent, /Tahniah/);
  assert.match($('.big').textContent, /★★★/);

  click('#mp');
  assert.equal($$('.node').filter((n) => n.disabled).length, 2, 'stage 2 now open');
  const saved = JSON.parse(localStorage.getItem('mc-quest'));
  assert.equal(saved.p.t3[0], 3);
  assert.equal(saved.coins, 60);
});

test('practice mode still works', () => {
  click('#bk'); // back to menu
  click('[data-k="add"]');
  for (let i = 0; i < 10; i++) answer(0);
  assert.match($('.res').textContent, /10 \/ 10/);
});

test('hint button colours the sentence and tapping a clue word shows a floating note', () => {
  click('#mn');
  click('[data-k="add"]');
  assert.equal($$('mark.kw').length, 0, 'hints start off');
  click('#hb');
  assert.ok($$('mark.kw[data-r]').length >= 3, 'numbers, clue words and question word are marked');
  assert.ok($('.legend'));
  assert.equal($('.tip').hidden, true);
  click($('mark.kw-add[data-r]'));
  assert.equal($('.tip').hidden, false);
  assert.match($('.tip').textContent, /Tambah|Add|addition|tambah/i);
  click('#hb');
  assert.equal($$('mark.kw').length, 0, 'hints can be turned off');
});

test('mastery peak: a wrong answer adds a retry, then 10 correct answers reach the summit', () => {
  click('#bk'); click('#gm'); click('[data-g="peak"]'); click('#play'); click('#gs');
  assert.ok($('svg.scene'), 'mountain scene is shown');
  answer(1);                                         // wrong
  assert.match($('.top .chip').textContent, /🔁 1/);
  for (let i = 0; i < 10; i++) answer(0);            // 10 correct
  assert.match($('.res').textContent, /Sampai ke puncak/);
  assert.match($('.big').textContent, /★★★/);        // 10/11 = 91%
  assert.equal(JSON.parse(localStorage.getItem('mc-peak')).t3, 3);
});

test('picker: shows each game with its own settings and remembers them', () => {
  click('#mn'); click('#gm');
  assert.equal($$('.gcard').length, 3);
  click('[data-g="classic"]');
  assert.ok($('[data-s="count"]') && !$('#s-dur'), 'classic shows question count, not duration');
  click('[data-s="count"] [data-v="low"]');
  click('#play');
  assert.equal($$('.o').length, 4);
  for (let i = 0; i < 5; i++) answer(0);                 // only 5 questions per round now
  assert.match($('.res').textContent, /5 \/ 5/);
  click('#mn'); click('#gm'); click('[data-g="tug"]');
  assert.ok($('#s-dur') && $('[data-s="rival"]') && !$('[data-s="count"]'), 'tug shows duration and rival speed');
});

test('validate-only hides the right answer after a wrong choice', () => {
  click('[data-g="classic"]');
  click('[data-s="show"] [data-v="validate"]');
  click('#play');
  $$('.o')[1].click();                                    // wrong
  assert.ok(!/Jawapan/.test($('#fb').textContent), 'answer not revealed');
  assert.equal($$('.o.ok').length, 0);
  click('#nx'); click('#bk'); click('#gm');
  click('[data-s="show"] [data-v="on"]');
});

test('tarik tambang: five right answers pull the rope to the line and win', () => {
  click('[data-g="tug"]'); click('#play');
  assert.ok($('#rib'), 'rope scene on the intro');
  click('#gs');
  assert.match($('.top .chip').textContent, /⏱ 5:00/);
  for (let i = 0; i < 4; i++) answer(0);
  assert.match($('#rib').style.transform, /translate\(-104px/);   // 4 pulls x 26px toward Sang Kancil
  $$('.o')[0].click();
  assert.match($('#nx').textContent, /Lihat keputusan/);
  click('#nx');
  assert.match($('.res').textContent, /Sang Kancil menang/);
  assert.equal(JSON.parse(localStorage.getItem('mc-tug')).t3, 1);
  click('#mn');
});
