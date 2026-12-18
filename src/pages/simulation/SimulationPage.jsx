import '../../styles/planning.css';
import { suggestedDeposit } from './plan.js';
import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import {
  calculateSimulation,
  validateSimulationInput,
  formatRupiah,
} from '../../engine/calculator.js';
import { formatRibuan, parseAngka } from '../../utils/formatters.js';
import { SimulationChart } from '../../components/charts/SimulationChart.jsx';

// Template Skenario Cepat
const presets = [
  {
    name: 'Laptop Belajar (Pelajar)',
    data: {
      namaTujuan: 'Dana Membeli Laptop Belajar',
      targetDana: '12000000',
      danaAwal: '1000000',
      setoranBulanan: '400000',
      jangkaWaktuBulan: '24',
      pertumbuhanTahunan: '10',
      inflasiTahunan: '5',
    },
  },
  {
    name: 'Dana Darurat 6 Bulan (Pekerja)',
    data: {
      namaTujuan: 'Dana Darurat Siaga',
      targetDana: '30000000',
      danaAwal: '5000000',
      setoranBulanan: '1000000',
      jangkaWaktuBulan: '24',
      pertumbuhanTahunan: '8',
      inflasiTahunan: '5',
    },
  },
  {
    name: 'Proteksi Nilai Pensiun (Pensiunan)',
    data: {
      namaTujuan: 'Menjaga Daya Beli Masa Pensiun',
      targetDana: '100000000',
      danaAwal: '80000000',
      setoranBulanan: '500000',
      jangkaWaktuBulan: '36',
      pertumbuhanTahunan: '9',
      inflasiTahunan: '5',
    },
  },
];

const fields = {
  namaTujuan: ['Nama tujuan', 'text'],
  targetDana: ['Target dana', 'money'],
  danaAwal: ['Dana awal', 'money'],
  setoranBulanan: ['Setoran per bulan', 'money'],
  jangkaWaktuBulan: ['Jangka waktu', 'number', 'bulan'],
  pertumbuhanTahunan: ['Pertumbuhan', 'number', '%'],
  inflasiTahunan: ['Inflasi', 'number', '%'],
};

function Field({ name, value, error, change }) {
  const [label, kind, unit] = fields[name];
  const money = kind === 'money';
  const months = name === 'jangkaWaktuBulan';
  return (
    <div className="plan-field">
      <label htmlFor={name}>{label}</label>
      <div className="plan-control">
        {money && <span>Rp</span>}
        <input type={money ? 'text' : kind} name={name} id={name} required
          inputMode={money ? 'numeric' : undefined}
          step={months ? 1 : kind === 'number' ? 'any' : undefined}
          min={months ? 1 : undefined} max={months ? 240 : undefined}
          value={money ? formatRibuan(value) : value}
          aria-invalid={Boolean(error)} aria-describedby={error ? name + '-error' : undefined}
          onChange={event => change(name, money ? parseAngka(event.target.value) : event.target.value)} />
        {unit && <span>{unit}</span>}
      </div>
      {error && <p id={name + '-error'} role="alert">{error}</p>}
    </div>
  );
}

function MonthlyTable({ rows }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="month-detail">
      <button aria-expanded={expanded} aria-controls="monthly-results-table" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Sembunyikan rincian bulanan' : 'Lihat rincian bulanan'}
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <div id="monthly-results-table" hidden={!expanded} role="region" aria-label="Rincian bulanan" tabIndex={0}>
        {expanded && <table>
          <thead><tr><th>Bulan</th><th>Modal sendiri</th><th>Saldo</th><th>Daya beli</th><th>Faktor inflasi</th></tr></thead>
          <tbody>{rows.map(row => (
            <tr key={row.bulan}>
              <th scope="row">{row.bulan}</th>
              <td>{formatRupiah(row.akumulasiModal)}</td>
              <td>{formatRupiah(row.saldoNominal)}</td>
              <td>{formatRupiah(row.dayaBeli)}</td>
              <td>{row.faktorInflasi.toLocaleString('id-ID', { minimumFractionDigits: 4, maximumFractionDigits: 4 })}×</td>
            </tr>
          ))}</tbody>
        </table>}
      </div>
    </div>
  );
}

