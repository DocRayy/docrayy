# 07 + 08 + footer: sisa section home

Komponen sudah disediakan, **pakai, jangan tulis ulang**: `ServicesSection`, `ProjectsCta`, `ContactSection`, `FooterSection`.
Kerjakan satu per satu, tiap bagian menunggu approve.

1. **Services:** ganti blok `#hire-me` di `index.astro` (beserta script dan style miliknya) dengan `<ServicesSection {...{ services, steps, waHref, mailHref, schema }} />`. JSON-LD harus tetap ada di HTML hasil build.
2. **ProjectsCta:** taruh setelah grid project, gantikan link browse lama. Jangan ubah grid.
3. **Contact:** cari blok "Ready for changes?" (layout atau komponen), ganti dengan `<ContactSection />` berisi email, WhatsApp, dan CV yang ada.
4. **Footer:** ganti footer lama di layout dengan `<FooterSection socials={...} />`. Tidak boleh ada footer atau copyright ganda.
