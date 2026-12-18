import { calculateSimulation, formatRupiah } from '../../engine/calculator.js';

const percent = value => (100 * value).toFixed(1).replace('.', ',') + '%';

export const growthExample = calculateSimulation({
  danaAwal: 1000000, setoranBulanan: 250000, pertumbuhanTahunan: 12,
  jangkaWaktuBulan: 60, rateUnit: 'percent',
});
export const growthRows = [0, 6, 12, 24, 36, 60].map(month => {
  const { akumulasiModal, saldoNominal } = growthExample.monthlyData[month];
  const gain = saldoNominal - akumulasiModal;
  return [`Bulan ${month}`, formatRupiah(akumulasiModal), formatRupiah(saldoNominal),
    formatRupiah(gain), percent(gain / saldoNominal)];
});
export const growthNote = `Dalam 5 tahun, total setoran dan modal awal mencapai ${formatRupiah(growthExample.akumulasiModalAkhir)}. Pertumbuhan menyumbang ${formatRupiah(growthExample.totalPertumbuhan)} atau ${growthRows.at(-1)[4]} dari saldo akhir. Contoh ini mengasumsikan tingkat pertumbuhan tetap, tanpa biaya atau pajak.`;

const cash = { danaAwal: 10000000, jangkaWaktuBulan: 120, inflasiTahunan: 5, rateUnit: 'percent' };
const savings = calculateSimulation(cash);
export const inflationRows = [0, 1, 3, 5, 10].map(year => {
  const { saldoNominal, dayaBeli } = savings.monthlyData[year * 12];
  const loss = saldoNominal - dayaBeli;
  return [`Tahun ${year}`, formatRupiah(saldoNominal), formatRupiah(dayaBeli),
    `${formatRupiah(loss)} (${percent(loss / saldoNominal)})`, Math.floor(dayaBeli / 100000) + ' paket'];
});
const growing = calculateSimulation({ ...cash, pertumbuhanTahunan: 10 });
export const inflationNote = `Sebagai pembanding, jika dana tumbuh 10% per tahun dan inflasi tetap 5%, saldo setelah 10 tahun menjadi ${formatRupiah(growing.saldoNominalAkhir)}. Daya belinya setara ${formatRupiah(growing.dayaBeliAkhir)} dalam harga hari ini. Pertumbuhan ini hanya asumsi simulasi.`;
