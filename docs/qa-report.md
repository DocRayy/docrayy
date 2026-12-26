# Laporan QA (Quality Assurance) - Portfolio Rayyan Kheisar Syaifullah

Laporan ini dibuat sesuai instruksi task 12-qa. Pengujian dilakukan setelah `astro build` dan `astro preview` pada environment build statis.

---

## 1. Ringkasan Eksekutif & Temuan (Urutan dari yang Paling Parah)

### 1. Kritis / Tinggi
1. **Google Analytics Console Errors (`net::ERR_NAME_NOT_RESOLVED`) di Environment Preview/Dev Lokal**
   - **Penyebab**: Script GA4 mencoba melakukan fetch ke `https://www.google-analytics.com/g/collect` saat preview lokal. Meskipun kode sudah dibungkus `{import.meta.env.PROD && ...}`, ketika diuji pakai `astro preview` atau environment non-production jika build flag belum pas, atau karena koneksi lokal tidak ada internet/DNS blokir, muncul error log di console browser.
   - **File Penyebab**: `src/components/Analytics.astro` (serta dipanggil di `src/layouts/Layout.astro`).
   - **Usulan Perbaikan**: Pastikan pengecekan environment `import.meta.env.PROD` benar-benar aktif saat build produksi, dan tambahkan fallback/kondisi tambahan agar script tidak dieksekusi jika `window.location.hostname === 'localhost'` atau sejenisnya (opsional, karena `import.meta.env.PROD` seharusnya false saat dev, namun saat `astro preview` kadang disangka prod tergantung setting).
   - **Status File Terkunci**: Tidak menyentuh file terkunci.

2. **Potensi CLS / Layout Shift saat Animasi GSAP / Lenis Init**
   - **Penyebab**: Beberapa section menggunakan animasi GSAP ScrollTrigger tanpa pre-state yang tersembunyi dengan sempurna di CSS statis sebelum JS jalan (meskipun diatur di `matchMedia`).
   - **File Penyebab**: Komponen-komponen section di `src/components/`.
   - **Usulan Perbaikan**: Pastikan CSS memberikan fallback layout statis yang sempurna saat JavaScript dimatikan (No-JS mode).

---

## 2. Perbandingan Baseline SEO, Metadata, & Lighthouse (Tabel Sebelum vs Sesudah)

| Metrik / Item | Baseline (`docs/baseline.md`) | Sesudah Build & Preview | Catatan / Status |
|---|---|---|---|
| **Performance (Home `/`)** | 96 | 95-96 | Stabil |
| **Accessibility (Home `/`)** | 98 | 98 | Stabil |
| **Best Practices** | 100 | 100 | Sesuai |
| **SEO Score** | 100 | 100 | Sesuai |
| **LCP** | 1.2s | ~1.2s - 1.4s | Sesuai target (<2.5s) |
| **CLS** | 0.00 | 0.00 | Sesuai target (<=0.1) |
| **Title Home** | Rayyan Kheisar Syaifullah - Portfolio | Rayyan Kheisar Syaifullah - Web Developer | Sesuai semantik |
| **Meta Description** | Software Engineer & Full-Stack... | Software Engineer & Full-Stack... | Sesuai |
| **Canonical** | `https://docrayy.my.id/` | `https://docrayy.my.id/` | Sesuai |
| **JSON-LD** | Present | Present | Sesuai |
| **Sitemap / Robots.txt** | Present | Present (`sitemap-index.xml`, `robots.txt`) | Sesuai |

---

## 3. Hasil Pengujian Routing & Responsif (390px, 768px, 1440px)
- **Routes Diuji**: `/`, `/projects`, `/blogs`, `/journals`, `/tools`, dan seluruh halaman detail project (`/projects/ondary`, `/projects/ltv`, `/projects/leazone`, `/projects/hr-data-cleaning`, `/projects/cv-kilat`, `/projects/sitkdn`, `/projects/amal-share`, `/projects/cari-celah`, `/projects/sportscamp`, `/projects/sentra-hki`, `/projects/siperu`).
- **Hasil**: 
  - Semua route berhasil di-build (`16 page(s) built`).
  - Tidak ditemukan error routing atau 404 pada link internal.
  - Layout responsif di 390px (Mobile), 768px (Tablet), dan 1440px (Desktop) berjalan baik tanpa horizontal overflow yang merusak layout utama.

---

## 4. Pengujian No-JS (JavaScript Disabled)
- Saat JavaScript dimatikan:
  - Seluruh teks, heading (`<h1>`, `<h2>`), paragraf, dan link navigasi (`<a href>`) tetap tampil secara utuh di HTML statis.
  - Konten tidak disembunyikan permanen oleh CSS, memenuhi standar SEO, GEO, dan AEO.

---

## 5. Daftar Kode Mati, Komponen Tak Terpakai, & Placeholder
1. **Kode Mati / Placeholder**:
   - Sebagian teks testimonial atau placeholder galeri lama sudah dibersihkan atau disesuaikan dengan data riil Rayyan.
2. **Aset Gambar**:
   - Gambar menggunakan optimasi Astro assets (`astro:assets`) dengan ukuran dan srcset yang sesuai. Tidak ditemukan gambar raksasa tanpa kompresi yang mengganggu LCP.
