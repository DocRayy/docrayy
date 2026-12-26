# 06: Journey + transisi hero ke About

Komponen sudah disediakan: `HeroTransition.astro` dan `JourneySection.astro`. **Pakai, jangan tulis ulang.**

1. Di `index.astro`, bungkus hero: `<HeroTransition><HeroInteractive /></HeroTransition>`. File hero tidak diubah. Hapus transisi hero lama jika ada.
2. Ganti hanya blok Journey lama (termasuk script `data-journey-pin`) dengan `<JourneySection education={education} experiences={experiences} />`.
3. About, menu, dan Projects terkunci. Jangan disentuh.

Terima: urutan gerak hero → kartu mengecil → teks berjalan → tanda tangan → About. Tidak ada jarak kosong atau scrollbar horizontal.
Kirim screenshot beberapa progres scroll (1366px dan 390px), lalu tunggu approve.
