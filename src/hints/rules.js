// Reading-hint data. Each rule highlights clue words in a word problem and
// explains them in a floating note. To teach a new clue word, add a pattern here.
//   id   unique name       cls  colour group (see KINDS + .kw-<cls> in styles.css)
//   bm / en  regex source for each language (or `any` for both)
//   tip  floating note shown when the word is tapped
export const KINDS = {
  num: ['Nombor', 'Numbers'], ask: ['Cari', 'Find'], add: ['Tambah', 'Add'], sub: ['Tolak', 'Subtract'],
  mul: ['Darab', 'Multiply'], div: ['Bahagi', 'Divide'], frac: ['Pecahan', 'Fraction'],
  money: ['Wang', 'Money'], time: ['Masa', 'Time'],
};

export const RULES = [
  { id: 'num', cls: 'num',
    any: 'RM\\d+(?:\\.\\d+)?|\\d+/\\d+|\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+:\\d{2}|\\d+(?:\\.\\d+)?',
    tip: { bm: 'Nombor penting. Gunakan dalam pengiraan.', en: 'Important number. Use it in your working.' } },
  { id: 'ask', cls: 'ask',
    bm: '\\bpukul berapakah\\b|\\bberapakah\\b|\\bberapa\\b', en: '\\bhow many\\b|\\bhow much\\b|\\bwhat time\\b',
    tip: { bm: 'Ini yang perlu dicari.', en: 'This is what you need to find.' } },
  { id: 'total', cls: 'add', bm: '\\bjumlah\\b', en: '\\bin total\\b|\\btotal\\b',
    tip: { bm: 'Jumlah: semua digabungkan. Tambah, atau darab jika kumpulan sama banyak.', en: 'Total: everything together. Add, or multiply if the groups are equal.' } },
  { id: 'more', cls: 'add', bm: '\\blagi\\b', en: '\\bmore\\b',
    tip: { bm: 'Lagi: bertambah. Guna tambah.', en: 'More: it grows. Use addition.' } },
  { id: 'left', cls: 'sub', bm: '\\bbaki\\b|\\bsudah dijual\\b', en: '\\bleft\\b|\\bare sold\\b|\\bchange\\b',
    tip: { bm: 'Baki atau dijual: ada yang berkurang. Guna tolak.', en: 'Left, sold or change: some is taken away. Use subtraction.' } },
  { id: 'each', cls: 'mul', bm: '\\bsetiap\\b|\\bseunit\\b', en: '\\beach\\b|\\bper\\b',
    tip: { bm: 'Setiap: kumpulan yang sama banyak. Guna darab.', en: 'Each: equal groups. Use multiplication.' } },
  { id: 'share', cls: 'div', bm: '\\bmembahagikan\\b|\\bsama banyak\\b|\\bseorang\\b', en: '\\bshares\\b|\\bequally\\b|\\bdoes each get\\b|\\bamong\\b',
    tip: { bm: 'Dikongsi sama banyak. Guna bahagi.', en: 'Shared equally. Use division.' } },
  { id: 'frac', cls: 'frac', bm: '\\bdaripada\\b', en: '\\bof them\\b',
    tip: { bm: 'Pecahan daripada kumpulan: bahagi dengan nombor bawah, kemudian darab dengan nombor atas.', en: 'Fraction of a group: divide by the bottom number, then multiply by the top number.' } },
  { id: 'money', cls: 'money', bm: '\\bmembeli\\b|\\bmembayar\\b|\\bharga\\b|\\bwang\\b', en: '\\bbuys\\b|\\bpays\\b|\\bprice\\b',
    tip: { bm: 'Wang: 100 sen = RM1. Baki = bayaran tolak jumlah harga.', en: 'Money: 100 sen = RM1. Change = amount paid minus total cost.' } },
  { id: 'time', cls: 'time',
    bm: '\\bbermula\\b|\\bberlangsung\\b|\\bselama\\b|\\btamat\\b|\\bjam\\b|\\bminit\\b|\\bpagi\\b|\\bpetang\\b|\\btengah hari\\b',
    en: '\\bstarts\\b|\\blasts\\b|\\bends?\\b|\\bhours?\\b|\\bminutes?\\b|\\bpagi\\b|\\bpetang\\b|\\btengah hari\\b',
    tip: { bm: 'Masa: masa mula + tempoh = masa tamat. 60 minit = 1 jam.', en: 'Time: start time + duration = end time. 60 minutes = 1 hour.' } },
];
