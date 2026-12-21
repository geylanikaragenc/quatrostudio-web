const { chromium } = require('playwright');
const { readdir, stat } = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(process.argv[2] ?? path.join(__dirname, '../..'));
const origin = 'https://quatrostudios.com';
const locales = [['tr', '/'], ['en', '/en/'], ['de', '/de/']];
const widths = [320, 390, 768];
const wheelSlugs = [
  ['berber', 'cyber-simulator', 'codlab', 'next-app'],
  ['crm', 'call-billing', 'consulting-site', 'one-page-site'],
  ['football-predictor', 'game-forum', 'logo-concepts', 'db-audit'],
];
const navRoutes = ['', 'oyunlar.html', 'hakkimizda.html', 'gunluk.html', 'basin.html', 'iletisim.html'];
const navLabels = {
  tr: ['Anasayfa', 'Uygulamalar', 'Hakkımızda', 'Günlük', 'Basın', 'İletişim'],
  en: ['Home', 'Apps', 'About', 'Journal', 'Press', 'Contact'],
  de: ['Start', 'Apps', 'Über uns', 'Tagebuch', 'Presse', 'Kontakt'],
};
const failures = new Set();
const pagePaths = [];
const catalog = new Map();
const pathCache = new Map();

function canonical(target) {
  return target.replace(/\/index\.html$/, '/');
}
function localizedFamily(urlPath) {
  const berber = /^\/demo\/berber\/(?:(tr|en|de)\/)?([^/]+)?$/.exec(urlPath);
  if (berber) {
    const [, lang, file = ''] = berber;
    return {
      lang: lang || 'tr',
      name: '/demo/berber/' + file,
      indexable: !file,
      paths: Object.fromEntries(locales.map(([code, prefix]) =>
        [code, '/demo/berber' + prefix + file])),
    };
  }
  if (urlPath.startsWith('/demo/')) return null;
  const web = /^\/(?:(en|de)\/)?([^/]+)?$/.exec(urlPath);
  if (!web) return null;
  const [, lang, file = ''] = web;
  return {
    lang: lang || 'tr',
    name: '/' + file,
    indexable: file !== '404.html',
    paths: Object.fromEntries(locales.map(([code, prefix]) => [code, prefix + file])),
  };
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
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content ?? '',
      ogDesc: document.querySelector('meta[property="og:description"]')?.content ?? '',
      ogLocale: document.querySelector('meta[property="og:locale"]')?.content ?? '',
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
      sharedMissing: Boolean(document.querySelector('.qs-missing-langs')),
      noindex: /(?:^|[\s,])noindex(?:$|[\s,])/i.test(document.querySelector('meta[name="robots"]')?.content ?? ''),
      languageLinks: [...document.querySelectorAll('.dil a[hreflang], .qb-language a[hreflang]')].map(a =>
        ({lang: a.hreflang, labelLang: a.lang, href: a.href, current: a.matches('[aria-current="true"],[aria-current="page"]')})),
      alternates: [...document.querySelectorAll('head link[rel="alternate"][hreflang]')].map(a => ({lang: a.hreflang, href: a.href})),
      nav: [...document.querySelectorAll('.ust .nav a')].map(a => ({label: a.textContent.trim(), href: a.href})),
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
function checkLocales() {
  const families = new Map();
  function expect(condition, message) { if (!condition) failures.add(message); }
  for (const [source, doc] of catalog) {
    const family = localizedFamily(source);
    if (!family) continue;
    const { lang, paths, indexable } = family;
    const sharedMissing = catalog.get('/404.html')?.sharedMissing;
    if (family.name !== '/404.html' || !sharedMissing) families.set(family.name, family);
    if (source === '/404.html' && sharedMissing) {
      // This file is served for any missing path, not only Turkish paths.
      // journal-404.cjs covers the shared error shell and its language switcher.
      expect(doc.title.trim() && doc.noindex && !doc.alternates.length,
        '/404.html: shared fallback requires a title and noindex, without SEO alternates');
      continue;
    }
    expect(doc.lang === lang, `${source}: html lang ${doc.lang}, expected ${lang}`);
    expect(doc.title.trim() && doc.desc.trim(), `${source}: missing title or description`);
    if (doc.ogLocale) expect(doc.ogLocale.split(/[-_]/)[0] === lang, `${source}: mismatched og:locale ${doc.ogLocale}`);
    if (!family.name.startsWith('/demo/')) {
      const prefix = paths[lang].replace(/[^/]+$/, '');
      for (const [i, route] of navRoutes.entries()) {
        const href = origin + prefix + route;
        const label = doc.nav.find(a => a.href === href)?.label;
        expect(navLabels[lang][i] === label,
          `${source}: navigation ${href} is ‘${label}’, expected ‘${navLabels[lang][i]}’`);
      }
    }
    if (family.name === '/') {
      const foreign = { tr: 'and|und', en: 've|und', de: 've|and' }[lang];
      expect(!new RegExp(`Cyber Simulator\\s+(?:${foreign})\\s+CodLab`, 'i').test(doc.title),
        `${source}: wrong connector language in title ‘${doc.title}’`);
    }
    expect(doc.languageLinks.length === 3, `${source}: needs three visible-language switcher links`);
    for (const [code, target] of Object.entries(paths)) {
      const links = doc.languageLinks.filter(x => x.lang === code);
      expect(links.length === 1 && links[0].href === origin + target
        && links[0].labelLang === code && links[0].current === (code === lang),
      `${source}: invalid ${code} language switcher, expected ${target} and correct active-language state`);
    }
    if (!indexable) {
      expect(doc.noindex, `${source}: non-indexable page missing robots noindex`);
      expect(!doc.alternates.length, `${source}: noindex page cannot belong to an SEO alternate family`);
      continue;
    }
    expect(!doc.noindex, `${source}: indexable page incorrectly set to noindex`);
    expect(doc.ogDesc.trim(), `${source}: missing sharing description`);
    expect(doc.canonical === origin + paths[lang], `${source}: wrong canonical URL ${doc.canonical}`);
    const expected = { ...paths, 'x-default': paths.tr };
    expect(doc.alternates.length === Object.keys(expected).length, `${source}: incomplete alternate-language set`);
    for (const [code, target] of Object.entries(expected)) {
      const links = doc.alternates.filter(x => x.lang === code);
      const peer = catalog.get(target);
      expect(links.length === 1 && links[0].href === origin + target, `${source}: hreflang ${code} must point to ${target}`);
      expect(peer?.alternates.some(a => a.lang === lang && a.href === origin + source),
        `${source}: ${target} missing reciprocal ${lang} hreflang`);
    }
  }
  // Spot duplicate placeholders without attempting semantic language detection.
  for (const { name, paths, indexable } of families.values()) {
    const variants = Object.values(paths).map(route => catalog.get(route));
    const distinct = (key, minimum) =>
      new Set(variants.map(v => v?.[key]?.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase()).filter(Boolean)).size >= minimum;
    expect(variants.every(Boolean), `${name}: missing localized route`);
    expect(distinct('desc', 3), `${name}: duplicate or missing localized meta descriptions`);
    if (indexable) expect(distinct('ogDesc', 3), `${name}: duplicate or missing localized sharing descriptions`);
    if (!['/codlab.html', '/quatro.html'].includes(name)) {
      expect(distinct('title', name === '/oyunlar.html' ? 2 : 3), `${name}: duplicate or missing localized titles`);
    }
  }
  console.log(`Checked navigation, metadata and reciprocal language links for ${families.size} page families`);
}
async function contrast(page, selector, expectedCount) {
  const ratios = await page.locator(selector).evaluateAll(elements => elements.map(el => {
    const css = node => getComputedStyle(node);
    const components = color => {
      const match = /^rgba?\(([^)]+)\)$/.exec(color);
      return match?.[1].split(/,\s*/).map(Number);
    };
    const opaque = color => color && (color.length === 3 || color[3] === 1);
    const lum = color => color.slice(0, 3).map(n => n / 255)
      .map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
      .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
    const fg = components(css(el).color);
    let bg = null;
    for (let node = el; node; node = node.parentElement) {
      const style = css(node);
      const component = components(style.backgroundColor);
      if (style.backgroundImage !== 'none' || !component || (component.length === 4 && component[3] > 0 && component[3] < 1)) return null;
      if (opaque(component)) { bg = component; break; }
    }
    if (!opaque(fg) || !bg) return null;
    const a = lum(fg), b = lum(bg);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }));
  assert.equal(ratios.length, expectedCount, `missing or extra labels matching ${selector}`);
  for (const ratio of ratios) {
    assert.notEqual(ratio, null, `contrast fixture expects simple opaque colors for ${selector}`);
    assert.ok(ratio >= 4.5, `${selector} contrast ${ratio?.toFixed(2)}:1, expected at least 4.5:1`);
  }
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
    for (const width of widths) {
      const ctx = await context(browser, { viewport: { width, height: 840 } });
      try {
        const targets = [...pagePaths].sort();
        // A small worker pool covers each breakpoint from a fresh navigation
        // without making the workflow wait on all routes serially.
        await Promise.all(Array.from({ length: 4 }, async () => {
          const page = await ctx.newPage();
          page.on('pageerror', err => failures.add(`${page.url()}: unexpected script error: ${err.message}`));
          page.on('response', response => {
            if (own(new URL(response.url())) && response.status() >= 400)
              failures.add(`${page.url()}: browser could not load ${new URL(response.url()).pathname}`);
          });
          try {
            for (let target; (target = targets.shift());) {
              const response = await page.goto(origin + target, { waitUntil: 'load' });
              if (!response?.ok()) { failures.add(`${target}: HTML load failed`); continue; }
              const info = await checkLayout(page, target);
              if (width === widths[0]) catalog.set(target, info);
            }
          } finally { await page.close(); }
        }));
      } finally { await ctx.close(); }
      console.log(`Checked ${pagePaths.length} routes for ${width}px layout`);
    }
    checkLocales();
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
        const wheelSlug = /^oyunlar\/([a-z-]+)$/.exec(target)?.[1];
        const wheelRoute = locales.some(([, prefix]) => prefix === canonical(to.pathname)) &&
          wheelSlugs.some(group => group.includes(wheelSlug));
        if (!doc.ids.includes(target) && !doc.journal.includes(target) && !wheelRoute)
          failures.add(`${source}: missing internal fragment ${to.pathname}#${target}`);
      }
    }
    console.log(`Checked ${catalog.size} routes for rendered links and first-party resources`);

    for (const theme of ['light', 'dark']) {
      await perform(`${theme} Cyber status badges and Berber login logo contrast (TR/EN/DE)`, async () => {
        const ctx = await context(browser, { colorScheme: theme, viewport: { width: 390, height: 840 } });
        try {
          const page = await ctx.newPage();
          for (const [lang, prefix] of locales) {
            for (const [relative, selector, count] of [
              [prefix + 'quatro.html', '.rozetler .etiket:is(.canli,.yakin,.plan)', 3],
              ['/demo/berber' + prefix + 'panel.html', '.card > .logo > span > b', 1],
            ]) {
              const response = await page.goto(origin + relative);
              assert.ok(response?.ok(), `${lang} ${relative}: missing contrast test page`);
              try { await contrast(page, selector, count); }
              catch (err) { throw new Error(`${relative}: ${err.message}`); }
            }
          }
        } finally { await ctx.close(); }
      });
    }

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
      await perform(`${lang} wheel deep links, Escape and browser history`, async () => {
        const ctx = await context(browser, { viewport: { width: 390, height: 840 } });
        try {
          const p = await ctx.newPage();
          const home = origin + prefix, base = '#oyunlar';
          const selected = p.locator('#qs-wheel-shortcuts button[aria-expanded="true"]');
          for (const [group, slugs] of wheelSlugs.entries()) {
            for (const [index, slug] of slugs.entries()) {
              // Distinct documents verify clean-load behavior rather than just a hashchange.
              await p.goto(`${home}?ci-wheel=${slug}${base}/${slug}`);
              await selected.waitFor({ timeout: 3500 });
              assert.equal(await selected.getAttribute('data-i'), String(index), slug);
              const active = p.locator('#dumen-kategoriler [data-wheel-group][aria-pressed="true"]');
              assert.equal(await active.getAttribute('data-wheel-group'), String(group), slug);
              assert.equal(await p.evaluate(() => document.activeElement?.tagName), 'BODY',
                'initial navigation to a shared URL must not steal keyboard focus');
            }
          }
          await p.goto(home + base);
          assert.equal(await selected.count(), 0, 'bare #oyunlar is an ordinary section anchor');
          const trigger = p.locator('#qs-wheel-shortcuts button[data-i="0"]');
          await trigger.focus();
          await p.keyboard.press('Enter');
          await selected.waitFor({ timeout: 3500 });
          assert.equal(new URL(p.url()).hash, base + '/berber');
          await p.keyboard.press('Escape');
          assert.equal(await selected.count(), 0);
          assert.equal(new URL(p.url()).hash, base);
          assert.ok(await trigger.evaluate(el => el === document.activeElement));
          await p.goBack();
          await selected.waitFor({ timeout: 3500 });
          assert.equal(new URL(p.url()).hash, base + '/berber');
          await p.goForward();
          await selected.waitFor({ state: 'detached', timeout: 3500 });
          assert.equal(new URL(p.url()).hash, base);
        } finally { await ctx.close(); }
      });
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
