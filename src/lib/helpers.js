// Small shared helpers used by topic generators and the engine.
export const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const P = (a) => a[R(0, a.length - 1)];
export const S = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
export const N = (n) => (typeof n === 'number' ? n.toLocaleString('en-MY') : n);
export const RM = (n) => 'RM' + n.toFixed(2);
export const rd = (n) => Math.round(n * 100) / 100;

// 12-hour clock in minutes-since-midnight, with Malay day-period words.
export const fm = (t) => {
  const h = Math.floor(t / 60) % 12 || 12;
  return h + ':' + String(t % 60).padStart(2, '0') + ' ' + (t < 720 ? 'pagi' : t < 840 ? 'tengah hari' : 'petang');
};
// Duration in minutes -> [Malay, English]
export const dur = (d) => {
  const h = Math.floor(d / 60), m = d % 60;
  return [
    (h ? h + ' jam' : '') + (h && m ? ' ' : '') + (m ? m + ' minit' : ''),
    (h ? h + (h > 1 ? ' hours' : ' hour') : '') + (h && m ? ' ' : '') + (m ? m + ' minutes' : ''),
  ];
};
