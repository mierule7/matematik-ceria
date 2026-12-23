// Game registry. The picker screen is built from this data.
// To add a game: add an entry here, then add its starter to LAUNCHERS in src/main.js.
//   settings: which controls the settings panel shows for this game
//   (count = questions per round, dur = duration, rival = rival speed, show = show answers)
export const COUNTS = { low: 5, med: 10, high: 15 };
export const DURATIONS = [3, 5, 10];
export const DEFAULT_SETTINGS = { topic: 'mix', count: 'med', dur: 5, rival: 'med', show: 'on' };

export const GAMES = [
  { id: 'classic', ic: '📝', bm: 'Klasik', en: 'Classic', settings: ['count', 'show'],
    tags: ['Latihan / Practice', 'Santai / Relaxed'],
    desc: { bm: 'Jawab soalan satu demi satu dan kumpul bintang.', en: 'Answer questions one by one and collect stars.' },
    rules: { bm: 'Jawab semua soalan. Bintang bergantung pada berapa banyak yang betul.', en: 'Answer every question. Stars depend on how many you get right.' } },
  { id: 'peak', ic: '⛰️', bm: 'Puncak Kinabalu', en: 'Mastery Peak', settings: ['show'],
    tags: ['Solo / Solo', 'Penguasaan / Mastery'],
    desc: { bm: 'Daki gunung. Salah? Cuba soalan serupa.', en: 'Climb the mountain. Wrong? Try a similar question.' },
    rules: { bm: 'Setiap jawapan betul = satu langkah (10 langkah). Jawapan salah memberi soalan serupa. Ketepatan 80% = 3 bintang.', en: 'Each right answer is one step (10 steps). A wrong answer gives a similar question. 80% accuracy = 3 stars.' } },
  { id: 'tug', ic: '🪢', bm: 'Tarik Tambang', en: 'Tug of War', settings: ['dur', 'rival', 'show'],
    tags: ['Pantas / Speed', 'Lawan / Duel'],
    desc: { bm: 'Sang Kancil lawan Buaya! Jawapan betul menarik tali.', en: 'Sang Kancil vs the Crocodile! Right answers pull the rope.' },
    rules: { bm: 'Jawapan betul menarik tali ke arah anda. Jawapan salah atau masa berlalu, Buaya menarik. Capai garisan 🏁 untuk menang. Masa berhenti semasa anda membaca jawapan.', en: 'Right answers pull the rope your way. A wrong answer, or time passing, lets the Crocodile pull. Reach the 🏁 line to win. The clock pauses while you read feedback.' } },
];
