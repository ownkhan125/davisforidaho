const { chromium } = require('playwright');

const TARGET = 'http://localhost:3010';

const SEED_PAGES = [
  '/',
  '/about',
  '/events',
  '/events/boise-town-hall',
  '/events/mountain-home-coffee',
  '/events/mccall-fireside',
  '/events/kuna-doorknock',
  '/events/eagle-meet-marcus',
  '/events/cascade-rural-voices',
  '/news',
  '/news/what-a-district-judge-does',
  '/news/nonpartisan-matters',
  '/news/rural-courts-need-attention',
  '/news/first-month-on-trail',
  '/volunteer',
  '/donate',
  '/contact',
  '/ask',
  '/faq',
  '/privacy',
  '/terms',
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1) Pass: pull every internal link from every page
  const allLinks = new Set();
  const hashLinks = [];
  const linkMap = {};

  for (const p of SEED_PAGES) {
    await page.goto(TARGET + p, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(700);
    const links = await page.evaluate(() => {
      const set = new Set();
      document.querySelectorAll('a[href]').forEach((a) => {
        const href = a.getAttribute('href');
        if (!href) return;
        set.add(href);
      });
      return [...set];
    });
    linkMap[p] = links;
    links.forEach((l) => {
      if (l.startsWith('#') || l === '#') {
        hashLinks.push(`${p} → ${l}`);
      } else if (l.startsWith('/')) {
        allLinks.add(l);
      }
    });
  }

  console.log(`\nCollected ${allLinks.size} unique internal routes across ${SEED_PAGES.length} pages.`);

  // 2) Pass: hit each unique link and record status
  const results = { ok: 0, fail: [] };
  for (const url of allLinks) {
    try {
      const resp = await page.goto(TARGET + url, { timeout: 30000, waitUntil: 'domcontentloaded' });
      if (!resp || resp.status() >= 400) {
        results.fail.push(`${url} → ${resp ? resp.status() : 'no response'}`);
      } else {
        results.ok++;
      }
    } catch (e) {
      results.fail.push(`${url} → ${e.message.substring(0, 60)}`);
    }
  }

  console.log(`\n=== LINK CRAWL ===`);
  console.log(`✅ ${results.ok} OK`);
  if (results.fail.length) {
    console.log(`❌ ${results.fail.length} FAIL:`);
    results.fail.forEach((f) => console.log('  - ' + f));
  }

  console.log(`\n=== HASH ANCHORS REMAINING ===`);
  if (hashLinks.length === 0) {
    console.log('✅ None');
  } else {
    hashLinks.forEach((h) => console.log('  - ' + h));
  }

  // 3) Show all unique routes (sanity)
  console.log(`\n=== UNIQUE ROUTES (${allLinks.size}) ===`);
  [...allLinks].sort().forEach((u) => console.log('  ' + u));

  await browser.close();
})();
