import '../../styles/work.css';
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { formatRibuan, parseAngka } from '../../utils/formatters.js';

const fields = {
  usia: ['Usia Pengguna (Tahun)', 'Contoh: 21', 'Tahun'],
  uangSakuBulanan: ['Uang Saku / Pemasukan Bulanan', '1.500.000', '/bulan'],
  pendapatanBulanan: ['Pendapatan Bulanan', '8.000.000', '/bulan'],
  pengeluaranBulanan: ['Pengeluaran Bulanan', '4.000.000', '/bulan'],
  danaDimiliki: ['Dana yang Sudah Dimiliki', '250.000.000', '', 'Total dana pensiun atau tabungan saat ini.'],
  pemasukanRutinBulanan: ['Pemasukan Rutin Bulanan', '3.500.000', '/bulan'],
  tabungan: ['Tabungan yang Dimiliki Saat Ini', '3.000.000'],
};

const profileFields = {
  Pelajar: ['usia', 'uangSakuBulanan', 'tabungan'],
  Pekerja: ['usia', 'pendapatanBulanan', 'pengeluaranBulanan', 'tabungan'],
  Pensiunan: ['usia', 'danaDimiliki', 'pemasukanRutinBulanan', 'pengeluaranBulanan'],
};

export function ProfileFormPage() {
  const { category, financialData, updateFinancialData, navigateTo } = useApp();
  const [form, setForm] = useState(financialData);
  const [errors, setErrors] = useState({});
  const activeFields = profileFields[category];

  if (!activeFields) {
    return <div className="fintech-body-container">
      <button className="action" onClick={() => navigateTo('category')}>Pilih profil belajar</button>
    </div>;
  }

  function handleChange({ target: { name, value } }) {
    setForm(previous => ({ ...previous, [name]: name === 'usia' ? value : parseAngka(value) }));
    if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined }));
  }

  function save(event) {
    event.preventDefault();
    const messages = {};
    for (const name of activeFields) {
      const value = Number(form[name]);
      if (!form[name]) messages[name] = fields[name][0] + ' wajib diisi.';
      else if (name === 'usia' && (!Number.isInteger(value) || value <= 0)) {
        messages[name] = 'Masukkan usia dalam tahun, minimal 1.';
      } else if (!Number.isSafeInteger(value) || value < 0) {
        messages[name] = 'Masukkan angka yang valid.';
      }
    }
    setErrors(messages);
    const first = Object.keys(messages)[0];
    if (first) {
      event.currentTarget.elements.namedItem(first).focus();
      return;
    }
    updateFinancialData(form);
    navigateTo('summary');
  }

  return (
    <div className="fintech-subpage-wrapper">
      <section className="fintech-header-banner">
        <div className="fintech-header-container">
          <h1 className="fintech-page-title">Formulir Profil Keuangan ({category})</h1>
          <p className="fintech-page-subtitle">Data keuanganmu terhapus saat halaman dimuat ulang.</p>
        </div>
      </section>
      <div className="fintech-body-container">
        <form className="fintech-form-card" onSubmit={save} noValidate>
          {activeFields.map(name => {
            const [label, example, suffix, hint] = fields[name];
            const money = name !== 'usia';
            return (
              <div key={name} className="form-group-modern">
                <label htmlFor={name} className="form-label-modern">{label} <span className="text-required">*</span></label>
                {hint && <p className="field-helper-modern">{hint}</p>}
                <div className="input-group-modern">
                  {money && <span className="input-prefix-badge">Rp</span>}
                  <input required type={money ? 'text' : 'number'} inputMode="numeric"
                    min={money ? undefined : 1} id={name} name={name} placeholder={example}
                    className={errors[name] ? 'input-modern input-error' : 'input-modern'}
                    aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? name + '-error' : undefined}
                    value={money ? formatRibuan(form[name]) : form[name]} onChange={handleChange} />
                  {suffix && <span className="input-suffix-badge">{suffix}</span>}
                </div>
                {errors[name] && <p role="alert" id={name + '-error'} className="field-error-modern">{errors[name]}</p>}
              </div>
            );
          })}
          <div className="form-actions-modern">
            <button type="button" className="btn-secondary-light" onClick={() => navigateTo('category')}>Ganti profil</button>
            <button type="submit" className="btn-primary-lime">Simpan &amp; Lihat Ringkasan Data</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ProfileFormPage;
