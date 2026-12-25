# 11: Google Analytics (GA4)

**Measurement ID:** `G-N0ZVD6YN6R`  <- diisi Rayyan. Hanya di sini tempatnya.

Kalau ID di atas masih `G-N0ZVD6YN6R`, berhenti dan minta ID-nya. Jangan mengarang ID.

## Langkah
- Cek dulu apakah repo sudah punya gtag atau GTM. Jangan sampai terpasang dua kali.
- Buat satu komponen (misal `src/components/Analytics.astro`) dan pasang di `<head>` layout utama, sehingga aktif di semua page.
- Simpan ID sebagai satu konstanta di komponen itu. Script memakai `is:inline`.
- Hanya aktif di production (`import.meta.env.PROD`).
- Definisikan `dataLayer` dan `gtag()` langsung, tetapi muat `https://www.googletagmanager.com/gtag/js?id=ID` setelah event `load` supaya LCP tidak terganggu.
- Jika memakai `<ClientRouter />`: pageview pindah halaman harus tercatat tepat satu kali. Enhanced Measurement GA4 (history change) bisa sudah mencatatnya, jadi jangan kirim `page_view` manual sebelum dicek.

## Terima
- Build production memuat gtag di semua route, dev server tidak.
- Di Network, tiap halaman mengirim satu `page_view`.
- Skor Lighthouse dibandingkan dengan `docs/baseline.md` sesuai gerbang di AGENTS.md.