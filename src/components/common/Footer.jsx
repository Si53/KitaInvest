import React from 'react';
import { BrandWordmark } from './BrandWordmark.jsx';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-brand">
          <BrandWordmark />
          <small>© 2026 KitaInvest</small>
        </div>
        <p>KitaInvest hanya untuk edukasi dan simulasi. Tidak ada transaksi uang asli atau layanan nasihat investasi. Data keuangan hanya disimpan selama sesi ini.</p>
        <div className="footer-team">
          <strong id="team-program">Teknologi Informasi</strong>
          <ul aria-labelledby="team-program">
            <li>Yuhen Aditya Gunawan</li>
            <li>Sion Marcelyo Gunawan</li>
            <li>Wikky Fawwaz Al Maki</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
