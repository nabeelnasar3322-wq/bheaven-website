// Reserved tables. GET: ids only, public. GET ?full=1: with notes, staff. POST {id, reserved, note}: staff.
const L = require('./_lib');
const TABLES = require('../staff/tables.json');
const KNOWN = new Map(TABLES.map((t) => [t.id, t]));
const FILE = 'reservations.json';

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const full = !!(req.query && req.query.full);
      if (full && !(await L.isStaff(req))) return L.send(res, 401, { error: 'Please sign in.' });
      const r = await L.read(FILE), all = (r && r.data) || {};
      if (full) return L.send(res, 200, { reserved: all });
      res.setHeader('Vercel-CDN-Cache-Control', 'max-age=15'); // shared for 15 s at Vercel, never kept in the guest's browser
      return L.send(res, 200, { reserved: Object.keys(all) });
    }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'Not allowed' });
    if (!L.sameSite(req)) return L.send(res, 403, { error: 'Open this from the staff page.' });
    if (!(await L.isStaff(req))) return L.send(res, 401, { error: 'Please sign in.' });
    const b = L.body(req), t = KNOWN.get(b.id);
    if (!t || t.fixed || typeof b.reserved !== 'boolean') return L.send(res, 400, { error: 'Unknown table.' });
    const note = (typeof b.note === 'string' ? b.note : '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, 120);
    // two people saving at once: re-read and try again, so neither change is lost
    for (let i = 0; i < 6; i++) {
      const r = await L.read(FILE), all = (r && r.data) || {};
      if (b.reserved) all[b.id] = { note, at: new Date().toISOString() }; else delete all[b.id];
      try { await L.write(FILE, all, r && r.etag); return L.send(res, 200, { reserved: all }); } catch (e) {
        const clash = e instanceof L.BlobPreconditionFailedError || (!r && (await L.read(FILE)));
        if (!clash) throw e;
        await new Promise((k) => setTimeout(k, 60 + Math.random() * 200));
      }
    }
    return L.send(res, 409, { error: 'Someone else is saving. Please try again.' });
  } catch (e) { console.error('tables', e && e.name, e && e.message); return L.send(res, 500, { error: 'Could not reach the bookings. Please try again.' }); }
};
