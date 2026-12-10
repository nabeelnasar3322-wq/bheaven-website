// Serves /ar/<page>/ and /es/<page>/ (see vercel.json rewrites).
// It fetches the normal English page and swaps in what search engines read first:
// <html lang/dir>, title, descriptions, canonical, social tags and internal links.
// The visible translation is still done by each page's own script, which reads
// window.__BH_LANG. Because it works from the live page, menu edits made in /admin
// show up here automatically.
const ORIGIN = 'https://bheavendubai.com';
const LOCALE = { ar: 'ar_AE', es: 'es_ES' };
const PAGES = { menu: ['ar', 'es'], 'business-lunch': ['ar', 'es'], shisha: ['ar'] };

const T = {
  menu: {
    ar: {
      title: 'B-Heaven by Barceló | مطعم شامي على السطح في الجداف، دبي',
      h1: 'مطعم شامي على السطح في الجداف، دبي',
      desc: 'بي-هيفن من برشلونة — مطعم شامي عصري على سطح برشلونة الجداف في دبي. مأكولات شامية حديثة من مطبخ الفحم، كوكتيلات مميزة وإطلالات على أفق المدينة.',
    },
    es: {
      title: 'B-Heaven by Barceló | Azotea en Al Jaddaf, Dubái',
      h1: 'Restaurante en azotea en Al Jaddaf, Dubái',
      desc: 'B-Heaven by Barceló: restaurante levantino en la azotea del Barceló Al Jaddaf, Dubái. Cocina a la brasa, cócteles de autor y vistas al skyline.',
    },
  },
  'business-lunch': {
    ar: {
      title: 'غداء الأعمال · B-Heaven by Barceló',
      h1: 'غداء عمل يستحق الجلوس إليه',
      desc: 'قائمة غداء أعمال ثابتة في بي-هيفن من برشلونة، الجداف، دبي. من الاثنين إلى الجمعة، 12:30 – 3:30 مساءً. طبقان بـ 89 درهماً وثلاثة أطباق بـ 105 دراهم.',
    },
    es: {
      title: 'Almuerzo de negocios · B-Heaven by Barceló',
      h1: 'Un almuerzo que merece la pena',
      desc: 'Menú de almuerzo de negocios en B-Heaven by Barceló, Al Jaddaf, Dubái. De lunes a viernes, de 12:30 a 15:30. 2 platos por 89 AED, 3 platos por 105 AED.',
    },
  },
  shisha: {
    ar: {
      title: 'الشيشة · B-Heaven by Barceló',
      h1: 'الشيشة',
      desc: 'قائمة الشيشة في بي-هيفن من برشلونة، الجداف، دبي — نكهات فردية، خلطات، أصناف مميزة وكوكتيلات نوفا.',
    },
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function transform(html, page, lang, frag) {
  const t = T[page][lang];
  const url = `${ORIGIN}/${lang}/${page}/`;
  const title = esc(t.title), desc = esc(t.desc);
  let out = html;

  out = out.replace(/<html lang="en">/, `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  // the visible H1 is English in the source page; crawlers read this one, so give it the language's own text
  out = out.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, `<h1>${esc(t.h1)}</h1>`);
  out = out.replace(/(<meta name="description" content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`);
  out = out.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`);
  out = out.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${desc}$2`);
  out = out.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  out = out.replace(/(<meta property="og:type"[^>]*>)/, `$1<meta property="og:locale" content="${LOCALE[lang]}">`);
  // structured data: point at this language's URL
  out = out.replace(new RegExp(`"url":"${ORIGIN}/${page}/"`), `"url":"${url}","inLanguage":"${lang}"`);

  // tell the page script which language this URL is for (runs before the page script)
  out = out.replace('<head>', `<head>\n<script>window.__BH_LANG='${lang}'</script>`);

  // Arabic: start fetching the Arabic font stylesheet with the HTML (preload only, so it never blocks
  // the first paint). The page script requests the same URL later and gets it from cache.
  if (lang === 'ar') {
    const weights = page === 'business-lunch' ? '400;500;600;700;800' : '300;400;500;600;700;800';
    out = out.replace('<head>', `<head>\n<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cairo:wght@${weights}&display=swap">`);
  }

  // crawler text: swap the English plain-text menu for this language's version (built by scripts/seo-i18n.js)
  if (frag && frag.startsWith('<!--SEO-MENU-START-->') && frag.endsWith('<!--SEO-MENU-END-->')) {
    const a = out.indexOf('<!--SEO-MENU-START-->'), b = out.indexOf('<!--SEO-MENU-END-->');
    if (a > -1 && b > a) out = out.slice(0, a) + frag + out.slice(b + '<!--SEO-MENU-END-->'.length);
  }

  // the page lives one level deeper now, so relative image paths need a root
  out = out.replace(/(["'(`])img\//g, '$1/menu/img/');
  // the menu page's idle image preloader scans its own script text for image paths
  out = out.split('/img\\/[0-9a-f]{12}\\.webp/g').join('/\\/menu\\/img\\/[0-9a-f]{12}\\.webp/g');

  // keep visitors inside their language where that page exists in it
  for (const [p, langs] of Object.entries(PAGES)) {
    if (!langs.includes(lang)) continue;
    out = out.replace(new RegExp(`href="/${p}/(?!img/)`, 'g'), `href="/${lang}/${p}/`);
    out = out.split(`'/${p}/'`).join(`'/${lang}/${p}/'`);
  }
  return out;
}

module.exports = async (req, res) => {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') { res.statusCode = 405; return res.end(); }
  const { page, lang } = req.query || {};
  if (typeof page !== 'string' || typeof lang !== 'string' || !Object.prototype.hasOwnProperty.call(PAGES, page) || !PAGES[page].includes(lang)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Not found');
  }
  try {
    // only fetch from our own domain or a Vercel preview of it; never from an arbitrary Host header
    let host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase().split(',')[0].trim();
    const allowed = new Set(['bheavendubai.com','www.bheavendubai.com']);
    for (const k of ['VERCEL_URL','VERCEL_BRANCH_URL','VERCEL_PROJECT_PRODUCTION_URL']) {
      const h = process.env[k]; if (h && /^[a-z0-9.-]+\.vercel\.app$/i.test(h)) allowed.add(h.toLowerCase());
    }
    if (!allowed.has(host)) host = 'bheavendubai.com';
    // the source page and the translated plain-text menu are fetched in parallel (one wait, not two)
    // translated menu: if it is missing the English one stays, so this can never break the page
    const fragP = fetch(`https://${host}/${page}/seo-${lang}.html`, { headers: { 'x-bh-i18n': '1' }, redirect: 'error', signal: AbortSignal.timeout(8000) })
      .then((fr) => (fr.ok ? fr.text() : '')).catch(() => '');
    let r = await fetch(`https://${host}/${page}/`, { headers: { 'x-bh-i18n': '1' }, redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!r.ok) r = await fetch(`${ORIGIN}/${page}/`, { redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error('source page ' + r.status);
    const frag = await fragP;
    const html = transform(await r.text(), page, lang, frag);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400');
    res.setHeader('X-Robots-Tag', 'all');
    res.end(html);
  } catch (e) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Temporarily unavailable');
  }
};

module.exports.transform = transform;
