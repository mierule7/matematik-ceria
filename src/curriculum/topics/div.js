import { R, N } from '../../lib/helpers.js';
import { nm } from '../content.js';
export default {
  key: 'div', bm: 'Bahagi', en: 'Division', ic: '➗',
  levels: { t3: { q: [11, 99], b: [2, 9] }, t4: { q: [101, 999], b: [2, 9] } },
  gen: (c) => {
    const b = R(...c.b), q = R(...c.q), a = b * q, n = nm();
    return {
      bm: `${n} membahagikan ${N(a)} biji gula-gula sama banyak kepada ${b} orang. Berapa biji seorang dapat?`,
      en: `${n} shares ${N(a)} sweets equally among ${b} people. How many sweets does each get?`,
      a: q, ex: `${N(a)} ÷ ${b} = ${q}`,
    };
  },
};
