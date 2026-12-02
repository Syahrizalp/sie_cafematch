# CafeMatch (Next.js)

Rancang Bangun Sistem Rekomendasi Kafe di Kota Surabaya Berdasarkan Kategori, Area, dan Rentang Harga Berbasis Web Menggunakan Metode Content-Based Filtering.

| Komponen | Teknologi |
|---|---|
| Frontend + Backend | Next.js 15 (App Router, TypeScript), CSS kustom |
| Database | MySQL (opsional; tanpa MySQL data dibaca dari `data/cafes.json`) |
| Algoritma | Content-Based Filtering + Cosine Similarity (`src/lib/recommender.ts`) |
| Peta | Leaflet + OpenStreetMap (react-leaflet) |
| Notebook | `notebook/cafematch_cbf.ipynb` (pembersihan data, fitur, evaluasi) |

## Menjalankan
```bash
npm install
npm run dev            # http://localhost:3000  (langsung jalan memakai data/cafes.json)
npm test               # unit test Cosine Similarity (Node 22+)
```

## Memakai MySQL
```bash
cp .env.example .env   # isi DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
npm run seed           # membuat tabel `cafes` dan mengimpor 747 kafe
npm run dev
```
Jika `DB_HOST` kosong, aplikasi memakai `data/cafes.json`.

## Struktur
- `src/lib/recommender.ts` – vektor 11 dimensi (kategori 2 + area 5 + harga 4), Cosine Similarity
- `src/lib/data.ts` – sumber data (MySQL atau JSON)
- `src/app/page.tsx` – form + hasil rekomendasi + peta
- `src/app/kafe/page.tsx` – daftar kafe (cari, filter, paginasi)
- `src/app/riwayat/page.tsx` – riwayat pencarian (localStorage browser)
- `src/app/api/recommend/route.ts` – endpoint JSON `/api/recommend?category=&area=&price=&n=`
- `scripts/schema.sql`, `scripts/seed.mjs` – skema dan impor MySQL

## Git + GitHub
```bash
git init && git add . && git commit -m "CafeMatch: versi awal"
git branch -M main
git remote add origin https://github.com/<username>/cafematch.git
git push -u origin main
```
"# sie_cafematch" 
