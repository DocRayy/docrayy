# 01: Fondasi
- Cek setup Lenis dan GSAP yang sudah ada, lalu satukan dalam satu modul motion (misal `src/scripts/motion.ts`) yang dimuat dari layout utama. Event `smooth-scroll:ready` tetap terkirim.
- Buat token CSS, self-host font, style dasar tombol, link, dan heading.
- Buat helper reveal dan parallax yang bisa dipakai ulang lewat atribut `data-*`.
- Hapus smooth scroll atau animasi lama yang bentrok.
Terima: scroll halus di semua route, anchor link jalan, tidak ada instance Lenis ganda setelah pindah halaman.
