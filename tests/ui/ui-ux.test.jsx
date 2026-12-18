import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { renderToString } from 'react-dom/server';
import { AppProvider } from '../../src/context/AppContext.jsx';
import { Navbar } from '../../src/components/common/Navbar.jsx';
import { Footer } from '../../src/components/common/Footer.jsx';
import { HomePage } from '../../src/pages/onboarding/HomePage.jsx';
import { CategorySelectPage } from '../../src/pages/onboarding/CategorySelectPage.jsx';
import { ProfileFormPage } from '../../src/pages/onboarding/ProfileFormPage.jsx';
import { SummaryPage } from '../../src/pages/onboarding/SummaryPage.jsx';
import { DashboardPage } from '../../src/pages/onboarding/DashboardPage.jsx';
import { LearningPage } from '../../src/pages/learning/LearningPage.jsx';
import { JourneyPage } from '../../src/pages/journey/JourneyPage.jsx';
import { SimulationPage } from '../../src/pages/simulation/SimulationPage.jsx';
import { GrowthAnimationPlayer } from '../../src/components/media/GrowthAnimationPlayer.jsx';
import { InfographicCard } from '../../src/components/media/InfographicCard.jsx';
import { formatRibuan, parseAngka } from '../../src/utils/formatters.js';
import { useSmoothScrollToTop } from '../../src/utils/useSmoothScrollToTop.js';

