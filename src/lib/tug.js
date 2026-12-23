// Tarik Tambang (tug of war) rules. Pure logic, unit-tested.
// pos > 0: Sang Kancil (you) is winning. pos < 0: the Crocodile is winning.
export const TUG_LIMIT = 5;
export const RIVAL = { low: 9, med: 7, high: 5 }; // seconds between the rival's pulls

export const newTug = ({ minutes = 5, rival = 'med' } = {}) =>
  ({ pos: 0, active: 0, total: minutes * 60, interval: RIVAL[rival] || RIVAL.med, correct: 0, attempts: 0 });

export function pull(s, ok) {
  s.attempts++;
  if (ok) { s.correct++; s.pos = Math.min(TUG_LIMIT, s.pos + 1); }
  else s.pos = Math.max(-TUG_LIMIT, s.pos - 1);        // a wrong answer is a free pull for the rival
  return s;
}
// One second of active play. Returns true if the rival pulled this second.
export function tick(s) {
  s.active++;
  if (s.active % s.interval === 0) { s.pos = Math.max(-TUG_LIMIT, s.pos - 1); return true; }
  return false;
}
export const timeLeft = (s) => Math.max(0, s.total - s.active);
export const outcome = (s) =>
  s.pos >= TUG_LIMIT ? 'win' : s.pos <= -TUG_LIMIT ? 'lose'
  : s.active >= s.total ? (s.pos > 0 ? 'win' : s.pos < 0 ? 'lose' : 'draw') : null;
export const fmtTime = (sec) => Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
