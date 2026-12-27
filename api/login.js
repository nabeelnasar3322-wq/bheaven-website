// Staff sign-in. GET: am I signed in? POST {password}: sign in. POST {setup, password}: first-time password. DELETE: sign out.
const L = require('./_lib');
const fails = new Map(); const MAX = 6, WAIT = 15 * 60e3;
const who = (req) => L.sha(String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0]);

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') return L.send(res, 200, { staff: await L.isStaff(req), ready: !!(await L.auth()) });
    if (!L.sameSite(req)) return L.send(res, 403, { error: 'Open this from the staff page.' });
    if (req.method === 'DELETE') { res.setHeader('Set-Cookie', L.cookie('', 0)); return L.send(res, 200, { ok: true }); }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'Not allowed' });

    const k = who(req), now = Date.now();
    for (const [i, v] of fails) if (v.until < now) fails.delete(i);
    const f = fails.get(k) || { n: 0, until: now + WAIT };
    if (f.n >= MAX) return L.send(res, 429, { error: 'Too many wrong tries. Please wait 15 minutes.' });
    const miss = async (msg) => { f.n++; fails.set(k, f); await new Promise((r) => setTimeout(r, 700)); return L.send(res, 401, { error: msg }); };

    const { password, setup } = L.body(req);
    if (typeof password !== 'string' || password.length > 200) return L.send(res, 400, { error: 'Enter a password.' });
    let a = await L.auth();
    if (setup !== undefined) {
      if (a) return L.send(res, 409, { error: 'The password is already set. Please sign in.' });
      if (!L.eq(L.sha(setup), L.SETUP_HASH)) return miss('This setup link is not valid.');
      if (password.length < 10) return L.send(res, 400, { error: 'Use at least 10 characters.' });
      const salt = L.crypto.randomBytes(16).toString('hex');
      a = { salt, hash: await L.scrypt(password, salt), secret: L.crypto.randomBytes(32).toString('hex') };
      try { await L.write('auth.json', a); } catch (e) {
        if (await L.auth()) return L.send(res, 409, { error: 'The password is already set. Please sign in.' });
        throw e;
      }
    } else {
      if (!a) return L.send(res, 409, { error: 'Open the setup link first to choose a password.' });
      if (!L.eq(await L.scrypt(password, a.salt), a.hash)) return miss('Wrong password.');
    }
    fails.delete(k);
    res.setHeader('Set-Cookie', L.session(a));
    return L.send(res, 200, { ok: true });
  } catch (e) { console.error('login', e && e.name, e && e.message); return L.send(res, 500, { error: 'Something went wrong. Please try again.' }); }
};
