// All school levels. A level becomes selectable automatically once any
// topic lists its id under `levels`.
export const LEVELS = [
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ id: 't' + n, label: 'Tahun ' + n, group: 'Sekolah Rendah (KSSR)' })),
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ id: 'f' + n, label: 'Tingkatan ' + n, group: 'Sekolah Menengah (KSSM)' })),
];
