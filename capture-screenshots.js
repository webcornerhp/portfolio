// Saves a screenshot of each featured site into images/.
// Run once in this folder:  npm i playwright && npx playwright install chromium && node capture-screenshots.js
const { chromium } = require('playwright');
const path = require('path');
const sites = require('./sites.json');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 960 } });
  for (const s of sites) {
    try {
      await page.goto(s.url, { waitUntil: 'load', timeout: 45000 });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: path.join(__dirname, 'images', s.slug + '.jpg'), type: 'jpeg', quality: 82 });
      console.log('saved', s.slug);
    } catch (e) { console.log('skipped', s.slug, e.message.split('\n')[0]); }
  }
  await browser.close();
})();
