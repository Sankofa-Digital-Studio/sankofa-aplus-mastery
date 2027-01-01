const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:4191/');
const lesson = 'core-1/01/';
const lab = lesson + 'signal-trace.html';
const removed = ['L01-Motherboard-Diagram.png', 'Lesson-1-Visual-Execution-Addendum-v1.2.docx'];
(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base.href);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    for (const entry of [lesson + 'index.html', 'core-1/index.html']) {
      await page.goto(new URL(entry, base).href);
      assert.equal(await page.locator(removed.map(file => `[href$="${file}"]`).join(',')).count(), 0);
      assert.ok(await page.getByRole('link', { name: /Signal Trace Lab/ }).count());
    }
    for (const file of removed) assert.equal((await context.request.get(new URL(lesson + file, base).href)).status(), 404);
    await page.goto(new URL(lab, base).href);
    await page.getByRole('button', { name: /Replace the tested USB drive/ }).focus();
    await page.keyboard.press('Enter');
    assert.match(await page.locator('#trace-feedback').innerText(), /Try a narrower check/);
    assert.equal(await page.locator('#trace-handoff').isVisible(), false);
    await page.getByRole('button', { name: /front cable/ }).click();
    assert.match(await page.locator('#trace-handoff').innerText(), /same drive/i);
    await page.getByRole('radio', { name: /SATA drive missing/ }).check();
    assert.equal(await page.locator('#trace-handoff').isVisible(), false);
    await page.getByRole('button', { name: /both the data and power/ }).click();
    assert.match(await page.locator('#trace-handoff').innerText(), /firmware/);
    await page.getByRole('button', { name: /Reset this ticket/ }).click();
    assert.equal(await page.locator('#trace-handoff').isVisible(), false);
    assert.match(await page.locator(':focus').innerText(), /data and power/);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `no overflow at ${width}`);
    }
    const cachesNow = await page.evaluate(async () => {
      const names = (await caches.keys()).filter(name => name.startsWith('sankofa-aplus-v'));
      if (names.length !== 1) throw new Error('Expected one active A+ cache');
      const cache = await caches.open(names[0]);
      return (await cache.keys()).map(request => new URL(request.url).pathname);
    });
    assert.ok(cachesNow.includes('/' + lab) && cachesNow.includes('/' + lesson + 'signal-trace.mjs'));
    assert.ok(!cachesNow.some(url => removed.some(file => url.endsWith(file))));
    await context.setOffline(true);
    await page.reload();
    await page.getByRole('button', { name: /front cable/ }).click();
    assert.match(await page.locator('#trace-feedback').innerText(), /Useful first check/);
    assert.deepEqual(errors, []);
    console.log('Signal Trace Lab: links, keyboard, case states, 4 widths, asset exclusion and offline replay passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
