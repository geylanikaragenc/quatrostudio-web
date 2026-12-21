const { chromium } = require('playwright');
const { readdir, stat } = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(process.argv[2] ?? path.join(__dirname, '../..'));
const origin = 'https://quatrostudios.com';
const locales = [['tr', '/'], ['en', '/en/'], ['de', '/de/']];
const failures = new Set();
const pagePaths = [];
const catalog = new Map();
const pathCache = new Map();

function canonical(target) {
  return target.replace(/\/index\.html$/, '/');
}
function own(url) {
  return /^https?:$/.test(url.protocol)
    && ['quatrostudios.com', 'www.quatrostudios.com'].includes(url.hostname);
}
async function lookup(urlPath) {
  if (!pathCache.has(urlPath)) {
    pathCache.set(urlPath, (async () => {
      let local = path.resolve(root, '.' + decodeURIComponent(urlPath));
      if (path.relative(root, local).split(path.sep)[0] === '..') return null;
      try {
        if ((await stat(local)).isDirectory()) local = path.join(local, 'index.html');
        return (await stat(local)).isFile() ? local : null;
      } catch {
        return null;
      }
    })());
  }
  return pathCache.get(urlPath);
}
async function discover(dir = root) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await discover(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      pagePaths.push(canonical('/' + path.relative(root, full).split(path.sep).join('/')));
    }
  }
}
async function context(browser, options = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 320, height: 840 },
    serviceWorkers: 'block', reducedMotion: 'reduce', ...options,
  });
  await ctx.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (!own(url)) return route.abort(); // no external sites, telemetry or production writes
    if (!['GET', 'HEAD'].includes(route.request().method())) return route.abort();
    const local = await lookup(url.pathname);
    if (!local) return route.fulfill({ status: 404, body: 'Missing local file' });
    return route.fulfill({ path: local });
  });
  return ctx;
}
async function checkLayout(page, pathname) {
  await page.locator('html').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const info = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    const ids = [...document.querySelectorAll('[id], a[name]')].map(el => el.id || el.name);
    const duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i && id);
    return {
      width: clientWidth, over: scrollWidth - clientWidth,
      lang: document.documentElement.lang, duplicateIds, ids,
      journal: [...document.querySelectorAll('#yazilar [data-yazi]')].map(e => e.dataset.yazi),
      destinations: [...document.querySelectorAll('a[href], area[href], link[href], script[src], img[src], source[src], video[src], video[poster], iframe[src], audio[src], meta[property="og:image"]')].map(
        el => ({ url: el.href || el.src || el.poster || el.content,
          fragment: el.matches('a, area'), alternates: el.rel === 'alternate' ? el.hreflang : '' })
      ),
    };
  });
  if (info.over > 0) failures.add(`${pathname} overflows at ${info.width}px by ${info.over}px`);
  if (info.duplicateIds.length) failures.add(`${pathname}: duplicate IDs ${new Set(info.duplicateIds).size}: ${info.duplicateIds.join(', ')}`);
  return info;
}
async function visible(locator, label) {
  assert.equal(await locator.first().isVisible(), true, label);
}
async function perform(label, fn) {
  try { await fn(); console.log(`PASS ${label}`); }
  catch (err) { failures.add(`${label}: ${err.message}`); }
}
async function run() {
  await discover();
  assert.ok(pagePaths.length >= 39, 'all existing HTML routes must remain in the checkout');
  const browser = await chromium.launch({
    ...(process.env.QS_CHROMIUM_PATH ? { executablePath: process.env.QS_CHROMIUM_PATH } : {}),
  });
  try {
    const mobile = await context(browser);
    const page = await mobile.newPage();
    let pathname = '/';
    page.on('pageerror', err => failures.add(`${pathname}: unexpected script error: ${err.message}`));
    page.on('response', response => {
      if (own(new URL(response.url())) && response.status() >= 400)
        failures.add(`${pathname}: browser could not load ${new URL(response.url()).pathname}`);
    });

    for (const target of pagePaths.sort()) {
      pathname = target;
      const response = await page.goto(origin + target, { waitUntil: 'load' });
      if (!response?.ok()) { failures.add(`${target}: HTML load failed`); continue; }
      const info = await checkLayout(page, target);
      if (target.startsWith('/demo/berber/')) {
        const expect = target.match(/^\/demo\/berber\/(en|de)\//)?.[1] ?? 'tr';
        if (info.lang !== expect) failures.add(`${target}: lang is ${info.lang}, expected ${expect}`);
      } else if (!target.startsWith('/demo/')) {
        const expected = locales.find(([, p]) => p !== '/' && target.startsWith(p))?.[0] ?? 'tr';
        if (info.lang !== expected) failures.add(`${target}: lang is ${info.lang}, expected ${expected}`);
      }
      catalog.set(target, info);
    }
    for (const [source, info] of catalog) {
      for (const { url, fragment, alternates } of info.destinations) {
        if (!url) continue;
        const to = new URL(url, origin + source);
        if (!own(to)) continue;
        const local = await lookup(to.pathname);
        if (!local) {
          failures.add(`${source}: missing internal target ${to.pathname}`);
          continue;
        }
        const doc = catalog.get(canonical(to.pathname.endsWith('/') || path.extname(to.pathname) ? to.pathname : to.pathname + '/'));
        if (alternates && alternates !== 'x-default' && doc && doc.lang !== alternates) {
          failures.add(`${source}: alternate lang ${alternates} points to ${to.pathname} (${doc.lang})`);
        }
        if (!fragment || !to.hash || !doc) continue;
        const target = decodeURIComponent(to.hash.slice(1));
        if (!doc.ids.includes(target) && !doc.journal.includes(target))
          failures.add(`${source}: missing internal fragment ${to.pathname}#${target}`);
      }
    }
    console.log(`Checked ${catalog.size} HTML routes, rendered links/first-party resources and 320px layout`);
    await mobile.close();

    for (const [lang, prefix] of locales) {
      for (const width of [320, 1366]) {
        await perform(`${lang} ${width}px wheel keyboard, focus and Escape`, async () => {
          const ctx = await context(browser, { viewport: { width, height: 840 } });
          try {
            const p = await ctx.newPage();
            await p.goto(origin + prefix);
            const wheel = p.locator('#dumen-sahne');
            const entry = wheel.locator('#dumen-dugumler').getByRole('button', { name: 'QuaTro Berber', exact: true });
            await entry.focus({ timeout: 3500 });
            await p.keyboard.press('Enter');
            const card = wheel.locator('.ilke-pencere');
            const title = card.getByRole('heading', { name: 'QuaTro Berber', exact: true });
            await title.waitFor({ timeout: 3500 });
            assert.equal(await card.locator('a').count(), 3);
            const berberPath = '/demo/berber/' + (lang === 'tr' ? '' : lang + '/');
            assert.deepEqual(await card.locator('a').evaluateAll(a => a.map(el => el.getAttribute('href'))),
              [berberPath, berberPath + 'musteri.html', berberPath + 'panel.html']);
            await p.waitForFunction(() => document.activeElement?.matches('#dumen-sahne .ilke-pencere h3'), null, { timeout: 3500 });
            const bounds = await card.boundingBox();
            assert.ok(bounds && bounds.x >= -1 && bounds.x + bounds.width <= width + 1,
              `open panel exceeds viewport: ${JSON.stringify(bounds)}`);
            await p.keyboard.press('Escape');
            await p.waitForFunction(() => !document.querySelector('#dumen-sahne').classList.contains('acik'), null, { timeout: 3500 });
            assert.ok(await entry.evaluate(el => el === document.activeElement), 'Escape must restore wheel button focus');
          } finally { await ctx.close(); }
        });
      }
      await perform(`${lang} no-script navigation, legal links, landmark, roadmap and Berber launcher`, async () => {
        const ctx = await context(browser, { javaScriptEnabled: false });
        try {
          const p = await ctx.newPage();
          await p.goto(origin + prefix);
          assert.equal(await p.locator('html').getAttribute('lang'), lang);
          await visible(p.locator('.ust .nav a').filter({ hasText: /\S/ }), 'menu must be visible without scripts');
          for (const [code, home] of locales)
            await visible(p.locator(`.ust .dil a[hreflang="${code}"][href="${home}"]`), `${code} switcher needs canonical home route`);
          for (const term of ['gizlilik.html', 'kosullar.html'])
            await visible(p.locator(`.alt a[href="${prefix}${term}"]`), `${term} legal link must remain visible`);
          assert.equal(await p.locator('main#qs-content').count(), 1, 'exactly one main landmark');
          assert.equal(await p.locator('.qs-skip[href="#qs-content"]').count(), 1, 'skip link must target main content');
          await visible(p.locator('#zaman li'), 'roadmap items must render without scripts');
          const berberPath = '/demo/berber/' + (lang === 'tr' ? '' : lang + '/');
          await visible(p.locator(`#oyunlar noscript a[href="${berberPath}"]`), 'Berber no-script launcher must be usable');
        } finally { await ctx.close(); }
      });
    }
  } finally {
    await browser.close();
  }
  if (failures.size) {
    for (const failure of failures) console.error(failure);
    process.exitCode = 1;
  } else {
    console.log('All site checks passed.');
  }
}
run().catch(err => { console.error(err); process.exitCode = 1; });
