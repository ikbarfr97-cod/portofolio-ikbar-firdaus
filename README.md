# Portofolio Ikbar Firdaus

Website portofolio personal (React + Tailwind CSS + Framer Motion), dibuat menjadi **satu file HTML** statis.

## Isi folder

| Path | Fungsi |
|---|---|
| `dist/index.html` | Hasil akhir, siap di-hosting (setelah `npm run build`). Salinan siap pakai ada di `portofolio-react.html`. |
| `src/app.jsx` | Seluruh kode React: komponen, data proyek, sertifikat, pendidikan, dll. |
| `src/icons.js` | Logo teknologi (SVG inline). |
| `src/assets.js` | Gambar dalam format base64 (dibuat otomatis dari folder `images/`). |
| `images/` | Gambar asli: foto, cutout, logo, screenshot proyek, sertifikat, QR. |
| `build.mjs` | Skrip build (esbuild) yang merakit semuanya menjadi `dist/index.html`. |
| `make-assets.mjs` | Mengubah isi `images/` menjadi `src/assets.js`. |

## Cara membangun ulang

Butuh Node.js 18+.

```bash
npm install          # memasang esbuild
npm run assets       # (opsional) bila kamu mengganti file di images/
npm run build        # menghasilkan dist/index.html
```

`npm run build:dev` menghasilkan versi tidak diminifikasi agar mudah dibaca/di-debug.
Buka `dist/index.html` di browser, atau unggah ke hosting statis (Netlify, Vercel, GitHub Pages, dll.).

## Mengubah isi

Semua konten ada di `src/app.jsx`:

- **Teks hero & tagline:** komponen `Hero` dan `WORDS` (animasi mengetik).
- **Pendidikan / Pengalaman / Organisasi:** array `EDU`, `EXP`, `ORG`.
- **Proyek:** array `PROJ` (`n` judul, `s` ringkasan kartu, `d` deskripsi detail, `tech` daftar teknologi, `im` galeri gambar, `cv` cover kartu, `l` tampilkan tombol "Lihat Proyek").
- **Sertifikat:** array `CERT`. **Tech Stack:** array `STACK` (kunci ikon ada di `src/icons.js`).
- **Kontak & sosial media:** array `SOC`, konstanta `EMAIL`, `LINK`.
- **Mengganti gambar:** timpa file di `images/` dengan nama yang sama (mis. `foto.webp`, `ron.webp`, `qr.png`), jalankan `npm run assets` lalu `npm run build`.

## Catatan

- Halaman memuat React, Framer Motion, Tailwind (CDN), dan Google Fonts dari internet, jadi butuh koneksi saat dibuka.
- Formulir kontak tidak memakai server: tombol kirim membuka aplikasi email dengan pesan terisi (`mailto:`).
- Tombol "Lihat Proyek" masih mengarah ke `https://bit.ly/portfolioikbarfirdaus`; ganti `LINK` atau tambahkan link per proyek.
- Logo teknologi berasal dari set Iconify "logos" dan Simple Icons (lisensi bebas). Pastikan kamu memiliki hak untuk memakai foto (termasuk foto Cristiano Ronaldo di `images/ron.webp`) pada situs publik.

## Deploy ke Vercel

Proyek ini sudah menyertakan `vercel.json` (build: `npm run build`, output: `dist`).

**Cara 1 - lewat GitHub (disarankan, otomatis update setiap kali kamu push):**
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini (tanpa `node_modules`).
2. Buka vercel.com, masuk dengan akun GitHub, klik **Add New > Project**, lalu pilih repository tadi.
3. Biarkan pengaturan bawaan (Framework Preset: Other; Build Command dan Output Directory sudah terisi dari `vercel.json`), klik **Deploy**.
4. Setelah selesai kamu mendapat alamat `nama-proyek.vercel.app`.

**Cara 2 - lewat terminal (tanpa GitHub):**
```bash
npm install -g vercel
vercel login
vercel          # pratinjau
vercel --prod   # rilis produksi
```

**Domain sendiri:** Project > Settings > Domains > tambahkan domain, lalu arahkan DNS sesuai petunjuk Vercel.
