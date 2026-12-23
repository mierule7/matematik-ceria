// Quest story data. Each stage pulls questions from the listed curriculum topics.
// If none of a stage's topics exist for the chosen level, ALL topics of that
// level are used instead, so new levels work with no changes here.
// To add a stage: add an object, plus a `.th-<id>` colour class in styles.css.
export const STAGES = [
  { id: 'hutan', ic: '🌴', bm: 'Hutan Taman Negara', en: 'Taman Negara Jungle', q: 6, topics: ['add', 'sub'],
    story: { bm: 'Anak Harimau Malaya sesat di dalam hutan! Jawab soalan untuk mencari jalan pulang.', en: 'A Malayan tiger cub is lost in the jungle! Answer the questions to guide it home.' },
    reward: { ic: '🐅', bm: 'Harimau Malaya', en: 'Malayan Tiger' } },
  { id: 'pantai', ic: '🏖️', bm: 'Pantai Langkawi', en: 'Langkawi Beach', q: 6, topics: ['wang', 'mul'],
    story: { bm: 'Penyu-penyu kecil perlu sampai ke laut. Bantu mereka dengan jawapan yang betul!', en: 'Baby turtles must reach the sea. Help them with the right answers!' },
    reward: { ic: '🐢', bm: 'Penyu', en: 'Sea Turtle' } },
  { id: 'gunung', ic: '⛰️', bm: 'Gunung Kinabalu', en: 'Mount Kinabalu', q: 6, topics: ['masa', 'div', 'pec'],
    story: { bm: 'Setiap langkah mendaki ialah satu soalan. Bunga raflesia menunggu di laluan!', en: 'Every step up the mountain is a question. A rafflesia flower waits on the trail!' },
    reward: { ic: '🌺', bm: 'Bunga Raflesia', en: 'Rafflesia Flower' } },
  { id: 'menara', ic: '🏙️', bm: 'Menara Berkembar Petronas', en: 'Petronas Twin Towers', q: 8, topics: [],
    story: { bm: 'Cabaran terakhir di Kuala Lumpur! Sang Kancil memerlukan bantuan anda. Semua topik muncul di sini.', en: 'The final challenge in Kuala Lumpur! Sang Kancil needs your help. Every topic appears here.' },
    reward: { ic: '🦌', bm: 'Sang Kancil', en: 'Sang Kancil (mouse deer)' } },
];
