// Pure helpers (no DOM) that turn a question sentence into highlighted HTML.
import { RULES, KINDS } from '../hints/rules.js';

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ruleById = (id) => RULES.find((r) => r.id === id);

// lang is 'bm' or 'en'. Returns { html, found } where found is a Set of rule ids.
export function highlight(text, lang) {
  const spans = [];
  for (const r of RULES) {
    const src = r[lang] || r.any;
    if (!src) continue;
    const re = new RegExp(src, 'gi');
    let m;
    while ((m = re.exec(text))) {
      if (!m[0]) { re.lastIndex++; continue; }
      spans.push({ s: m.index, e: m.index + m[0].length, r });
    }
  }
  // Earliest first; at the same start the longest wins; overlaps are dropped.
  spans.sort((a, b) => a.s - b.s || (b.e - b.s) - (a.e - a.s));
  let html = '', pos = 0;
  const found = new Set();
  for (const sp of spans) {
    if (sp.s < pos) continue;
    html += esc(text.slice(pos, sp.s)) + `<mark class="kw kw-${sp.r.cls}" tabindex="0" data-r="${sp.r.id}">${esc(text.slice(sp.s, sp.e))}</mark>`;
    pos = sp.e;
    found.add(sp.r.id);
  }
  return { html: html + esc(text.slice(pos)), found };
}

// Colour key shown under the sentence, only for the groups present.
export function legendHtml(foundIds) {
  const classes = new Set([...foundIds].map((id) => ruleById(id).cls));
  return '<div class="legend">' + Object.keys(KINDS).filter((k) => classes.has(k))
    .map((k) => `<span class="kw kw-${k}">${KINDS[k][0]} / ${KINDS[k][1]}</span>`).join('') + '</div>';
}
