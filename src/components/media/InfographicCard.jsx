import { calculateSimulation, formatRupiah } from '../../engine/calculator.js';
/**
 * Komponen Infografik Finansial - KitaInvest
 * Agent 4: Multimedia & Visual Asset
 * Domain: /src/components/media/
 *
 * Mematuhi RULES.md:
 * - Memisahkan uang setoran vs tambahan nilai pertumbuhan dengan label dan warna yang jelas di ponsel dan desktop.
 * - Desain responsif, mobile-friendly tanpa perlu zoom.
 */

import React, { useState } from 'react';

export function InfographicCard({
  danaAwal = 1000000,
  setoranBulanan = 200000,
  pertumbuhanTahunan = 10,
  inflasiTahunan = 0,
}) {
  const [selectedHorizon, setSelectedHorizon] = useState(36); // default 3 tahun (36 bulan)

  // Opsi jangka waktu: 12 bln (1 thn), 36 bln (3 thn), 60 bln (5 thn), 120 bln (10 thn)
  const horizons = [
    { label: '1 Tahun', months: 12 },
    { label: '3 Tahun', months: 36 },
    { label: '5 Tahun', months: 60 },
    { label: '10 Tahun', months: 120 },
  ];

  const { akumulasiModalAkhir, saldoNominalAkhir: saldoNominal, dayaBeliAkhir } =
    calculateSimulation({ danaAwal, setoranBulanan, pertumbuhanTahunan, inflasiTahunan,
      rateUnit: 'percent', jangkaWaktuBulan: selectedHorizon });
  const inflation = inflasiTahunan > 0;
  const base = inflation ? dayaBeliAkhir : akumulasiModalAkhir;
  const difference = saldoNominal - base;
  const share = saldoNominal ? Math.round(base / saldoNominal * 100) : 0;
  const rest = saldoNominal ? 100 - share : 0;
  const labels = inflation ? ['Daya beli dalam harga hari ini', 'Penurunan daya beli']
    : ['Uang Setoran Sendiri (Modal Pokok)', 'Tambahan Nilai Pertumbuhan (Bunga Majemuk)'];

  return (
    <div className="infographic-container">
      <div className="infographic-header">
        <span className="infographic-badge">Infografik Edukasi</span>
        <h3 className="infographic-title">
          {inflation ? 'Berapa nilai uangmu nanti?' : 'Pemisahan Modal Setoran Sendiri vs Tambahan Pertumbuhan'}
        </h3>
        <p className="infographic-subtitle">
          {inflation ? `Saldo tetap ${formatRupiah(danaAwal)} tanpa bunga. Harga barang naik ${inflasiTahunan}% per tahun.`
            : 'Ubah jangka waktu untuk melihat berapa bagian saldo yang berasal dari setoran dan bunga.'}
        </p>
      </div>

      {/* Selector Jangka Waktu */}
      <div className="infographic-horizon-selector">
        <span className="selector-label">Pilih Jangka Waktu:</span>
        <div className="horizon-buttons-group">
          {horizons.map((h) => (
            <button
              key={h.months} aria-pressed={selectedHorizon === h.months}
              type="button"
              className={`btn-horizon ${selectedHorizon === h.months ? 'active' : ''}`}
              onClick={() => setSelectedHorizon(h.months)}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visualisasi Bar Terpisah */}
      <div className="infographic-visual-wrapper" aria-live="polite">
        <div className="infographic-stacked-bar-container">
          <div
            className="bar-segment bar-modal"
            style={{ width: `${share}%` }}
            title={`${labels[0]}: ${formatRupiah(base)} (${share}%)`}
          >
            {share > 15 && (
              <span className="bar-label">{share}%</span>
            )}
          </div>
          <div
            className="bar-segment bar-growth"
            style={{ width: `${rest}%` }}
            title={`${labels[1]}: ${formatRupiah(difference)} (${rest}%)`}
          >
            {rest > 12 && (
              <span className="bar-label">{rest}%</span>
            )}
          </div>
        </div>

        {/* Legend & Penjelasan Warna (Jelas di HP) */}
        <div className="infographic-cards-grid">
          <div className="infographic-stat-card card-modal">
            <div className="stat-indicator dot-modal"></div>
            <div className="stat-content">
              <span className="stat-label">{labels[0]}</span>
              <span className="stat-value">{formatRupiah(base)}</span>
              <span className="stat-detail">
                {inflation ? 'Nilai setara setelah memperhitungkan inflasi' :
                  `Dana awal ${formatRupiah(danaAwal)} dan total setoran ${formatRupiah(setoranBulanan * selectedHorizon)}`}
              </span>
            </div>
          </div>

          <div className="infographic-stat-card card-growth">
            <div className="stat-indicator dot-growth"></div>
            <div className="stat-content">
              <span className="stat-label">{labels[1]}</span>
              <span className="stat-value">{formatRupiah(difference)}</span>
              <span className="stat-detail">
                {inflation ? 'Selisih antara saldo nominal dan daya beli' : `Asumsi pertumbuhan ${pertumbuhanTahunan}% per tahun`}
              </span>
            </div>
          </div>
        </div>

        {/* Total Hasil Akhir */}
        <div className="infographic-summary-bar">
          <div className="summary-col">
            <span className="summary-title">Saldo nominal</span>
            <span className="summary-amount">{formatRupiah(saldoNominal)}</span>
          </div>
          <div className="summary-note">
            <em>Setelah {selectedHorizon / 12} tahun, {inflation
              ? `daya beli turun sekitar ${rest}%.`
              : `pertumbuhan menyumbang sekitar ${rest}% dari saldo akhir.`}</em>
          </div>
        </div>
      </div>
    </div>
  );
}
export default InfographicCard;
