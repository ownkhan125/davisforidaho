const { chromium } = require('playwright');

const BASE = 'http://localhost:3006';
const OUT = 'C:/Users/General/AppData/Local/Temp/davis-qa';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(`${BASE}/social-media-posts`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1500);

  // Force eager + reload-from-src so painted content commits
  await page.evaluate(() => {
    document.querySelectorAll('iframe').forEach((f) => {
      f.loading = 'eager';
      const src = f.src;
      f.src = '';
      f.src = src;
    });
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2200);

  // Now scroll & screenshot at each card region
  const positions = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('article')).map((c) => Math.round(c.getBoundingClientRect().top + window.scrollY));
  });

  for (const [name, idx] of [['top', 0], ['mid1', 4], ['mid2', 9], ['mid3', 14], ['bot', 19]]) {
    if (idx >= positions.length) continue;
    await page.evaluate((y) => window.scrollTo({ top: Math.max(0, y - 60), behavior: 'instant' }), positions[idx]);
    await page.waitForTimeout(1100);
    await page.screenshot({ path: `${OUT}/r-mobile-eager-${name}.png`, fullPage: false });
    console.log(`Saved ${name} @ y=${positions[idx]}`);
  }

  await browser.close();
})();
