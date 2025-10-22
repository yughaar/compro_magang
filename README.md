# Company Profile - Node.js + Tailwind CSS

Proyek company profile sederhana menggunakan Node.js (Express) untuk backend dan Tailwind CSS untuk frontend.

## Prasyarat
- Node.js 18+

## Instalasi
```bash
npm install
```

## Pengembangan
Jalankan CSS build dan server secara bersamaan untuk pengembangan (hot reload server via nodemon, CSS perlu dijalankan terpisah jika ingin watch):

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Build CSS (produksi)
```bash
npm run build:css
```

## Menjalankan server
```bash
npm start
```

## Struktur Direktori
- `src/server.js` – Server Express dan routing.
- `views/index.html` – Halaman home company profile.
- `src/styles/input.css` – Sumber Tailwind.
- `public/styles.css` – Hasil build Tailwind.
- `public/assets/logo.svg` – Logo sederhana.

## Kustomisasi
- Ubah konten pada `views/index.html` untuk teks, gambar, dan tautan.
- Tambahkan halaman/route baru di `src/server.js` jika diperlukan.


