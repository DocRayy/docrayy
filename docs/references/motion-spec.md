# Gerak dan pattern (dari rekaman layar landonorris.com)

Ini wajib, bukan opsional. Fade-in biasa **tidak** dianggap selesai. Semua gerak di bawah terikat scroll (ScrollTrigger `scrub`) di atas Lenis.

## Pattern latar (`<TopoPattern />`)
| Section | Pattern |
|---|---|
| Hero | sudah ada di HeroInteractive |
| About | ya, `tone="dark"` di bagian gelap |
| Projects | **tidak**, gelap polos |
| Journey | ya, `light` |
| Services | **tidak** |
| Contact | ya, `light` atau sesuai latar |
| Footer | ya, `dark` |

## Gerak per section
| Task | Gerak |
|---|---|
| 04 About | **Transisi dari hero:** section hero di-pin, mengecil menjadi kartu berbingkai, latar gelap muncul. Teks marquee raksasa bergeser horizontal di belakangnya, lalu garis tanda tangan lime tergambar (SVG `stroke-dashoffset`). |
| 04 About | **Manifesto:** teks selebar layar, kata kunci serif lime, muncul per baris. **Kolase:** section di-pin, foto bergeser horizontal dengan kecepatan berbeda, latar berubah dari gelap ke terang. |
| 05 Projects | Grid 4 kolom (mobile 2) berbingkai, tiap kolom bergerak dengan kecepatan vertikal berbeda. |
| 06 Journey | Dua sisi: foto masuk dari kiri dan kanan, judul raksasa bertumpuk, lalu satu foto membesar sampai selebar layar. |
| 07 Services | Judul dengan coretan script lime raksasa yang tergambar di belakang. Kartu menyebar seperti kipas dari tengah. |
| 08 Contact | Tepi atas melengkung dari section gelap ke terang. Foto parallax berbeda kecepatan, judul raksasa campur sans dan serif. |
| 02 Footer | Panel gelap bersudut bulat dengan bingkai lime naik dari bawah, teks terbuka dengan sapuan blok lime. |

Tanda tangan dan coretan dibuat dari nama atau kata milik Rayyan sendiri, jangan menjiplak SVG Lando.

## Bukti untuk approve
- `<html>` punya class `lenis`.
- Kirim screenshot tiap section pada progres scroll 0%, 50%, 100%, atau rekaman layar.
- Reduced motion: semua konten tetap terlihat tanpa gerak.