function Projection({ plan, change }) {
  const { saldoNominalAkhir: balance, targetDana: goal, bulanTercapai: first, tercapai,
    totalPertumbuhan: gain, jangkaWaktuBulan: months, monthlyData } = plan;
  const deposit = suggestedDeposit(plan);
  const pct = Math.min(100, Math.floor(balance / goal * 1000) / 10);
  return (
    <>
      <section className="plan-panel forecast">
        <div aria-live="polite" aria-atomic="true">
          <h2>Perkiraan saldo dalam {months} bulan</h2>
          <strong className="forecast-total">{formatRupiah(balance)}</strong>
          <div className="goal-track" aria-hidden="true"><div style={{width: pct + '%'}} /></div>
          <div className="goal-label">
            <span>Target {formatRupiah(goal)} · {pct.toLocaleString('id-ID')}%</span>
            <b className={tercapai ? 'met' : 'short'}>{tercapai ? 'Target tercapai' : 'Kurang ' + formatRupiah(Math.ceil(plan.kekuranganDana))}</b>
          </div>
          {first !== null && <p className="goal-note">
            {first === 0 ? 'Dana awal sudah memenuhi target.' : 'Target pertama kali tercapai pada bulan ke-' + first + '.'}
            {!tercapai && ' Saldo kembali turun di bawah target pada akhir periode.'}
          </p>}
        </div>
        {deposit !== null && <button className="try-deposit" onClick={() => change('setoranBulanan', String(deposit))}>
          Coba setoran {formatRupiah(deposit)} per bulan
        </button>}
        <dl className="balance-parts">
          <div><dt>Modal sendiri</dt><dd>{formatRupiah(plan.akumulasiModalAkhir)}</dd></div>
          <div><dt>{gain < 0 ? 'Penurunan nilai' : 'Hasil pertumbuhan'}</dt>
            <dd className={gain < 0 ? 'short' : 'met'}>{gain < 0 ? '−' : '+'}{formatRupiah(Math.abs(gain))}</dd></div>
          <div><dt>Daya beli hari ini</dt><dd>{formatRupiah(plan.dayaBeliAkhir)}</dd></div>
        </dl>
        <details className="explain-plan">
          <summary>Cara membaca hasil</summary>
          <p>Modal sendiri adalah dana awal ditambah semua setoran di akhir bulan. Saldo akhir sudah memperhitungkan pertumbuhan. Daya beli menunjukkan nilai saldo akhir dalam harga hari ini setelah memperhitungkan inflasi.</p>
          <p>Target dibandingkan dengan saldo akhir, tanpa penyesuaian inflasi. Pertumbuhan dan inflasi diasumsikan tetap setiap tahun.</p>
        </details>
      </section>
      <section className="plan-panel plan-chart">
        <h2>Perkembangan dana</h2>
        <p>{plan.namaTujuan}</p>
        <SimulationChart monthlyData={monthlyData} targetDana={goal} namaTujuan={plan.namaTujuan} />
        <MonthlyTable rows={monthlyData} />
      </section>
      <p className="plan-notice">Hasil ini hanya simulasi. Nilai investasi dapat berubah dan tidak dijamin.</p>
    </>
  );
}

export function SimulationPage() {
  const { simulationData, updateSimulationData, financialData } = useApp();
  const [form, setForm] = useState(() => ({
    namaTujuan: simulationData.namaTujuan || 'Target Pembelian Laptop',
    targetDana: simulationData.targetDana || '12000000',
    danaAwal: simulationData.danaAwal || financialData.tabungan || financialData.danaDimiliki || '1000000',
    setoranBulanan: simulationData.setoranBulanan || '400000',
    jangkaWaktuBulan: simulationData.jangkaWaktuBulan || '24',
    pertumbuhanTahunan: simulationData.pertumbuhanTahunan || '12',
    inflasiTahunan: simulationData.inflasiTahunan || '5',
  }));
  const { errors, plan } = useMemo(() => {
    const params = { ...form, rateUnit: 'percent' };
    const { errors } = validateSimulationInput(params);
    if (Number(form.jangkaWaktuBulan) > 240) errors.jangkaWaktuBulan = 'Gunakan maksimal 240 bulan.';
    return { errors, plan: Object.keys(errors).length ? null : calculateSimulation(params) };
  }, [form]);

  function apply(next) {
    setForm(next);
    updateSimulationData(next);
  }
  const change = (name, value) => apply({ ...form, [name]: value });
  const field = name => <Field name={name} value={form[name]} error={errors[name]} change={change} />;
  const selected = presets.findIndex(p => Object.keys(p.data).every(k => form[k] === p.data[k]));
  const months = Number(form.jangkaWaktuBulan);
  const duration = [months >= 12 && Math.floor(months / 12) + ' tahun', months % 12 && (months % 12) + ' bulan'].filter(Boolean).join(' ');

  function showResults(event) {
    event.preventDefault();
    if (plan) {
      const section = document.getElementById('hasil-simulasi-section');
      section.focus({ preventScroll: true });
      section.scrollIntoView({block: 'start'});
    } else {
      const invalid = event.currentTarget.elements.namedItem(Object.keys(errors)[0]);
      const details = invalid?.closest('details');
      if (details) details.open = true;
      invalid?.focus();
    }
  }

  return (
    <>
      <header className="plan-header">
        <div className="wrap">
          <h1>Simulasi tabungan</h1>
          <p>Ubah target, setoran, atau waktu. Hasilnya langsung diperbarui.</p>
        </div>
      </header>
      <div className="planner wrap">
        <form className="plan-panel plan-inputs" noValidate onSubmit={showResults}>
          <h2>Rencana tabungan</h2>
          <div className="plan-field plan-examples">
            <label htmlFor="scenario">Coba contoh</label>
            <select id="scenario" value={selected} onChange={event => apply(presets[event.target.value].data)}>
              <option value="-1" disabled>Pilih contoh rencana</option>
              {presets.map((p, index) => <option key={p.name} value={index}>{p.name}</option>)}
            </select>
          </div>
          {field('namaTujuan')}
          {field('targetDana')}
          {field('danaAwal')}
          {field('setoranBulanan')}
          {field('jangkaWaktuBulan')}
          {!errors.jangkaWaktuBulan && months >= 12 && <span className="plan-years">Setara dengan {duration}</span>}
          <details className="plan-assumptions">
            <summary>Asumsi per tahun
              <small>Pertumbuhan {form.pertumbuhanTahunan}% · Inflasi {form.inflasiTahunan}%</small>
            </summary>
            <div>{field('pertumbuhanTahunan')}{field('inflasiTahunan')}</div>
          </details>
          <button className="action" type="submit">Lihat hasil simulasi</button>
        </form>
        <div className="plan-results" tabIndex={-1} id="hasil-simulasi-section">
          {plan ? <Projection plan={plan} change={change} /> :
            <p role="status" className="plan-panel">Periksa kolom yang ditandai agar hasil simulasi bisa ditampilkan.</p>}
        </div>
      </div>
    </>
  );
}

export default SimulationPage;
