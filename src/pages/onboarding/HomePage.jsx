import { LessonArt } from '../../components/common/LessonArt.jsx';
import React, { useState } from 'react';
import { Icon } from '../../components/common/Icon.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { lessons, lessonsFor } from '../../data/topics/catalog.js';
import { calculateSimulation, formatRupiah } from '../../engine/calculator.js';
import people from '../../assets/media/kelas.webp';

function SavingsPreview() {
  const { navigateTo, updateSimulationData } = useApp();
  const [amount, setAmount] = useState(500000);
  const [years, setYears] = useState(3);
  const months = years * 12;
  const params = {
    danaAwal: '0', setoranBulanan: String(amount), jangkaWaktuBulan: String(months),
    pertumbuhanTahunan: '5', inflasiTahunan: '3',
  };
  const { saldoNominalAkhir, akumulasiModalAkhir } = calculateSimulation(params);

  function openPlan() {
    updateSimulationData({ ...params, namaTujuan: 'Tabungan rutin', targetDana: String(amount * months) });
    navigateTo('simulation');
  }

  return (
    <section className="savings wrap" aria-labelledby="savings-title">
      <div>
        <h2 id="savings-title">Berapa hasil tabunganmu?</h2>
        <label htmlFor="monthly">Setoran per bulan <b>{formatRupiah(amount)}</b></label>
        <input id="monthly" type="range" min="50000" max="2000000" step="50000" value={amount}
          aria-valuetext={formatRupiah(amount)} onChange={e => setAmount(e.target.valueAsNumber)} />
        <label htmlFor="years">Jangka waktu <b>{years} tahun</b></label>
        <input id="years" type="range" min="1" max="10" value={years}
          aria-valuetext={years + ' tahun'} onChange={e => setYears(e.target.valueAsNumber)} />
      </div>
      <div className="savings-result">
        <p>Perkiraan saldo dalam {years} tahun</p>
        <output htmlFor="monthly years">{formatRupiah(saldoNominalAkhir)}</output>
        <p>Total setoran {formatRupiah(akumulasiModalAkhir)} dengan asumsi pertumbuhan 5% per tahun. Hasil simulasi dapat berbeda dari hasil nyata.</p>
        <button className="action" onClick={openPlan}>Gunakan angka ini di simulasi</button>
      </div>
    </section>
  );
}

export function HomePage() {
  const { navigateTo, category, learningProgress } = useApp();
  const done = learningProgress.completedTopics;
  const ordered = lessonsFor(category);
  const next = ordered.find(lesson => !done.includes(lesson.id));
  const resume = done.length > 0 && next;

  return (
    <>
      <section className="hero">
        <div className="hero-copy wrap">
          <h1>Jago atur uang,<br /><span>mulai hari ini.</span></h1>
          <p>Pelajari cara mengatur uang bulanan dan kenali risiko investasi lewat simulasi tanpa uang asli.</p>
          <div className="hero-actions">
            <button className="action" onClick={() => navigateTo('learning', next?.id)}>
              {resume ? 'Lanjut belajar' : done.length ? 'Ulangi materi' : 'Mulai belajar'}
            </button>
            <button className="action outline" onClick={() => navigateTo('simulation')}>
              <Icon name="calculator" />Coba simulasi
            </button>
          </div>
        </div>
        <img className="hero-art" width="1536" height="1024" fetchPriority="high" src={people}
          alt="Pelajar berhijab biru tua, pekerja, dan pensiunan belajar keuangan bersama" />
      </section>

      <section className="library" aria-labelledby="lessons-title">
        <div className="wrap">
          <div className="library-head">
            <h2 id="lessons-title">Jelajahi materi</h2>
            <button onClick={() => navigateTo('journey')}><Icon name="chart" size={18} />Lihat progres</button>
          </div>
          <div className="lessons">
            {ordered.map(({ id, duration, label }) => (
              <button key={id} className="lesson" data-lesson={id} onClick={() => navigateTo('learning', id)}>
                <LessonArt id={id} cover />
                <strong>{label}</strong>
                <span className="lesson-meta">
                  {done.includes(id) ? <><Icon name="check" size={16} /> Selesai</> :
                    <><Icon name="clock" size={15} /> {duration.toLowerCase()}</>}
                </span>
              </button>
            ))}
          </div>
          <p className="progress-label">{done.length} dari {lessons.length} materi selesai</p>
          <progress aria-label="Progres materi" max={lessons.length} value={done.length} />
        </div>
      </section>

      <SavingsPreview />
    </>
  );
}
export default HomePage;
