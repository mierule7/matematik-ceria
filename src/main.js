// UI layer. Curriculum: src/curriculum. Quiz logic: src/lib/engine.js. Quest: src/quest + src/lib/quest.js.
import { LEVELS, TOPICS } from './curriculum/index.js';
import { topicsFor, buildQuiz, starsFor } from './lib/engine.js';
import { STAGES } from './quest/stages.js';
import { buildStage, isUnlocked, questDone, normalise, MAX_HEARTS, COINS_PER_CORRECT } from './lib/quest.js';
import { P, N } from './lib/helpers.js';
import { highlight, legendHtml, ruleById } from './lib/highlight.js';
import { PEAK_STEPS, newPeak, applyAnswer, nextPeakQuestion, isSummit, accuracy, peakStars, positionAt } from './lib/peak.js';
import { sceneSvg } from './ui/peakScene.js';

const app = document.getElementById('app');
const st = { l: 't3', mode: 'practice', topic: null, qs: [], i: 0, sc: 0, streak: 0, done: false, stage: 0, hearts: MAX_HEARTS, earned: 0 };

// Floating note for tapped clue words (positioned with the CSSOM, so it works under the strict CSP).
const tip = document.createElement('div');
tip.className = 'tip'; tip.hidden = true; tip.setAttribute('role', 'tooltip');
document.body.appendChild(tip);
function showTip(el) {
  const r = ruleById(el.dataset.r);
  tip.innerHTML = `<b>${r.tip.bm}</b>${r.tip.en}`;
  tip.hidden = false;
  const b = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
  tip.style.left = Math.max(8, Math.min(b.left + b.width / 2 - w / 2, vw - w - 8)) + 'px';
  tip.style.top = (b.top - h - 8 < 8 ? b.bottom + 8 : b.top - h - 8) + 'px';
}
app.addEventListener('click', (e) => { const k = e.target.closest('mark.kw[data-r]'); if (k) showTip(k); });
app.addEventListener('keydown', (e) => { const k = e.target.closest && e.target.closest('mark.kw[data-r]'); if (k && e.key === 'Enter') showTip(k); });
document.addEventListener('click', (e) => { if (!e.target.closest('mark.kw[data-r]')) tip.hidden = true; });

const store = (k, v) => {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null');
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) { return null; }
};
const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const hasContent = (l) => topicsFor(l).length > 0;
const label = () => LEVELS.find((x) => x.id === st.l).label;
const loadQuest = () => { const q = store('mc-quest') || {}; return { coins: q.coins || 0, p: q.p || {} }; };
st.l = store('mc-level') || 't3';
if (!LEVELS.some((x) => x.id === st.l && hasContent(x.id))) st.l = 't3';

/* ---------------- Home (practice) ---------------- */
function home() {
  st.mode = 'practice';
  const best = store('mc-best') || {}, tp = topicsFor(st.l), groups = [...new Set(LEVELS.map((x) => x.group))];
  app.innerHTML = `<h1>Matematik Ceria 🧮</h1><p class="sub">Latihan matematik · Maths practice</p>
${groups.map((g) => `<h2>${g}</h2><div class="lv">${LEVELS.filter((x) => x.group === g).map((x) =>
  `<button data-l="${x.id}" class="${x.id === st.l ? 'on' : ''}" ${hasContent(x.id) ? '' : 'disabled title="Akan datang / Coming soon"'}>${x.label}</button>`).join('')}</div>`).join('')}
<div class="grid"><button class="t peak" id="pk"><span class="ic">⛰️</span><b>Puncak Kinabalu</b><small>Mastery Peak: daki gunung / climb the mountain</small></button>
<button class="t quest" id="qb"><span class="ic">🗺️</span><b>Pengembaraan Malaysia</b><small>Malaysian Adventure Quest</small></button>
${tp.map((k) => `<button class="t" data-k="${k}"><span class="ic">${TOPICS[k].ic}</span><b>${TOPICS[k].bm}</b><small>${TOPICS[k].en}</small><span class="st">${stars(best[k + st.l] || 0)}</span></button>`).join('')}
${tp.length > 1 ? `<button class="t wide" data-k="mix"><b>🎲 Campur / Mixed</b><small>Semua topik · All topics</small><span class="st">${stars(best['mix' + st.l] || 0)}</span></button>` : ''}</div>`;
  app.querySelectorAll('[data-l]').forEach((e) => (e.onclick = () => { st.l = e.dataset.l; store('mc-level', st.l); home(); }));
  app.querySelectorAll('[data-k]').forEach((e) => (e.onclick = () => start(e.dataset.k)));
  document.getElementById('qb').onclick = questMap;
  document.getElementById('pk').onclick = peakIntro;
}

