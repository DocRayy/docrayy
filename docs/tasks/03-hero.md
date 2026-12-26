# 03: Hero interaktif

Acuan: `docs/references/lando/03-hero.png` (desktop) dan screenshot mobile (`03-hero-mobile.png` jika ada).

Komponen sudah disediakan: `src/components/HeroInteractive.astro` dengan placeholder tertanam. **Pakai komponen ini, jangan tulis ulang.**

## Langkah
- Di `index.astro`, ganti seluruh section hero lama dengan `<HeroInteractive />`.
- Hapus `HalftoneReveal`, foto hero lama, `.hero-gate`, animasi signature "Rayyan", dan CSS `.ks-*` (cek dulu tidak dipakai di tempat lain).
- Pasang `<NavLogoTheme />` (`src/components/NavLogoTheme.astro`) sekali di layout utama. Ia menyembunyikan "DOCRAYY" di hero dan mengubah warnanya mengikuti latar section. Pastikan elemen DOCRAYY punya `data-nav-logo`. Section berlatar gambar diberi `data-nav="dark"` atau `"light"`.
- Pasang persis `<HeroInteractive />` **tanpa props**. Placeholder sudah tertanam di komponen. Jangan memakai gambar hero lama (ilustrasi) 
- Hilangkan scroll horizontal. Cari penyebabnya, jalankan di console pada 390px dan 1366px:
  `[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1)`
  Perbaiki elemen penyebabnya (biasanya `100vw`, margin negatif, atau translate). Jangan hanya menyembunyikan dengan `overflow-x: hidden` pada `body`.
- Tombol menu tidak boleh menimpa teks, di 390px sampai 1440px.
- Pasang font Space Grotesk dan Instrument Serif (self-host).

## Terima
- `document.documentElement.scrollWidth === clientWidth` di 390px, 768px, 1366px.
- "DOCRAYY" tidak pernah menimpa nama.
- Saat kursor diam sekitar 2 detik, sapuan otomatis berjalan (mati jika reduced motion).
- Kursor di mana pun dalam hero menimbulkan jejak dan mendorong garis kontur; di atas potret membuka lapisan kedua.
- Mobile: nama di tengah atas, potret besar, tombol "Tap to lock" berfungsi.
- Nama lengkap tampil utuh, tidak terpotong.

Kirim screenshot 1440px dan 390px, lalu tunggu approve.