describe('Agent 7: UI/UX Audit & Visual Component Tests', () => {
  let mockStorage = {};

  beforeEach(() => {
    mockStorage = {
      kitainvest_user_category: 'Pelajar',
      kitainvest_learning_progress: JSON.stringify({
        completedTopics: [1, 2],
        quizScores: { 1: 100, 2: 90 },
      }),
    };

    global.window = {
      localStorage: {
        getItem: (key) => mockStorage[key] || null,
        setItem: (key, val) => {
          mockStorage[key] = String(val);
        },
        removeItem: (key) => {
          delete mockStorage[key];
        },
        clear: () => {
          mockStorage = {};
        },
      },
      scrollTo: () => {},
    };
  });

  it('1. Navbar: Menampilkan logo KitaInvest, brand, dan menu lengkap', () => {
    const html = renderToString(
      <AppProvider>
        <Navbar />
      </AppProvider>
    );

    // Verifikasi teks brand KitaInvest
    expect(html).toContain('Kita');
    expect(html).toContain('Invest');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('/kitainvest-logo.webp');

    // Verifikasi ikon polyline lama sudah terhapus
    expect(html).not.toContain('brand-icon-box');

    // Verifikasi item navigasi utama
    expect(html).toContain('Beranda');
    expect(html).toContain('Dasbor');
    expect(html).toContain('Belajar');
    expect(html).toContain('Simulasi');
    expect(html).toContain('Perjalanan Belajar');
    expect(html).toContain('Profil Saya');
    expect(html).toContain('Navigasi utama');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="kitainvest-main-navigation"');
    expect(html).toContain('Buka menu navigasi');
  });

  it('Mobile: pemilih materi berlabel tetap mencakup kelima topik', () => {
    const html = renderToString(<AppProvider><LearningPage /></AppProvider>);
    expect(html).toContain('for="mobile-topic-select"');
    expect(html).toContain('id="mobile-topic-select"');
    const select = html.match(/<select[^>]*id="mobile-topic-select"[^>]*>(.*?)<\/select>/s)?.[1];
    expect(select?.match(/<option /g)).toHaveLength(5);
    for (const id of [1, 2, 3, 4, 5]) expect(select).toContain(`value="${id}"`);
  });

  it('Mobile: grafik mempunyai deskripsi dan tabel bulanan bisa diperluas', () => {
    const html = renderToString(<AppProvider><SimulationPage /></AppProvider>);
    expect(html).toContain('Grafik Target Pembelian Laptop: perbandingan saldo nominal');
    expect(html).toContain('aria-controls="monthly-results-table"');
    expect(html).toContain('aria-expanded="false"');
  });

  it('2. Footer: Menampilkan penafian edukasi dan hak cipta 2026', () => {
    const html = renderToString(<Footer />);

    expect(html).toContain('hanya untuk edukasi dan simulasi');
    expect(html).toContain('Tidak ada transaksi uang asli');
    expect(html).toContain('selama sesi ini');
    expect(html).toContain('2026 KitaInvest');
    expect(html).toContain('/kitainvest-logo.webp');
  });

  it('Footer menampilkan program studi dan ketiga nama sesuai urutan', () => {
    const html = renderToString(<Footer />);
    expect(html).toContain('Teknologi Informasi');
    expect([...html.matchAll(/<li>(.*?)<\/li>/g)].map(match => match[1])).toEqual([
      'Yuhen Aditya Gunawan', 'Sion Marcelyo Gunawan', 'Wikky Fawwaz Al Maki',
    ]);
  });

  it('Beranda menautkan kelima materi, progres aktual, dan simulasi', () => {
    const html = renderToString(<AppProvider><HomePage /></AppProvider>);
    for (const icon of ['wallet', 'target', 'compound', 'shield', 'basket']) {
      expect(html).toContain(`data-icon="${icon}"`);
    }
    expect(html).toContain('Jago atur uang');
    expect(html).toContain('Lanjut belajar');
    expect(html).toContain('Coba simulasi');
    expect(html).toContain('hero-art');
    expect(html).toContain('Lihat progres');
    expect(html).toContain('max="5" value="2"');
    expect(html.match(/data-lesson="/g)).toHaveLength(5);
    for (const id of [1, 2, 3, 4, 5]) expect(html).toContain('data-lesson="' + id + '"');
  });

  it('Beranda pengguna baru memulai dari nol', () => {
    mockStorage = {};
    const html = renderToString(<AppProvider><HomePage /></AppProvider>);
    expect(html).toContain('Mulai belajar');
    expect(html).toContain('max="5" value="0"');
  });

  it('Dasbor memuat kemajuan berdasarkan penyimpanan lokal', () => {
    const html = renderToString(<AppProvider><DashboardPage /></AppProvider>);
    for (const icon of ['book', 'calculator', 'award']) {
      expect(html).toContain(`data-icon="${icon}"`);
    }
    expect(html).toContain('Dasbor belajar');
    expect(html).toContain('width:40%');
    expect(html).toContain('Perjalanan belajar');
  });

  it('Ringkasan memuat kategori yang dipilih dan navigasi kembali', () => {
    const html = renderToString(<AppProvider><SummaryPage /></AppProvider>);
    expect(html).toContain('Pelajar');
    expect(html).toContain('Ubah Data Formulir');
  });

  it('4. Kategori Onboarding: Menampilkan 3 kartu peran lengkap', () => {
    const html = renderToString(
      <AppProvider>
        <CategorySelectPage />
      </AppProvider>
    );

    expect(html).toContain('Pilih profil belajar');
    expect(html.match(/class="profile-choice"/g)).toHaveLength(3);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toContain('Pelajar');
    expect(html).toContain('Pekerja');
    expect(html).toContain('Pensiunan');

    // Case studies
    expect(html).toContain('menyisihkan uang saku');
    expect(html).toContain('Membagi gaji');
    expect(html).toContain('Menjaga daya beli');
  });

  it('5. Formulir Profil: Menampilkan input wajib dan suffix/prefix mata uang', () => {
    const html = renderToString(
      <AppProvider>
        <ProfileFormPage />
      </AppProvider>
    );

    expect(html).toContain('Formulir Profil Keuangan');
    expect(html).toContain('Usia Pengguna (Tahun)');
    expect(html).toContain('Tahun');
    expect(html).toContain('Uang Saku / Pemasukan Bulanan');
    expect(html).toContain('Simpan &amp; Lihat Ringkasan Data');
  });

  it.each([
    ['Pelajar', ['uangSakuBulanan', 'tabungan']],
    ['Pekerja', ['pendapatanBulanan', 'pengeluaranBulanan', 'tabungan']],
    ['Pensiunan', ['danaDimiliki', 'pemasukanRutinBulanan', 'pengeluaranBulanan']],
  ])('Profil %s hanya menampilkan bidang yang sesuai', (profile, fields) => {
    mockStorage.kitainvest_user_category = profile;
    const html = renderToString(<AppProvider><ProfileFormPage /></AppProvider>);
    const names = Array.from(html.matchAll(/<input[^>]* name="([^"]+)"/g), match => match[1]);
    expect(names).toEqual(['usia', ...fields]);
  });

  it('6. Halaman Simulasi: Menampilkan form parameter rencana dana dan template preset', () => {
    const html = renderToString(
      <AppProvider>
        <SimulationPage />
      </AppProvider>
    );

    expect(html).toContain('Simulasi tabungan');
    expect(html).toContain('Kurang Rp21.370');
    expect(html.replaceAll('<!-- -->', '')).toContain('Coba setoran Rp400.798 per bulan');
    expect(html).toContain('Rencana tabungan');
    expect(html).toContain('Coba contoh');
    expect(html).toContain('Laptop Belajar (Pelajar)');
    expect(html).toContain('Dana Darurat 6 Bulan (Pekerja)');
    expect(html).toContain('Proteksi Nilai Pensiun (Pensiunan)');
    expect(html).toContain('Perkembangan dana');
    expect(html).toContain('value="12.000.000"');
    expect(html).toContain('value="1.000.000"');
    expect(html).toContain('value="400.000"');
  });

  it('7. Multimedia: Player animasi tanpa autoplay dan infografik responsif', () => {
    const animHtml = renderToString(<GrowthAnimationPlayer />);
    expect(animHtml).toContain('Putar Animasi');
    expect(animHtml).toContain('Ulang Dari Awal');
    expect(animHtml).toContain('Teks Pendamping &amp; Transkrip Pembelajaran');

    const infoHtml = renderToString(<InfographicCard />);
    expect(infoHtml).toContain('Infografik Edukasi');
    expect(infoHtml).toContain('Pemisahan Modal Setoran Sendiri vs Tambahan Pertumbuhan');
    expect(infoHtml).toContain('Uang Setoran Sendiri');
    expect(infoHtml).toContain('Tambahan Nilai Pertumbuhan');
  });

  it('8. Perjalanan Belajar: Menampilkan kemajuan belajar, level, dan lencana', () => {
    const html = renderToString(
      <AppProvider>
        <JourneyPage />
      </AppProvider>
    );

    expect(html).toContain('Perjalanan Belajar');
    expect(html).toContain('Tahap belajar');
    expect(html).toContain('Lencana Pencapaian');
    expect(html).toContain('Topik Pertama Selesai');
  });

  it('9. Pemformatan Ribuan & Angka Indonesia: formatRibuan & parseAngka', () => {
    expect(formatRibuan('12100001')).toBe('12.100.001');
    expect(formatRibuan('1000000')).toBe('1.000.000');
    expect(formatRibuan(400000)).toBe('400.000');
    expect(formatRibuan('')).toBe('');
    expect(formatRibuan(null)).toBe('');

    expect(parseAngka('12.100.001')).toBe('12100001');
    expect(parseAngka('1.000.000')).toBe('1000000');
    expect(parseAngka('Rp 400.000')).toBe('400000');
    expect(parseAngka('')).toBe('');
  });

  it('10. Smooth Scrolling & Action Buttons: Lihat hasil simulasi dan pratinjau tabungan', () => {
    const simHtml = renderToString(
      <AppProvider>
        <SimulationPage />
      </AppProvider>
    );

    // Verifikasi tombol Lihat hasil simulasi dan anchor target ID
    expect(simHtml).toContain('Lihat hasil simulasi');
    expect(simHtml).toContain('hasil-simulasi-section');

    const homeHtml = renderToString(
      <AppProvider>
        <HomePage />
      </AppProvider>
    );

    // Nilai awal Rp500.000 per bulan, 36 bulan, pertumbuhan tahunan 5%.
    expect(homeHtml).toContain('Rp19.344.650');
    expect(homeHtml).toContain('Rp18.000.000');
    expect(homeHtml.match(/type="range"/g)).toHaveLength(2);
    expect(homeHtml).toContain('Gunakan angka ini di simulasi');

    // Verifikasi hook useSmoothScrollToTop terdefinisi
    expect(typeof useSmoothScrollToTop).toBe('function');
  });

  it('11. Halaman Belajar: Tanpa "Intip Peran", memuat Glosarium, Tabel Studi Kasus, Video Player & Transkrip', () => {
    const learningHtml = renderToString(
      <AppProvider>
        <LearningPage />
      </AppProvider>
    );

    // 1. Verifikasi HAPUS "Intip Peran"
    expect(learningHtml).not.toContain('Intip Peran:');
    expect(learningHtml).not.toContain('btn-role-tab');
    expect(learningHtml).not.toContain('context-role-switcher');

    // 2. Verifikasi Kotak Konteks Peran Aktif Langsung
    expect(learningHtml).toContain('Contoh untuk');
    expect(learningHtml).toContain('Pelajar');

    // 3. Verifikasi A. Landasan Teori & Konsep Dasar
    expect(learningHtml).toContain('Konsep utama');

    // 4. Verifikasi B. Istilah penting (Glossary Cards)
    expect(learningHtml).toContain('Istilah penting');
    expect(learningHtml).toContain('glossary-cards-grid');

    // 5. Verifikasi C. Simulasi Tabel / Bedah Angka Nyata
    expect(learningHtml).toContain('fintech-edu-table');
    expect(learningHtml).toContain('simulation-takeaway-banner');

    // 6. Verifikasi Video YouTube Responsif (iframe & non-autoplay)
    expect(learningHtml).toContain('video-player-card-dark');
    expect(learningHtml).toContain('youtube.com/embed/');
    expect(learningHtml).not.toContain('autoplay=1');

    // 7. Verifikasi Panel Ringkasan & Transkrip Inti Video
    expect(learningHtml).toContain('Ringkasan materi');
    expect(learningHtml).toContain('youtube.com/watch?v=');
    expect(learningHtml).toContain('Mode Hemat Kuota / Tanpa Suara');

    // 8. Verifikasi D. Intisari Pembelajaran (Key Takeaways)
    expect(learningHtml).toContain('Intisari Pembelajaran');
    expect(learningHtml).toContain('takeaways-items-list');
  });
});
