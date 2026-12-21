import { R, P } from '../../lib/helpers.js';
export default {
  key: 'pec', bm: 'Pecahan', en: 'Fractions', ic: '🍰',
  levels: { t3: { n: [2, 3, 4, 5], one: true, m: [2, 8] }, t4: { n: [3, 4, 5, 6, 8, 10], one: false, m: [2, 12] } },
  gen: (c) => {
    const n = P(c.n), k = c.one ? 1 : R(1, n - 1), t = n * R(...c.m), a = (t / n) * k;
    return {
      bm: `Ibu menyediakan ${t} biji kuih. ${k}/${n} daripada kuih itu diberikan kepada jiran. Berapa biji kuih diberikan?`,
      en: `Mum makes ${t} kuih and gives ${k}/${n} of them to a neighbour. How many kuih is that?`,
      a, ex: `${t} ÷ ${n} = ${t / n}${k > 1 ? `,  ${t / n} × ${k} = ${a}` : ''}`,
    };
  },
};
