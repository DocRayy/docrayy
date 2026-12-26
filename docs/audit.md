# Audit Repo docrayy

## 1. Pemetaan Repository
- **Pages**:
  - `src/pages/index.astro` (Home)
  - `src/pages/projects.astro` (Projects list)
  - `src/pages/projects/[id].astro` (Project detail)
  - `src/pages/blogs.astro` (Blogs)
  - `src/pages/journals.astro` (Journals)
  - `src/pages/tools.astro` (Tools)
- **Layouts**:
  - `src/layouts/Layout.astro` (Main wrapper, HTML structure, head, SEO, font imports, preloader)
- **Components**:
  - `header.astro`, `headerMobile.astro`, `footer.astro`
  - `preloader.astro`, `SmoothScroll.astro`, `socialFab.astro`
  - `ProjectCard.astro`, `FreelanceWidget.astro`, `AccordionItem.astro`
  - `HalftoneReveal.jsx` & `.css` (to be removed / replaced as per AGENTS.md)
- **Data Sources**:
  - `src/data/project.json` (Projects data)
- **Styling**:
  - Tailwind CSS v4 (`@tailwindcss/vite`), Custom CSS in `src/styles/global.css`
- **Animation Libraries**:
  - GSAP v3, Lenis v1
- **ClientRouter**:
  - Not currently used in `Layout.astro` (static pages), but mentioned in AGENTS.md guidelines.

## 2. Daftar Section (Urutan Asli) di Home
1. Preloader (`id="preloader"`, event `smooth-scroll:ready`)
2. Navigation / Header
3. Hero (Nama: "Rayyan Kheisar Syaifullah" dengan font Northwell & Montserrat)
4. About Me (Bio, statistik)
5. Projects Preview (`src/data/project.json`)
6. Journey / Experience & Education (`satnusa`, `rri`, `ifative`, `folxcode`, dll)
7. Services / Work Process
8. Contact / Let's Talk (`socialFab`, contact form)
9. Footer

## 3. Aset yang Tersedia & Kurang
- **Tersedia**: Foto tim (`public/images/team/`), foto pengalaman (`public/images/experience/`), foto proyek (`public/images/projects/`), font Northwell & Montserrat, font Inter / Space Grotesk / Instrument Serif (perlu dipastikan self-hosted atau fontsource).
- **Kurang**: Aset 3D / helm / branding lando (diganti aset Rayyan/portofolio asli), foto personal high-res bergaya grid Lando Norris.

## 4. Koreksi Token di AGENTS.md
- Token warna: Off-white `#F4F4ED`, Dark text `#282C20`, Lime `#D2FF00`.
- Heading font: Space Grotesk bold uppercase. Accent: Instrument Serif italic. Body: Inter.
- Nama hero tetap persis: "Rayyan Kheisar Syaifullah" (Northwell + Montserrat).

## 5. Pertanyaan untuk Rayyan
1. Apakah ada foto personal tambahan dengan resolusi tinggi yang ingin ditampilkan di grid bergaya Lando Norris?
2. Apakah route `/blogs`, `/journals`, `/tools` tetap dipertahankan dengan layout baru yang senada?
