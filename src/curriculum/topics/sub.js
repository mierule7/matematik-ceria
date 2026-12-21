import { R, N } from '../../lib/helpers.js';
export default {
  key: 'sub', bm: 'Tolak', en: 'Subtraction', ic: '➖',
  levels: { t1: { max: 100 }, t2: { max: 1000 }, t3: { max: 99999 }, t4: { max: 999999 } },
  gen: (c) => {
    const a = R((c.max / 3) | 0, c.max), b = R(Math.max(1, (c.max / 10) | 0), a - 1);
    return {
      bm: `Sebuah kedai ada ${N(a)} biji telur. ${N(b)} biji sudah dijual. Berapakah baki telur?`,
      en: `A shop has ${N(a)} eggs and ${N(b)} are sold. How many eggs are left?`,
      a: a - b, ex: `${N(a)} − ${N(b)} = ${N(a - b)}`,
    };
  },
};
