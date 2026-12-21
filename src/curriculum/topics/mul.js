import { R, P, N } from '../../lib/helpers.js';
import { CONTENT } from '../content.js';
export default {
  key: 'mul', bm: 'Darab', en: 'Multiplication', ic: '✖️',
  levels: { t3: { a: [11, 99], b: [2, 9] }, t4: { a: [100, 999], b: [2, 9] } },
  gen: (c) => {
    const a = R(...c.a), b = R(...c.b), k = P(CONTENT.sweets);
    return {
      bm: `Setiap kotak ada ${a} keping ${k}. Berapakah jumlah ${k} dalam ${b} kotak?`,
      en: `Each box has ${a} pieces. How many pieces in ${b} boxes?`,
      a: a * b, ex: `${a} × ${b} = ${N(a * b)}`,
    };
  },
};