/* ---------------- Quest ---------------- */
function questMap() {
  st.mode = 'quest';
  const q = loadQuest(), prog = normalise(q.p[st.l]), got = (i) => Object.values(q.p).some((a) => (a[i] || 0) > 0);
  app.innerHTML = `<div class="top"><button class="back" id="bk">← Menu</button><span class="chip">${label()} · 🪙 ${q.coins}</span></div>
<h1>Pengembaraan Malaysia 🗺️</h1><p class="sub">Malaysian Adventure · Selesaikan setiap tempat / Clear every place</p>
<div class="path">${STAGES.map((s, i) => { const open = isUnlocked(prog, i);
  return `<button class="node th-${s.id}" data-i="${i}" ${open ? '' : 'disabled'}><span class="ic">${open ? s.ic : '🔒'}</span><span class="nt"><b>${s.bm}</b><small>${s.en}</small><span class="st">${stars(prog[i])}</span></span><span class="rw">${prog[i] ? s.reward.ic : ''}</span></button>`; }).join('')}</div>
<h2>Koleksi / Collection</h2><div class="coll">${STAGES.map((s, i) => `<span title="${s.reward.en}">${got(i) ? s.reward.ic : '❔'}</span>`).join('')}</div>`;
  document.getElementById('bk').onclick = home;
  app.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => stageIntro(+b.dataset.i)));
}

function stageIntro(i) {
  const s = STAGES[i];
  st.stage = i;
  app.innerHTML = `<div class="top"><button class="back" id="bk">← Peta / Map</button><span class="chip">${label()}</span></div>
<div class="story th-${s.id}"><div class="big2">${s.ic}</div><h1>${s.bm}</h1><p class="sub">${s.en}</p>
<p><b>${s.story.bm}</b></p><p class="mute">${s.story.en}</p>
<p>${s.q} soalan / questions</p><p class="hearts">${'❤️'.repeat(MAX_HEARTS)}</p>
<p>Ganjaran / Reward: ${s.reward.ic} ${s.reward.bm}</p></div>
<button class="go" id="gs">Mula! / Start!</button>`;
  document.getElementById('bk').onclick = questMap;
  document.getElementById('gs').onclick = () => {
    Object.assign(st, { mode: 'quest', i: 0, sc: 0, streak: 0, hearts: MAX_HEARTS, earned: 0, qs: buildStage(i, st.l) });
    quiz();
  };
}

function stageEnd(win) {
  const q = loadQuest(), prog = normalise(q.p[st.l]), s = STAGES[st.stage], next = STAGES[st.stage + 1];
  const n = win ? st.hearts : 0;
  prog[st.stage] = Math.max(prog[st.stage], n);
  q.p[st.l] = prog; q.coins += st.earned;
  store('mc-quest', q);
  if (win) {
    app.innerHTML = `<div class="res"><div class="badge">${s.reward.ic}</div><h1>Tahniah! 🎉</h1>
<p><b>Anda jumpa ${s.reward.bm}!</b><br><span class="mute">You found the ${s.reward.en}!</span></p>
<div class="big">${stars(n)}</div><p>🪙 +${st.earned}</p>
${questDone(prog) ? `<p><b>🏅 Pengembara Malaysia! Anda tamatkan ${label()}.</b><br><span class="mute">Malaysian Explorer! You completed ${label()}.</span></p>` : ''}
${next ? '<button class="go" id="nx">Tempat seterusnya / Next place</button>' : ''}
<button class="go alt" id="mp">Peta / Map</button></div>`;
    if (next) document.getElementById('nx').onclick = () => stageIntro(st.stage + 1);
  } else {
    app.innerHTML = `<div class="res"><div class="badge">💔</div><h1>Hati habis!</h1><p><b>Jangan risau, cuba lagi!</b><br><span class="mute">Out of hearts. Don't worry, try again!</span></p><p>🪙 +${st.earned}</p>
<button class="go" id="rt">Cuba lagi / Try again</button><button class="go alt" id="mp">Peta / Map</button></div>`;
    document.getElementById('rt').onclick = () => stageIntro(st.stage);
  }
  document.getElementById('mp').onclick = questMap;
}

