const { chromium } = require('playwright');
const { stat, readFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const assert = require('node:assert/strict');
const root = resolve(__dirname, '../..');
const origin = 'https://quatrostudios.com';
const locales = [
  ['tr','/','Bu sayfa bulunamadı','Kapat'],
  ['en','/en/','Page not found','Close'],
  ['de','/de/','Seite nicht gefunden','Schließen']
];
async function openContext(browser, options) {
  const context = await browser.newContext({ viewport:{width:320,height:840}, ...options });
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || route.request().method() !== 'GET') return route.abort();
    const pathname = decodeURIComponent(url.pathname);
    let file = resolve(root, '.' + pathname);
    assert.ok(file === root || file.startsWith(root + '/'));
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file,'index.html');
      await stat(file);
    } catch {
      return route.fulfill({status:404, contentType:'text/html; charset=utf-8', body: await readFile(resolve(root,'404.html'))});
    }
    return route.fulfill({path:file});
  });
  return context;
}
async function journal(page, prefix, label, reducedMotion) {
  const url = origin + prefix + 'gunluk.html';
  const dialog = page.getByRole('dialog');
  const trigger = page.locator('main [data-yazi]').first();
  await page.goto(url);
  const id = await trigger.getAttribute('data-yazi');
  await trigger.click();
  await dialog.waitFor();
  await dialog.locator('h2').waitFor();
  assert.equal(await dialog.locator('h2').evaluate(el => document.activeElement === el),true);
  assert.equal(await page.locator('header').evaluate(el => el.inert),true);
  assert.equal(await page.locator('main').getAttribute('aria-hidden'),'true');
  assert.equal(page.url(), url+'#'+encodeURIComponent(id));
  if (reducedMotion) assert.equal(await dialog.evaluate(el => getComputedStyle(el).transitionDuration),'0s');
  for (const key of ['Tab','Tab','Shift+Tab','Shift+Tab']) {
    await page.keyboard.press(key);
    assert.equal(await dialog.getByRole('button',{name:label}).evaluate(el => document.activeElement === el),true);
  }
  await page.locator('header .logo').evaluate(el => el.focus());
  assert.equal(await dialog.evaluate(el => el.contains(document.activeElement)),true);
  await page.keyboard.press('Escape');
  await page.waitForURL(url);
  await dialog.waitFor({state:'hidden'});
  assert.equal(await trigger.evaluate(el => document.activeElement === el),true);
  assert.equal(await page.locator('header').evaluate(el => el.inert),false);
  await page.goForward();
  await dialog.waitFor();
  await page.goBack();
  await dialog.waitFor({state:'hidden'});
  assert.equal(await trigger.evaluate(el => document.activeElement === el),true);
  await page.goto('about:blank');
  await page.goto(url+'#'+encodeURIComponent(id),{waitUntil:'load'});
  await dialog.waitFor();
  await dialog.getByRole('button',{name:label}).click();
  await page.waitForURL(url);
  await dialog.waitFor({state:'hidden'});
  assert.equal(await trigger.evaluate(el => document.activeElement === el),true);
}
async function execute() {
  const launch = process.env.QS_CHROMIUM_PATH ? {executablePath:process.env.QS_CHROMIUM_PATH} : {};
  const browser = await chromium.launch(launch);
  try {
    const noJs = await openContext(browser, {javaScriptEnabled:false});
    const fallback = await noJs.newPage();
    const response = await fallback.goto(origin+'/de/no-such-page-qs');
    assert.equal(response.status(),404);
    for (const [, , title] of locales) assert.equal(await fallback.getByRole('heading',{name:title}).isVisible(),true);
    await fallback.getByRole('link',{name:'English'}).click();
    assert.equal(fallback.url(),origin+'/de/no-such-page-qs#en');
    await noJs.close();
    for (const reducedMotion of ['reduce','no-preference']) {
      const context = await openContext(browser,{reducedMotion});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const [lang,prefix,title,label] of locales) {
        await journal(page,prefix,label,reducedMotion==='reduce');
        const path = origin+prefix+'no-such-page-qs';
        assert.equal((await page.goto(path)).status(),404);
        assert.equal(page.url(),path);
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        assert.equal(await page.getByRole('heading',{name:title}).isVisible(),true);
        assert.equal(await page.locator('section[lang]:visible').count(),1);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
        const next = lang==='en'?'de':'en';
        const nextLocale = locales.find(x=>x[0]===next);
        await page.locator(`a[data-locale="${next}"]`).click();
        assert.equal(page.url(),path+'#'+next);
        // The page switches language on 'hashchange', which the browser fires as a separate task
        // after the fragment navigation, so wait for it instead of reading the state at once.
        await page.waitForFunction(([l,id])=>document.documentElement.lang===l&&document.activeElement?.id===id,[next,next],{timeout:5000});
        assert.equal(await page.getByRole('heading',{name:nextLocale[2]}).evaluate(el=>document.activeElement===el),true);
        await page.goBack();
        await page.waitForFunction(l=>document.documentElement.lang===l,lang,{timeout:5000});
      }
      assert.deepEqual(errors,[]);
      await context.close();
    }
    console.log('Journal focus, Escape, history and deep links; 404 status, local languages and no-JavaScript fallback passed.');
  } finally { await browser.close(); }
}
execute().catch(error=>{console.error(error);process.exitCode=1});
