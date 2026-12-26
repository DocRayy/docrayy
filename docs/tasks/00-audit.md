# 00: Audit (tanpa mengubah kode)
0. Buka semua gambar di `docs/references/lando/`. Tulis `docs/referensi-lando.md`: per gambar catat layout, grid, proporsi, warna, tipografi, dan elemen khasnya. Usulkan section mana yang memakai gambar tambahan, lalu tunggu approve. Tidak perlu meminta screenshot lagi.
1. Petakan repo: page, layout, komponen, sumber data, cara styling, library animasi yang sudah ada, pemakaian ClientRouter.
2. Dengan playwright-cli, buka https://landonorris.com (serta /on-track dan /off-track) di 1440px dan 390px. Tunggu loader selesai, screenshot setiap kira-kira satu tinggi layar, termasuk menu terbuka. Catat warna, tipografi, spacing, dan gerak saat scroll.
3. Screenshot situs sekarang (https://docrayy.my.id) sebagai "sebelum".
4. Tulis `docs/audit.md`: daftar section yang ada (urutan asli), aset yang tersedia, aset/data yang kurang, koreksi token di AGENTS.md, dan pertanyaan untuk Rayyan.
Kalau situs referensi tidak bisa dirender, katakan, jangan mengarang tampilannya.

## Baseline SEO, performance, GEO, AEO
Sebelum ada perubahan, simpan `docs/baseline.md`:
- Lighthouse mobile (median 3 kali, pada build + preview) untuk `/`, `/projects`, satu detail project, dan `/blogs`. Catat skor, LCP, CLS, TBT. INP tidak diukur Lighthouse: catat data lapangan jika ada.
- Per route: title, meta description, canonical, OG, daftar heading, JSON-LD, jumlah link internal, dan teks HTML tanpa JavaScript.
- Isi sitemap, robots.txt, llms.txt (tulis "tidak ada" kalau memang tidak ada).