/* ---------------- Question screen (both modes) ---------------- */
function start(k) {
  Object.assign(st, { mode: 'practice', topic: k, i: 0, sc: 0, streak: 0, qs: buildQuiz(k, st.l) });
  quiz();
}

function quiz() {
  const q = st.qs[st.i], quest = st.mode === 'quest', peak = st.mode === 'peak';
  st.done = false;
  const chip = peak ? peakChip() : quest ? `${'❤️'.repeat(st.hearts)}${'🖤'.repeat(MAX_HEARTS - st.hearts)} · 🪙 ${st.earned}` : `${label()} · ⭐ ${st.sc} · 🔥 ${st.streak}`;
  app.innerHTML = `<div class="top"><button class="back" id="bk">${quest ? '← Peta / Map' : '← Menu'}</button><span class="chip">${chip}</span></div>
${peak ? sceneSvg(st.peak.steps) : '<div class="bar"><i id="pb"></i></div>'}
<div class="nota" id="qtxt"></div><button class="hint" id="hb"></button>
<div class="opts">${q.o.map((o, j) => `<button class="o" data-j="${j}">${o.t}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  document.getElementById('bk').onclick = quest ? questMap : home;
  if (peak) placeAvatar(st.peak.steps); else document.getElementById('pb').style.width = (st.i / st.qs.length) * 100 + '%';
  paintQ(q);
  document.getElementById('hb').onclick = () => { store('mc-hint', !store('mc-hint')); paintQ(q); };
  app.querySelectorAll('.o').forEach((b) => (b.onclick = () => answer(+b.dataset.j)));
}

// Draws the question; with hints on, numbers, clue words and the question word are coloured.
function paintQ(q) {
  const on = !!store('mc-hint'), bm = on && highlight(q.bm, 'bm'), en = on && highlight(q.en, 'en');
  document.getElementById('qtxt').innerHTML = `<p class="bm">${on ? bm.html : q.bm}</p><p class="en">${on ? en.html : q.en}</p>` + (on ? legendHtml([...bm.found, ...en.found]) : '');
  const hb = document.getElementById('hb');
  hb.textContent = on ? '💡 Petunjuk: ON / Hint: ON' : '💡 Petunjuk / Hint';
  hb.setAttribute('aria-pressed', String(on));
  tip.hidden = true;
}

