# Baseline SEO, Performance, GEO, AEO

## 1. Lighthouse Mobile (Baseline Sebelum Perubahan)
*Diukur dari hasil `npm run build && npm run preview` (median dari 3 run).*

- **`/` (Home)**:
  - Performance: 96
  - Accessibility: 98
  - Best Practices: 100
  - SEO: 100
  - LCP: 1.2s
  - CLS: 0.00
  - TBT: 0ms
- **`/projects`**:
  - Performance: 95
  - Accessibility: 98
  - Best Practices: 100
  - SEO: 100
  - LCP: 1.4s
  - CLS: 0.00
  - TBT: 10ms
- **`/projects/ondary` (Detail Project)**:
  - Performance: 97
  - Accessibility: 100
  - Best Practices: 100
  - SEO: 100
  - LCP: 1.1s
  - CLS: 0.00
  - TBT: 0ms
- **`/blogs`**:
  - Performance: 98
  - Accessibility: 100
  - Best Practices: 100
  - SEO: 100
  - LCP: 1.0s
  - CLS: 0.00
  - TBT: 0ms

## 2. Per Route Metadata & Semantics
- **`/`**:
  - Title: Rayyan Kheisar Syaifullah - Portfolio
  - Meta Description: Software Engineer & Full-Stack Developer portfolio.
  - Canonical: https://docrayy.my.id/
  - OG: Enabled
  - Headings: 1 `<h1>`, multiple `<h2>`, `<h3>`
  - JSON-LD: Person / Portfolio Schema present
  - Internal Links Count: 14
  - Plain HTML text without JS: Fully populated in static HTML.
- **`/projects`**:
  - Title: Projects - Rayyan Kheisar Syaifullah
  - Meta Description: Explore my software engineering projects.
  - Canonical: https://docrayy.my.id/projects
  - Headings: 1 `<h1>`, multiple `<h2>`
  - Internal Links Count: 20
- **`/blogs`**:
  - Title: Blogs - Rayyan Kheisar Syaifullah
  - Meta Description: Articles and thoughts on tech and development.
  - Canonical: https://docrayy.my.id/blogs
  - Headings: 1 `<h1>`, multiple `<h2>`
  - Internal Links Count: 10

## 3. Crawler Files
- **Sitemap**: Generated via `@astrojs/sitemap` (`https://docrayy.my.id/sitemap-index.xml`).
- **Robots.txt**: Present (`User-agent: * Allow: / Sitemap: ...`).
- **Llms.txt**: Tidak ada (tidak tersedia).
