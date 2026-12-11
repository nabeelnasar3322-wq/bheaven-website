// Smoke test: opens each page in a real browser and checks the things that must never break.
// Usage: node tests/smoke.js [baseUrl]     (default http://localhost:8080, run a static server first)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = (process.argv[2] || 'http://localhost:8080').replace(/\/$/, '');
const ROOT = path.join(__dirname, '..');
const PAGES = ['/menu/', '/business-lunch/', '/shisha/'];
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('  FAIL  ' + msg); } else console.log('  ok    ' + msg); };

(async () => {
  // 1) static checks on the files
  console.log('files');
  try { JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')); ok(true, 'vercel.json is valid JSON'); } catch (e) { ok(false, 'vercel.json invalid: ' + e.message); }
  for (const f of fs.readdirSync(path.join(ROOT, 'api'))) {
    try { new (require('vm').Script)(fs.readFileSync(path.join(ROOT, 'api', f), 'utf8'), { filename: f }); ok(true, 'api/' + f + ' parses'); } catch (e) { ok(false, 'api/' + f + ' syntax error: ' + e.message); }
  }
  for (const p of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8');
    const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
    const desc = (html.match(/name="description" content="([^"]+)"/) || [])[1] || '';
    ok(title.length > 20 && title.length <= 75, p + ' title length ' + title.length);
    ok(desc.length > 80 && desc.length <= 175, p + ' description length ' + desc.length);
    ok(new RegExp('rel="canonical" href="https://bheavendubai.com' + p + '"').test(html), p + ' canonical is correct');
    ok(html.includes('G-5EP0X5NXPJ'), p + ' has the Google tag');
    if (p !== '/shisha/') {
      ok(html.includes('id="menu-text"'), p + ' has the plain-text menu');
      for (const l of ['es', 'ar']) {
        let f = ''; try { f = fs.readFileSync(path.join(__dirname, '..', p, 'seo-' + l + '.html'), 'utf8'); } catch (_) {}
        ok(f.includes('lang="' + l + '"') && f.includes('<li>') && f.endsWith('<!--SEO-MENU-END-->'), p + ' has the ' + l + ' plain-text menu');
      }
    }
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch (e) { ok(false, p + ' a JSON-LD block is invalid'); }
    }
  }

  // Google Search Console schema requirements validation
  try {
    const { execSync } = require('child_process');
    execSync('node ' + path.join(ROOT, 'scripts', 'validate-schema.js'), { stdio: 'pipe' });
    ok(true, 'structured data meets all Google Search Console Event & Schema standards');
  } catch (e) {
    ok(false, 'schema validator failed: ' + e.message);
  }

  // Menu data: every dish has the fields the site needs, and no dish is listed twice.
  const menuText = fs.readFileSync(path.join(ROOT, 'menu/index.html'), 'utf8');
  const menuData = menuText.match(/^const M = (\{.*\});$/m);
  ok(!!menuData, 'menu JSON is present');
  if (menuData) {
    const cats = JSON.parse(menuData[1]);
    const dishes = Object.values(cats).flat();
    ok(Object.keys(cats).length >= 3 && Object.values(cats).every((a) => a.length > 0), 'every menu category has dishes');
    const bad = dishes.filter((d) => !d.n || !d.d || !/^AED \d+$/.test(d.p || '') || !Array.isArray(d.t));
    ok(bad.length === 0, 'every dish has a name, description, AED price and allergen list' + (bad.length ? ': ' + bad.slice(0, 3).map((d) => d.n || '?').join(', ') : ''));
    const names = dishes.map((d) => d.n);
    ok(new Set(names).size === names.length, 'no dish is listed twice');
    ok(menuText.includes('<b>' + dishes.length + '</b>dishes'), 'hero count matches menu data (' + dishes.length + ')');
  }
  const lunchSource = fs.readFileSync(path.join(ROOT, 'business-lunch/index.html'), 'utf8');
  const lunchDishes = [...lunchSource.matchAll(/n: '([^']+)', d: '([^']+)'/g)];
  ok(lunchDishes.length >= 10, 'business lunch lists dishes (' + lunchDishes.length + ')');
  const escapeHtml = (s) => s.replace(/&/g, '&amp;');
  const noFallback = lunchDishes.map((m) => m[1]).filter((n) => !lunchSource.includes('<strong>' + escapeHtml(n) + '</strong>'));
  ok(noFallback.length === 0, 'every business lunch dish has an SEO text fallback' + (noFallback.length ? ': ' + noFallback.slice(0, 3).join(', ') : ''));
  ok((menuText.match(/setInterval\(update,60000\)/g) || []).length === 3, 'hours, happy-hour, sunset refresh every minute');

  // Images: referenced files exist and stay small; images that are not lazy-loaded must be marked high priority.
  const MAX_IMG = 300 * 1024;
  const imgProblems = [];
  for (const p of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8');
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1] || '';
      if (!src || src.startsWith('data:') || src.includes('${') || /'\s*\+|\+\s*'/.test(src)) continue; // skip src values built by JavaScript string concatenation
      const clean = src.split('?')[0];
      const file = path.join(ROOT, clean.startsWith('/') ? clean : path.join(p, clean));
      if (!fs.existsSync(file)) { imgProblems.push(p + ' missing ' + src); continue; }
      if (fs.statSync(file).size > MAX_IMG) imgProblems.push(p + ' over 300KB ' + src);
      if (!/loading="lazy"|fetchpriority="high"/.test(tag)) imgProblems.push(p + ' not lazy and not high priority ' + src);
    }
  }
  ok(imgProblems.length === 0, 'images exist, are under 300KB and load lazily' + (imgProblems.length ? ': ' + imgProblems.slice(0, 3).join('; ') : ''));

  // 2) real browser checks
  const browser = await chromium.launch();
  for (const [name, w, h] of [['phone', 390, 844], ['desktop', 1440, 900]]) {
    for (const p of PAGES) {
      console.log(`${p} ${name}`);
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      const errs = [], bad = [];
      page.on('pageerror', (e) => errs.push(e.message));
      page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE) && !r.url().includes('/api/')) bad.push(r.status() + ' ' + r.url().slice(BASE.length)); });
      await page.route('**/*', (r) => (r.request().url().startsWith(BASE) ? r.continue() : r.abort()));
      await page.goto(BASE + p, { waitUntil: 'load', timeout: 30000 });
      await page.waitForTimeout(1500);
      const H = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < H; y += 900) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(40); }
      await page.waitForTimeout(600);
      ok(errs.length === 0, 'no script errors' + (errs.length ? ': ' + errs[0] : ''));
      ok(bad.length === 0, 'no missing files' + (bad.length ? ': ' + bad.slice(0, 3).join(', ') : ''));
      ok((await page.locator('h1').count()) === 1, 'exactly one main heading');
      ok((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 1, 'no sideways scrolling');
      ok((await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith('data:')).length)) === 0, 'no broken images');
      if (p === '/menu/') {
        const dishes = await page.evaluate(() => Object.values(window.M || {}).flat().length || document.querySelectorAll('[data-k][data-i]').length);
        ok(dishes >= 30, 'menu shows dishes (' + dishes + ')');
        await page.evaluate(() => document.getElementById('cpPill').click());
        await page.waitForTimeout(900);
        ok(await page.evaluate(() => document.getElementById('ov').classList.contains('open')), 'dish popup opens');
        await page.keyboard.press('Escape'); await page.waitForTimeout(700);
        ok(await page.evaluate(() => !document.getElementById('ov').classList.contains('open')), 'dish popup closes');
        await page.evaluate(() => setMode('drinks', { instant: true })); await page.waitForTimeout(500);
        ok(await page.evaluate(() => document.body.dataset.mode === 'drinks'), 'drinks mode switches');
        await page.evaluate(() => setMode('food', { instant: true }));
      }
      await page.close();
    }
  }
  // Festive interaction regression, using synthetic values only and no external submission.
  for (const [name,w,h] of [['phone',390,844],['desktop',1440,900]]) {
    console.log('/festiveseason/ '+name);
    const page=await browser.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});
    const errs=[];page.on('pageerror',e=>errs.push(e.message));
    await page.route('**/*',r=>r.request().url().startsWith(BASE)?r.continue():r.abort());
    // Freeze the festive date for deterministic tests after the campaign.
    await page.addInitScript(()=>{const OriginalDate=Date;const now=OriginalDate.parse('2026-12-11T08:00:00+04:00');class FrozenDate extends OriginalDate{constructor(...args){super(...(args.length?args:[now]))}static now(){return now}}window.Date=FrozenDate});
    await page.goto(BASE+'/festiveseason/?event=xmas#booking',{waitUntil:'load'});
    await page.locator('#fest-booking input[name="name"]').waitFor();
    ok(await page.locator('#fest-event').inputValue()==='xmas','event link preselects Christmas Eve');
    ok(await page.locator('#fest-package-price').innerText()==='AED 175','Christmas package per-guest price');
    ok(await page.locator('input[name="preference"][data-package="soft"]').isChecked(),'soft dining package selected');
    await page.locator('[data-event-choice="nye"]').click();
    ok(await page.locator('#fest-event').inputValue()==='nye','event picker switches event');
    ok(await page.locator('#fest-package-price').innerText()==='AED 399','New Year package per-guest price');
    await page.locator('[data-guest-step="1"]').click();
    ok(await page.locator('input[name="guests"]').inputValue()==='3','guest stepper updates count');
    ok((await page.locator('#fest-total').innerText()).replace(/[^0-9]/g,'')==='1197','estimate updates');
    await page.locator('input[name="name"]').fill('Example Guest');
    await page.locator('input[name="phone"]').fill('+971500000000');
    await page.locator('input[name="email"]').fill('guest@example.invalid');
    await page.locator('input[name="consent"]').check();
    await page.locator('#fest-booking button[type="submit"]').click();
    ok(await page.locator('#fest-review').isVisible(),'reservation review opens');
    ok((await page.locator('#fest-message').inputValue()).includes('Example Guest'),'review includes details');
    ok(!page.url().includes('Example')&&!page.url().includes('example.invalid'),'no personal data in URL');
    await page.locator('#fest-edit').click();
    ok(!(await page.locator('#fest-review').isVisible()),'edit closes review');
    ok((await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=1,'no festive horizontal overflow');
    ok(await page.locator('[data-gallery="xmas"] .event-slide').count()===3,'Christmas gallery has 3 photos');
    ok(await page.locator('[data-gallery="nye"] .event-slide').count()===6,'New Year gallery has 6 photos');
    ok(await page.locator('section#gallery').count()===0,'no standalone gallery');
    await page.locator('[data-gallery="xmas"] [data-gallery-step="1"]').click();
    await page.locator('[data-gallery="xmas"] [data-gallery-index="1"][aria-current="true"]').waitFor();
    ok(await page.locator('[data-gallery="nye"] [data-gallery-index="0"]').getAttribute('aria-current')==='true','event sliders independent');
    ok(errs.length===0,'no festive script errors'+(errs.length?': '+errs[0]:''));
    await page.close();
  }
  await browser.close();
  console.log(fails ? `\n${fails} check(s) FAILED` : '\nAll checks passed');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('test crashed: ' + e.message); process.exit(1); });
