import { R, N } from '../../lib/helpers.js';
import { nm } from '../content.js';
export default {
  key: 'add', bm: 'Tambah', en: 'Addition', ic: '➕',
  levels: { t1: { max: 100 }, t2: { max: 1000 }, t3: { max: 99999 }, t4: { max: 999999 } },
  gen: (c) => {
    const lo = Math.max(1, (c.max / 10) | 0);
    const a = R(lo, (c.max * 0.6) | 0), b = R(lo, c.max - a), n = nm();
    return {
      bm: `${n} ada ${N(a)} keping setem. Dia dapat ${N(b)} keping lagi. Berapakah jumlah setem ${n}?`,
      en: `${n} has ${N(a)} stamps and gets ${N(b)} more. How many stamps in total?`,
      a: a + b, ex: `${N(a)} + ${N(b)} = ${N(a + b)}`,
    };
  },
};
