export const lessons = [
  { id: 1, title: 'Pengelolaan Uang dan Aliran Kas', label: 'Mengatur arus kas', duration: '6 Menit' },
  { id: 2, title: 'Tujuan Keuangan dan Jangka Waktu', label: 'Tujuan keuangan', duration: '6 Menit' },
  { id: 3, title: 'Memahami Risiko dan Fluktuasi Nilai', label: 'Risiko investasi', duration: '6 Menit' },
  { id: 4, title: 'Setoran Berkala dan Pertumbuhan Majemuk', label: 'Bunga majemuk', duration: '7 Menit' },
  { id: 5, title: 'Inflasi dan Daya Beli Riil', label: 'Inflasi & daya beli', duration: '6 Menit' },
];

const orders = {
  pelajar: [1, 2, 4, 3, 5],
  pekerja: [1, 3, 5, 2, 4],
  pensiunan: [5, 3, 1, 2, 4],
};

export function lessonsFor(category, source = lessons) {
  const order = orders[String(category || 'pelajar').toLowerCase()];
  return order ? order.map(id => source.find(topic => topic.id === id)) : [...source];
}
