import { Icon } from '../../components/common/Icon.jsx';
import '../../styles/work.css';
import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { formatRupiah } from '../../engine/calculator.js';

export function DashboardPage() {
  const {
    category,
    financialData,
    learningProgress,
    navigateTo,
    resetLearningData,
  } = useApp();

  const handleReset = () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin menghapus progres belajar, skor kuis, dan lencana? Profil Anda akan tetap tersimpan. Tindakan ini tidak dapat dibatalkan.'
      )
    ) {
      resetLearningData();
      navigateTo('home');
    }
  };

  const hasFinancialData = financialData.usia !== '';

  return (
    <div className="fintech-subpage-wrapper">
      {/* Header Banner (Dark Fintech) */}
      <section className="fintech-header-banner">
        <div className="fintech-header-container">
          <div className="dashboard-banner-top-row">
            <div className="dashboard-quick-actions">
              <button
                type="button"
                className="btn-banner-action"
                onClick={() => navigateTo('category')}
              >
                {category ? 'Ganti profil' : 'Pilih profil'}
              </button>
              <button
                type="button"
                className="btn-banner-danger"
                onClick={handleReset}
              >
                Hapus progres
              </button>
            </div>
          </div>

          <h1 className="fintech-page-title">
            Dasbor belajar
          </h1>
          <p className="fintech-page-subtitle">
            {category ? 'Profil ' + category : 'Tanpa profil'} · {learningProgress.learningLevel}
          </p>
        </div>
      </section>

      {/* Main Body Content */}
      <div className="fintech-body-container">
        {/* Progress Banner (Persentase Penyelesaian Materi) */}
        <div className="dashboard-progress-banner">
          <div className="progress-banner-header">
            <div className="progress-banner-title-group">

              <h3 className="progress-banner-title">Progres materi</h3>
            </div>
            <div className="progress-banner-percent-display">
              <span className="progress-percent-num">{learningProgress.progressPercent}%</span>
              <span className="progress-percent-label">
                ({learningProgress.completedTopics.length} dari 5 Topik Selesai)
              </span>
            </div>
          </div>
          <div className="progress-track-modern">
            <div
              className="progress-fill-lime"
              style={{ width: `${learningProgress.progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* 3 Kartu Navigasi Utama (Ukuran Besar & Modern) */}
        <div className="dashboard-main-nav-grid">
          {[
            ['learning', 'book', 'Belajar', 'Baca materi dan kerjakan kuis sesuai profilmu.'],
            ['simulation', 'calculator', 'Simulasi', 'Uji rencana tabungan dengan setoran dan jangka waktu yang berbeda.'],
            ['journey', 'award', 'Perjalanan belajar', 'Lihat skor kuis dan lencana yang sudah kamu raih.'],
          ].map(([page, icon, title, desc]) => (
            <button className="dashboard-nav-card" key={page} onClick={() => navigateTo(page)}>
              <span className="dashboard-icon"><Icon name={icon} size={38} /></span>
              <strong>{title}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>

        {/* Ringkasan Data Sesi Aktif */}
        <div className="dashboard-panels-grid">
          {/* Panel 1: Data Keuangan (In-Memory) */}
          <div className="fintech-card dashboard-panel">
            <div className="panel-header-modern">
              <h4 className="panel-title-text">Data Keuangan Sesi Ini</h4>
              <span className="badge-volatile-tag">Sesi ini</span>
            </div>

            {hasFinancialData ? (
              <div className="panel-content-modern">
                <div className="panel-stat-row">
                  <span className="panel-stat-label">Usia:</span>
                  <span className="panel-stat-val">{financialData.usia} Tahun</span>
                </div>
                {category === 'Pelajar' && (
                  <>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Uang Saku:</span>
                      <span className="panel-stat-val text-green">
                        {formatRupiah(Number(financialData.uangSakuBulanan))}/bln
                      </span>
                    </div>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Tabungan:</span>
                      <span className="panel-stat-val">{formatRupiah(Number(financialData.tabungan))}</span>
                    </div>
                  </>
                )}
                {category === 'Pekerja' && (
                  <>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Pendapatan:</span>
                      <span className="panel-stat-val text-green">
                        {formatRupiah(Number(financialData.pendapatanBulanan))}/bln
                      </span>
                    </div>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Pengeluaran:</span>
                      <span className="panel-stat-val text-amber">
                        {formatRupiah(Number(financialData.pengeluaranBulanan))}/bln
                      </span>
                    </div>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Tabungan:</span>
                      <span className="panel-stat-val">{formatRupiah(Number(financialData.tabungan))}</span>
                    </div>
                  </>
                )}
                {category === 'Pensiunan' && (
                  <>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Dana Dimiliki:</span>
                      <span className="panel-stat-val text-green">
                        {formatRupiah(Number(financialData.danaDimiliki))}
                      </span>
                    </div>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Pemasukan Rutin:</span>
                      <span className="panel-stat-val">
                        {formatRupiah(Number(financialData.pemasukanRutinBulanan))}/bln
                      </span>
                    </div>
                    <div className="panel-stat-row">
                      <span className="panel-stat-label">Pengeluaran:</span>
                      <span className="panel-stat-val text-amber">
                        {formatRupiah(Number(financialData.pengeluaranBulanan))}/bln
                      </span>
                    </div>
                  </>
                )}

                <div className="panel-actions-row">
                  <button
                    type="button"
                    className="btn-secondary-light btn-sm"
                    onClick={() => navigateTo(category ? 'form' : 'category')}
                  >
                    Ubah Data Profil
                  </button>
                </div>
              </div>
            ) : (
              <div className="panel-empty-modern">
                <p>Belum ada data keuangan untuk sesi aktif ini.</p>
                <button
                  type="button"
                  className="btn-primary-lime btn-sm"
                  onClick={() => navigateTo(category ? 'form' : 'category')}
                >
                  Isi Data Profil Sekarang
                </button>
              </div>
            )}
            <small className="panel-disclaimer-note">
              Data keuangan terhapus saat halaman dimuat ulang.
            </small>
          </div>

          {/* Panel 2: Pencapaian belajar (localStorage) */}
          <div className="fintech-card dashboard-panel">
            <div className="panel-header-modern">
              <h4 className="panel-title-text">Pencapaian belajar</h4>
              <span className="badge-persistent-tag">Di perangkat ini</span>
            </div>

            <div className="panel-content-modern">
              <div className="panel-stat-row">
                <span className="panel-stat-label">Tingkat Belajar:</span>
                <span className="panel-stat-val text-role">{learningProgress.learningLevel}</span>
              </div>
              <div className="panel-stat-row">
                <span className="panel-stat-label">Materi Selesai:</span>
                <span className="panel-stat-val">{learningProgress.completedTopics.length} dari 5 Topik</span>
              </div>

              <div className="panel-badges-section">
                <span className="panel-badges-title">Lencana Diraih:</span>
                {learningProgress.badges.length > 0 ? (
                  <div className="panel-badges-chips">
                    {learningProgress.badges.map((b) => (
                      <span key={b} className="badge-chip-lime">
                        {b}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="no-badge-note">
                    Selesaikan kuis topik pertama untuk membuka lencana perdana Anda!
                  </p>
                )}
              </div>

              <div className="panel-actions-row">
                <button
                  type="button"
                  className="btn-secondary-light btn-sm"
                  onClick={() => navigateTo('journey')}
                >
                  Buka Detail Perjalanan
                </button>
              </div>
            </div>
            <small className="panel-disclaimer-note">
              Progres dan lencana disimpan di peramban ini.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
