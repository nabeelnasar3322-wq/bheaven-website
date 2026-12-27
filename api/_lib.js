// Shared helpers: private storage (Vercel Blob), staff sign-in, request checks.
const crypto = require('crypto');
const { get, put, BlobPreconditionFailedError } = require('@vercel/blob');

// SHA-256 of the one-time setup code. It only works while no staff password exists.
const SETUP_HASH = '5bf6ea9ea1b612bc8943070bf49c82c9a0ba77fc1d00b028dd682ab1dcbc8ddf';
const COOKIE = 'bh_staff';
const DAYS = 7;

async function read(name) {
  const r = await get(name, { access: 'private', useCache: false });
  if (!r || !r.stream) return null;
  return { data: JSON.parse(await new Response(r.stream).text()), etag: r.blob.etag };
}
// etag = replace only that version; no etag = create only, never overwrite.
function write(name, data, etag) {
  return put(name, JSON.stringify(data), {
    access: 'private', contentType: 'application/json', addRandomSuffix: false, cacheControlMaxAge: 60,
    ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }),
  });
}

const eq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const scrypt = (pw, salt) => new Promise((ok, no) => crypto.scrypt(pw, salt, 32, (e, k) => (e ? no(e) : ok(k.toString('hex')))));
const sign = (p, secret) => crypto.createHmac('sha256', secret).update(p).digest('base64url');

let memo = null, memoAt = 0;
async function auth() {
  if (memo && Date.now() - memoAt < 60e3) return memo;
  const r = await read('auth.json');
  if (r) { memo = r.data; memoAt = Date.now(); }
  return r && r.data;
}
function cookie(v, age) { return `${COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`; }
function session(a) { const p = String(Date.now() + DAYS * 864e5); return cookie(p + '.' + sign(p, a.secret), DAYS * 86400); }
async function isStaff(req) {
  const c = (req.headers.cookie || '').split(/;\s*/).find((x) => x.startsWith(COOKIE + '='));
  if (!c) return false;
  const [p, s] = c.slice(COOKIE.length + 1).split('.');
  if (!/^\d{13}$/.test(p || '') || !s || Number(p) < Date.now()) return false;
  const a = await auth();
  return !!a && eq(s, sign(p, a.secret));
}
// Changes are accepted only from this site's own pages.
function sameSite(req) {
  try { return new URL(req.headers.origin).host === req.headers.host; } catch (e) { return false; }
}
function body(req) {
  try { const v = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body; return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
}
function send(res, code, obj, cache) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.end(JSON.stringify(obj));
}
module.exports = { read, write, eq, sha, scrypt, auth, session, cookie, isStaff, sameSite, body, send, SETUP_HASH, crypto, BlobPreconditionFailedError };
