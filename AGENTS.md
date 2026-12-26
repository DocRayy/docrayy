# AGENTS.md: Rebuild portfolio docrayy.my.id

## ATURAN TERKERAS: yang sudah di-approve JANGAN DIGANGGU
Aturan ini menang atas semua task dan aturan lain di file ini.

- Section yang sudah di-approve **tidak boleh** diedit, ditulis ulang, "dirapikan", dipindah, atau dikembalikan ke versi lama.
- Tiap section punya file komponen sendiri. `index.astro` hanya data, import, dan urutan. **Dilarang menulis ulang** `index.astro` atau layout secara utuh.
- Dilarang `git checkout`, `git restore`, `git reset`, atau menimpa file dengan versi lama tanpa izin tertulis Rayyan.
- Jangan ubah style global, token, atau font demi section yang sedang dikerjakan.
- Sebelum mulai dan sebelum lapor: `node scripts/cek-kunci.mjs`. Kalau gagal, berhenti dan laporkan. Jangan mengunci ulang untuk meloloskan.
- Setelah Rayyan menulis "approve": kunci file komponennya (`node scripts/cek-kunci.mjs kunci <file>`), lalu `git add -A && git commit -m "approve: NN nama"`.
- Semua kerja hanya di branch development. Cek git branch --show-current sebelum mengubah file.
- Dilarang commit, merge, atau push ke main. Merge ke main hanya dilakukan Rayyan.
- Setelah Rayyan menulis "approve": jalankan cek-kunci, kunci file section itu, commit dengan pesan "approve: NN nama", lalu git push -u origin development.
- Jangan commit hasil yang belum di-approve. Dilarang force push.
- Sebelum commit, pastikan tidak ada file rahasia (.env) atau file cadangan seperti docs/index-rusak.astro yang ikut.

## Tujuan
**Desain ulang total** portfolio Rayyan Kheisar Syaifullah (Astro) dengan layout dan tampilan mengikuti https://landonorris.com.

Yang dipertahankan **hanya**:
1. Urutan section.
2. Isi: teks, data, link, route, file CV, meta SEO.

Tidak ada tampilan lama yang dipertahankan, termasuk gaya dan animasi nama di hero (teks namanya tetap). `HalftoneReveal` dihapus.

Semua yang visual **dibuat baru**: layout, grid, ukuran, posisi, warna, font, komponen, kartu, nav, footer, efek foto, animasi. Mengganti warna dan font di layout lama = **gagal**. Tulis markup dan CSS section dari nol, jangan menambal class lama.

## Cara kerja
1. Baca file ini, lalu `docs/tasks/README.md`.
2. Kerjakan **satu** task per sesi, sesuai urutan. Setelah selesai, laporkan hasilnya lalu **berhenti** untuk direview.
3. Sebelum menulis kode, baca skill yang relevan (lihat tabel Skills).

## Batasan keras
- Acuan visual tiap section adalah gambar di `docs/references/lando/` (peta di `BACA.md`). Gambar menang atas deskripsi teks dan token warna/font di file ini. Kalau gambar untuk section itu belum ada dan situs referensi tidak bisa kamu render, berhenti dan minta gambarnya. Jangan menebak tampilannya.
- Jangan mengarang data (tahun, angka, testimoni, klien). Kalau tidak ada di repo, tanyakan.
- Jangan memakai aset milik Lando Norris (foto, helm, logo, tanda tangan, font berlisensi, teks). Tiru layout dan gerakannya, isi dengan aset Rayyan.
- Tidak boleh ada elemen ganda (link sosial, copyright, tombol kontak cukup sekali per area).
- `docs/references/*.html` **hanya contoh teknik** Lenis/GSAP. Isi, warna, font, layout, dan class-nya tidak boleh disalin.
  - Acuan utama: `index_gsap.html` (inisialisasi Lenis, ticker GSAP, ScrollTrigger, `gsap.matchMedia`).
  - `index.html` versi tanpa library (CSS scroll-driven + smoothing wheel buatan sendiri). Jangan pakai pendekatan itu di proyek ini.

## Skills (`.agents/skills/<nama>/SKILL.md`)
Baca isi SKILL.md-nya, jangan menebak dari nama. Kalau isinya berbeda dengan kolom "Kapan", ikuti SKILL.md.

| Skill | Kapan |
|---|---|
| antislop | semua task |
| antislop-code | menulis atau mengubah kode |
| antislop-ui | desain komponen dan section |
| antislop-layoutmobile | layout responsif |
| antislop-pixel | cek detail visual |
| antislop-copywriting, antislop-human | hanya jika ada teks baru |
| ponytail | baca di awal setiap task |
| playwright-cli | screenshot referensi dan verifikasi hasil |

## Motion: Lenis + GSAP
- Paket npm `lenis`, `gsap` (bukan CDN). Import `lenis/dist/lenis.css`.
- **Satu** instance Lenis untuk seluruh site, dipasang di layout utama, aktif di **semua page**.
- Repo **sudah** memakai Lenis (`window.__lenis`, event `smooth-scroll:ready` dan `layout:refresh`). Pakai ulang atau rapikan, jangan membuat instance kedua. Contoh di bawah hanya pola sinkronisasi.
- `index.astro` memanggil `ScrollTrigger.getAll().forEach(kill)`, yang ikut mematikan trigger dari modul lain. Ganti dengan `gsap.context()` / `matchMedia` per section.
- Pola sinkronisasi:
  ```ts
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  ```
  Jangan menambah `autoRaf` atau loop `requestAnimationFrame` kedua.
