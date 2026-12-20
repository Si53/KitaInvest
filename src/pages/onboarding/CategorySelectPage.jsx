import '../../styles/work.css';
import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { Icon } from '../../components/common/Icon.jsx';
import portraits from '../../assets/media/kelas.webp';

const profiles = [
  ['Pelajar', 'Belajar menyisihkan uang saku untuk membeli laptop.', '19% 27%'],
  ['Pekerja', 'Membagi gaji untuk kebutuhan rutin dan dana darurat.', '49% 15%'],
  ['Pensiunan', 'Menjaga daya beli tabungan saat biaya hidup naik.', '92% 15%'],
];

export function CategorySelectPage() {
  const { category, selectCategory, navigateTo } = useApp();
  return (
    <div className="profiles wrap">
      <header>
        <h1>Pilih profil belajar</h1>
        <p>Pilih yang paling sesuai denganmu agar contoh dan urutan materi lebih relevan.</p>
      </header>
      <div className="profile-choices">
        {profiles.map(([id, example, position]) => {
          const selected = category === id;
          return (
            <button key={id} className="profile-choice" aria-pressed={selected}
              onClick={() => { selectCategory(id); navigateTo('form'); }}>
              <span className="profile-photo" aria-hidden="true"
                style={{ backgroundImage: 'url(' + portraits + ')', backgroundPosition: position }}>
                {selected && <span><Icon name="check" size={18} /></span>}
              </span>
              <strong>{id}</strong>
              <span className="profile-example">{example}</span>
              <span className="action">{selected ? 'Lanjut isi profil' : 'Pilih ' + id}</span>
            </button>
          );
        })}
      </div>
      <p className="profile-note">Saat berganti profil, progres belajar tetap tersimpan. Angka keuangan sesi ini akan dihapus.</p>
    </div>
  );
}
export default CategorySelectPage;
