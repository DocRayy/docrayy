import playwright from 'playwright';
import fs from 'fs';
import path from 'path';

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage();
  const BASE = 'http://localhost:4351';
  const routes = ['/', '/projects', '/blogs', '/projects/ondary'];
  const widths = [390, 768, 1440];
  const results = [];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    for (const route of routes) {
      const errors = [];
      const onConsole = m => { if (m.type() === 'error' && !m.text().includes('google-analytics')) errors.push(m.text()); };
      const onReqFail = r => { if (!r.url().includes('google-analytics')) errors.push('req:' + r.url()); };
      page.on('console', onConsole);
      page.on('requestfailed', onReqFail);

      try {
        await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(100);
        const intro = await page.evaluate(() => document.documentElement.classList.contains('intro'));
        const preloader = await page.evaluate(() => !!document.querySelector('#preloader'));
        if (intro || preloader) {
          try {
            await page.waitForFunction(() => !document.documentElement.classList.contains('intro') && !document.querySelector('#preloader'), null, { timeout: 10000 });
            await page.waitForTimeout(200);
          } catch (e) {
            errors.push('intro/preloader timeout');
          }
        }

        const data = await page.evaluate(() => {
          const de = document.documentElement;
          const vw = de.clientWidth;
          const overflow = de.scrollWidth > vw;
          const title = document.title;
          const h1 = document.querySelectorAll('h1').length;
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
          const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content') || '';
          const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
          const internalLinks = [...document.querySelectorAll('a[href^="/"]')].length;
          const pinSpacers = document.querySelectorAll('.pin-spacer').length;
          const brokenImgs = [...document.images].filter(i => i.complete && i.naturalWidth === 0).length;
          return { overflow, title, h1, canonical, ogTitle, metaDesc, internalLinks, pinSpacers, brokenImgs, sw: de.scrollWidth, cw: vw };
        });
        results.push({ width, route, ...data, errors: errors.slice(0, 3) });
      } catch (e) {
        results.push({ width, route, error: e.message });
      }
      page.off('console', onConsole);
      page.off('requestfailed', onReqFail);
    }
  }
  await browser.close();
  fs.writeFileSync('D:/AstroProject/docrayy/docs/qa/routes-dev.json', JSON.stringify({ base: BASE, results }, null, 2));
  console.log('WROTE docs/qa/routes-dev.json');
})();