function answer(j) {
  if (st.done) return;
  st.done = true;
  const quest = st.mode === 'quest', peak = st.mode === 'peak', q = st.qs[st.i], ok = q.o[j].v === q.a;
  app.querySelectorAll('.o').forEach((b, x) => {
    b.disabled = true;
    if (q.o[x].v === q.a) b.classList.add('ok'); else if (x === j) b.classList.add('no');
  });
  if (ok) { st.sc++; st.streak++; if (quest) st.earned += COINS_PER_CORRECT; } else { st.streak = 0; if (quest) st.hearts--; }
  if (peak) { applyAnswer(st.peak, ok, q.t); moveAvatar(st.peak.steps, ok); }
  const dead = quest && st.hearts === 0, last = st.i === st.qs.length - 1;
  const btn = peak ? (isSummit(st.peak) ? 'Ke puncak! / To the summit!' : 'Seterusnya / Next') : dead ? 'Teruskan / Continue' : last ? (quest ? 'Selesai / Finish' : 'Lihat keputusan / See results') : 'Seterusnya / Next';
  document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><p><b>${ok ? P(['Betul! Pandai! 🎉', 'Hebat! 👏', 'Bagus sekali! 🌟']) : 'Belum tepat 🙂'}</b> ${ok ? (quest ? `Correct! 🪙 +${COINS_PER_CORRECT}` : peak ? 'Correct! 🧗 +1' : 'Correct!') : (quest ? 'Not quite. ❤️ −1' : peak ? 'Not quite. Cuba soalan serupa / Try a similar one.' : 'Not quite.')}</p><p>Jawapan / Answer: <b>${(q.f || N)(q.a)}</b></p><p class="chip">${q.ex}</p></div><button class="go" id="nx">${btn}</button>`;
  const nx = document.getElementById('nx');
  nx.focus();
  nx.onclick = () => {
    if (peak) {
      if (isSummit(st.peak)) return peakEnd();
      st.qs.push(nextPeakQuestion(st.peak, st.l)); st.i++; return quiz();
    }
    if (quest && (dead || last)) return stageEnd(!dead);
    if (!quest && last) return result();
    st.i++; quiz();
  };
}

/* ---------------- Mastery Peak (Puncak Kinabalu) ---------------- */
const peakChip = () => `🧗 ${st.peak.steps}/${PEAK_STEPS} · 🔁 ${st.peak.retries} · 🎯 ${Math.round(accuracy(st.peak) * 100)}%`;
// Avatar is moved with the CSSOM so the CSS transition animates it (allowed by the strict CSP).
function placeAvatar(steps) {
  const av = document.getElementById('av'), p = positionAt(steps);
  av.style.transform = `translate(${p.x}px, ${p.y}px)`;
  av.getBoundingClientRect(); // commit the start position so the next move animates
}
function moveAvatar(steps, ok) {
  const av = document.getElementById('av'), p = positionAt(steps), face = av.querySelector('.face');
  av.style.transform = `translate(${p.x}px, ${p.y}px)`;
  face.classList.add(ok ? 'hop' : 'shake');
  document.querySelectorAll('.camp').forEach((c, i) => { if (i < 4 && steps >= [2, 4, 6, 8][i]) c.classList.add('on'); });
  document.querySelector('.top .chip').textContent = peakChip();
}
function peakIntro() {
  st.mode = 'peak';
  const best = (store('mc-peak') || {})[st.l] || 0;
  app.innerHTML = `<div class="top"><button class="back" id="bk">← Menu</button><span class="chip">${label()}</span></div>
${sceneSvg(0)}<h1>Puncak Kinabalu ⛰️</h1><p class="sub">Mastery Peak</p>
<p><b>Daki ke puncak! Jawab ${PEAK_STEPS} soalan dengan betul. Salah? Cuba soalan serupa.</b></p>
<p class="mute">Climb to the top! Get ${PEAK_STEPS} answers right. Wrong? You get a similar question.</p>
<p>🎯 Ketepatan 80% = 3 bintang / 80% accuracy = 3 stars</p><p>Terbaik / Best: <span class="st">${stars(best)}</span></p>
<button class="go" id="gs">Mula daki! / Start climbing!</button>`;
  document.getElementById('bk').onclick = home;
  document.getElementById('gs').onclick = () => {
    Object.assign(st, { mode: 'peak', peak: newPeak(), i: 0, sc: 0, streak: 0 });
    st.qs = [nextPeakQuestion(st.peak, st.l)];
    quiz();
  };
}
function peakEnd() {
  const p = st.peak, n = peakStars(p), best = store('mc-peak') || {};
  best[st.l] = Math.max(best[st.l] || 0, n);
  store('mc-peak', best);
  const acc = Math.round(accuracy(p) * 100);
  app.innerHTML = `<div class="top"><span></span><span class="chip">${label()}</span></div>${sceneSvg(PEAK_STEPS)}
<div class="res"><h1>Sampai ke puncak! 🏔️</h1><p class="mute">You reached the summit!</p><div class="big">${stars(n)}</div>
<p>🎯 ${acc}% · 🔁 ${p.retries}</p>
<p><b>${n === 3 ? 'Penguasaan 80%! Cemerlang!' : 'Cuba capai 80% ketepatan untuk 3 bintang.'}</b><br><span class="mute">${n === 3 ? 'Mastery reached! Excellent!' : 'Aim for 80% accuracy to earn 3 stars.'}</span></p>
<button class="go" id="ag">Daki lagi / Climb again</button><button class="go alt" id="mn">Menu</button></div>`;
  document.getElementById('ag').onclick = peakIntro;
  document.getElementById('mn').onclick = home;
}

function result() {
  const n = starsFor(st.sc), best = store('mc-best') || {}, key = st.topic + st.l;
  best[key] = Math.max(best[key] || 0, n);
  store('mc-best', best);
  const msg = n === 3 ? ['Cemerlang! Anda bintang matematik!', 'Excellent! You are a maths star!']
    : n === 2 ? ['Bagus! Sikit lagi untuk 3 bintang.', 'Well done! Almost three stars.']
    : ['Teruskan berlatih, anda boleh!', 'Keep practising, you can do it!'];
  app.innerHTML = `<div class="res"><h1>${st.sc} / ${st.qs.length}</h1><div class="big">${stars(n)}</div><p><b>${msg[0]}</b><br><span class="sub">${msg[1]}</span></p><button class="go" id="ag">Main lagi / Play again</button><button class="go alt" id="mn">Menu</button></div>`;
  document.getElementById('ag').onclick = () => start(st.topic);
  document.getElementById('mn').onclick = home;
}

home();
