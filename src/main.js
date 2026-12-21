// UI layer. Curriculum lives in src/curriculum, quiz logic in src/lib/engine.js.
import { LEVELS, TOPICS } from './curriculum/index.js';
import { topicsFor, buildQuiz, starsFor } from './lib/engine.js';
import { P, N } from './lib/helpers.js';

const app = document.getElementById('app');
const st = { l: 't3', topic: null, qs: [], i: 0, sc: 0, streak: 0, done: false };

const store = (k, v) => {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null');
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) { return null; }
};
const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const hasContent = (l) => topicsFor(l).length > 0;
st.l = store('mc-level') || 't3';
if (!LEVELS.some((x) => x.id === st.l && hasContent(x.id))) st.l = 't3';

function home() {
  const best = store('mc-best') || {}, tp = topicsFor(st.l), groups = [...new Set(LEVELS.map((x) => x.group))];
  app.innerHTML = `<h1>Matematik Ceria 🧮</h1><p class="sub">Latihan matematik · Maths practice</p>
${groups.map((g) => `<h2>${g}</h2><div class="lv">${LEVELS.filter((x) => x.group === g).map((x) =>
  `<button data-l="${x.id}" class="${x.id === st.l ? 'on' : ''}" ${hasContent(x.id) ? '' : 'disabled title="Akan datang / Coming soon"'}>${x.label}</button>`).join('')}</div>`).join('')}
<div class="grid">${tp.map((k) => `<button class="t" data-k="${k}"><span class="ic">${TOPICS[k].ic}</span><b>${TOPICS[k].bm}</b><small>${TOPICS[k].en}</small><span class="st">${stars(best[k + st.l] || 0)}</span></button>`).join('')}
${tp.length > 1 ? `<button class="t wide" data-k="mix"><b>🎲 Campur / Mixed</b><small>Semua topik · All topics</small><span class="st">${stars(best['mix' + st.l] || 0)}</span></button>` : ''}</div>`;
  app.querySelectorAll('[data-l]').forEach((e) => (e.onclick = () => { st.l = e.dataset.l; store('mc-level', st.l); home(); }));
  app.querySelectorAll('[data-k]').forEach((e) => (e.onclick = () => start(e.dataset.k)));
}

function start(k) {
  Object.assign(st, { topic: k, i: 0, sc: 0, streak: 0, qs: buildQuiz(k, st.l) });
  quiz();
}

function quiz() {
  const q = st.qs[st.i];
  st.done = false;
  app.innerHTML = `<div class="top"><button class="back" id="bk">← Menu</button><span class="chip">${LEVELS.find((x) => x.id === st.l).label} · ⭐ ${st.sc} · 🔥 ${st.streak}</span></div>
<div class="bar"><i id="pb"></i></div>
<div class="nota"><p class="bm">${q.bm}</p><p class="en">${q.en}</p></div>
<div class="opts">${q.o.map((o, j) => `<button class="o" data-j="${j}">${o.t}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  document.getElementById('bk').onclick = home;
  document.getElementById('pb').style.width = (st.i / st.qs.length) * 100 + '%';
  app.querySelectorAll('.o').forEach((b) => (b.onclick = () => answer(+b.dataset.j)));
}

function answer(j) {
  if (st.done) return;
  st.done = true;
  const q = st.qs[st.i], ok = q.o[j].v === q.a, last = st.i === st.qs.length - 1;
  app.querySelectorAll('.o').forEach((b, x) => {
    b.disabled = true;
    if (q.o[x].v === q.a) b.classList.add('ok'); else if (x === j) b.classList.add('no');
  });
  if (ok) { st.sc++; st.streak++; } else st.streak = 0;
  document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><p><b>${ok ? P(['Betul! Pandai! 🎉', 'Hebat! 👏', 'Bagus sekali! 🌟']) : 'Belum tepat 🙂'}</b> ${ok ? 'Correct!' : 'Not quite.'}</p><p>Jawapan / Answer: <b>${(q.f || N)(q.a)}</b></p><p class="chip">${q.ex}</p></div><button class="go" id="nx">${last ? 'Lihat keputusan / See results' : 'Seterusnya / Next'}</button>`;
  const nx = document.getElementById('nx');
  nx.focus();
  nx.onclick = () => { if (last) result(); else { st.i++; quiz(); } };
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
