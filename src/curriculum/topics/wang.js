import { R, P, RM, rd } from '../../lib/helpers.js';
import { CONTENT, nm } from '../content.js';
export default {
  key: 'wang', bm: 'Wang', en: 'Money (RM)', ic: '💰',
  levels: { t3: { p: [1, 6], k: [2, 5] }, t4: { p: [1, 9], k: [2, 5] } },
  gen: (c) => {
    const it = P(CONTENT.food), p = rd(R(...c.p) + R(0, 19) * 0.05), k = R(...c.k), t = rd(p * k);
    const pay = [10, 20, 50, 100].find((x) => x > t), n = nm();
    return {
      bm: `${n} membeli ${k} ${it}. Harga seunit ialah ${RM(p)}. Dia membayar dengan wang RM${pay}. Berapakah baki wang ${n}?`,
      en: `${n} buys ${k} ${it} at ${RM(p)} each and pays with RM${pay}. How much change does ${n} get?`,
      a: rd(pay - t), ex: `${k} × ${RM(p)} = ${RM(t)}.  RM${pay} − ${RM(t)} = ${RM(pay - t)}`,
      s: 0.5, f: RM, // s = distractor step, f = display format
    };
  },
};
