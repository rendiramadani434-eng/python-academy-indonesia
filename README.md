# Python Academy Indonesia

Platform belajar Python interaktif berbahasa Indonesia — materi lengkap, playground kode berbasis Pyodide (Python langsung di browser), kuis, proyek, dan sertifikat. Dibangun dengan React + Vite + TypeScript. Data pengguna (progres, dll) disimpan di `localStorage` browser — tidak ada backend/server.

## Menjalankan secara lokal

**Prasyarat:** Node.js (versi 18+ disarankan)

1. Install dependency:
   ```bash
   npm install
   ```
2. Jalankan mode development:
   ```bash
   npm run dev
   ```
3. Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`. Untuk preview hasil build secara lokal:

```bash
npm run preview
```

## Deploy ke Vercel

1. Push project ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → import repo tersebut.
3. Vercel akan otomatis mendeteksi framework **Vite**. Pastikan pengaturannya:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Tidak ada environment variable yang perlu diset karena project ini murni client-side (tanpa API key).

Setiap kali push ke branch utama, Vercel akan otomatis build & deploy ulang.