- Semua animasi di dalam `gsap.matchMedia()` dengan `(prefers-reduced-motion: no-preference)`. Tanpa motion, semua konten tetap terlihat dan terbaca.
- Jika proyek memakai Astro `<ClientRouter />`: init di `astro:page-load`, bersihkan (revert matchMedia, hapus tick, `lenis.destroy()`) di `astro:before-swap`.
- Saat menu overlay terbuka: `lenis.stop()`. Area scroll di dalamnya diberi `data-lenis-prevent`.
- Parallax: animasikan hanya `transform`, `opacity`, `clip-path`. Di layar < 768px kurangi jarak gerak dan hindari pin yang panjang.
- Panggil `ScrollTrigger.refresh()` setelah font dan gambar selesai dimuat.

## Desain
**Wajib baca `docs/references/motion-spec.md`** sebelum task 02 sampai 10: pattern latar per section dan gerak scroll yang harus ada.

Token awal (usulan, **cocokkan dengan screenshot referensi** di task 00):
- Latar off-white `#F4F4ED`, teks gelap `#282C20`, aksen lime `#D2FF00`. Proporsi 60-30-10.
- Lime hanya untuk CTA, hover, dan elemen interaktif. Jangan jadi warna teks di latar terang (tidak terbaca).
- Heading: Space Grotesk bold uppercase. Penekanan kata: Instrument Serif italic. Body: Inter. Font di-self-host.
- Ciri: tipografi raksasa, garis kontur topografi halus, kolase foto asimetris, UI mengambang, label kecil uppercase.
- Semua warna, font, spacing lewat CSS variable. Boleh memakai Tailwind yang ada, tapi jangan memakai ulang tampilan komponen lama.

## SEO, performance, GEO, AEO: tidak boleh turun
Berlaku di semua task. Kalau desain bentrok dengan aturan ini, aturan ini menang. Laporkan bentroknya.

**Konten dan markup (SEO, GEO, AEO)**
- Semua teks, angka, dan link ada di HTML statis hasil build, tidak disuntik JavaScript. Counter menulis angka akhir di HTML.
- Konten tidak boleh disembunyikan permanen oleh CSS sambil menunggu JS. State awal animasi dipasang lewat JS.
- Satu `<h1>` per halaman, urutan heading tetap, pakai elemen semantik (`main`, `section`, `article`, `nav`, `ul`).
- Teks yang dipecah per kata tetap punya spasi asli dan terbaca sebagai kalimat utuh. Teks dekoratif yang diulang diberi `aria-hidden="true"` dan lebih baik dibuat lewat CSS.
- Link tetap `<a href>` asli, `alt` gambar dipertahankan.
- Jangan ubah atau hapus: title, meta, canonical, Open Graph, Twitter card, JSON-LD, sitemap, robots.txt, llms.txt, URL.
- Jangan memblokir crawler atau bot AI yang sekarang diizinkan.

**Performance**
- Target Core Web Vitals: LCP <= 2,5 s, INP <= 200 ms, CLS <= 0,1, dan tidak lebih buruk dari baseline.
- Gambar lewat `astro:assets` dengan `width`/`height` dan `srcset`. Gambar hero eager + `fetchpriority="high"`, sisanya lazy.
- Jangan menambah preloader yang menahan konten. Loader yang sudah ada tidak boleh menunda LCP.
- Font self-host, woff2, subset, `font-display: swap`, hanya weight yang dipakai.
- ScrollTrigger dan plugin GSAP hanya yang dipakai. Tanpa video autoplay berat atau WebGL. Canvas 2D di hero diperbolehkan.

**Gerbang tiap task**
Bandingkan dengan `docs/baseline.md`. Skor Lighthouse SEO, Performance, Accessibility, Best Practices (mobile, median 3 kali, pada build + preview) tidak boleh turun. Kalau turun, perbaiki sebelum task dicentang. Jika tidak bisa, laporkan angka dan penyebabnya.

## Selesai berarti
- Screenshot hasil diletakkan berdampingan dengan gambar referensi, dan layoutnya jelas mengikuti referensi, bukan layout lama.
- Screenshot diambil **per tinggi layar sambil scroll** pada `astro build` + `astro preview`, bukan full page dari dev server (animasi scroll belum jalan dan dev toolbar ikut terfoto).
- Tidak ada area kosong, teks tertimpa, foto terpotong, atau angka 0. Nama di hero tampil utuh.
- `astro build` lolos tanpa error.
- Dicek dengan playwright-cli di 390px, 768px, 1440px: tidak ada scroll horizontal, tidak ada error console.
- Reduced motion dicek.
- Status task di `docs/tasks/README.md` diperbarui.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

Lenis: https://github.com/darkroomengineering/lenis
