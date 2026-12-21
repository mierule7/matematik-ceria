import { R, P, fm, dur } from '../../lib/helpers.js';
export default {
  key: 'masa', bm: 'Masa', en: 'Time', ic: '🕒',
  levels: { t3: { d: [30, 45, 60, 75, 90] }, t4: { d: [45, 75, 90, 105, 120, 150] } },
  gen: (c) => {
    const st = R(7, 11) * 60 + P([0, 15, 30, 45]), d = P(c.d), [b, e] = dur(d);
    return {
      bm: `Kelas muzik bermula pada ${fm(st)} dan berlangsung selama ${b}. Pukul berapakah kelas tamat?`,
      en: `A music class starts at ${fm(st)} and lasts ${e}. What time does it end?`,
      a: st + d, ex: `${fm(st)} + ${b} = ${fm(st + d)}`, s: 15, f: fm,
    };
  },
};
