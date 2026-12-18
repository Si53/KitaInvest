# Audit antarmuka dan materi KitaInvest

## Temuan yang diperbaiki

- src/styles/study.css:60 — Teks pilihan tahun sebelumnya putih di atas putih. Tombol kini memakai warna teks eksplisit dan tinggi minimum 44 piksel.
- src/context/AppContext.jsx:74 — Tombol Kembali sebelumnya keluar dari aplikasi. Riwayat kini hanya menyimpan rute dan ID topik.
- src/context/AppContext.jsx:84 — Nilai keuangan profil sebelumnya bisa terbawa ke profil baru. Pergantian profil mengosongkan nilai sesi dan mempertahankan progres belajar.
- src/utils/storage.js:71 — ID topik duplikat atau rusak bisa menggelembungkan progres. Hanya topik sah dan unik yang dihitung.
- src/data/topics/topicsData.js:424 — Tabel bunga majemuk memakai angka yang berbeda dari simulasi. Tabel dan infografik kini menggunakan kalkulator bersama.
- src/data/topics/topicsData.js:536 — Tabel daya beli dan perbandingan investasi kini menggunakan faktor inflasi majemuk yang sama dengan simulator.
- src/pages/learning/LearningPage.jsx:347 — Infografik inflasi sebelumnya menampilkan pertumbuhan modal. Kini ilustrasi memakai saldo tetap Rp10 juta dan inflasi 5% per tahun.
- src/data/topics/topicsData.js:450 — Durasi video yang tidak sesuai diganti dengan nama kanal pada kelima materi.

## Pemeriksaan ulang

Jalankan `npm test` dan `npm run build`. Periksa beranda pada lebar 320, 390 dan 590 piksel serta desktop. Buka menu seluler, pilih simulasi, lalu kembali ke beranda. Pindahkan contoh tabungan ke simulasi dan cocokkan saldo akhir. Buka materi bunga majemuk, putar dan jeda animasi, lalu cocokkan angka infografik lima tahun dengan tabel. Di materi inflasi pilih sepuluh tahun dan periksa daya beli Rp6.139.133.

Uji video mencakup judul, kanal, kemunculan kontrol putar, dan pembukaan ringkasan. Isi video tidak diverifikasi dari awal hingga akhir.

## Acuan

- [Frontend Design, Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- [Web Interface Guidelines, Vercel](https://github.com/vercel-labs/web-interface-guidelines)
- [Referensi tata letak Ternak Uang](https://ternakuang.id/)
- [Definisi inflasi, Bank Indonesia](https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/Default.aspx)
