// Table map bookings (3D floor at /tables/ for guests, /admin/tables/ for staff). Reached through
// /api/avail?kind=tables, so it does not add a function (the Hobby plan allows 12).
//   GET  ?date=YYYY-MM-DD          public: only which tables are not available   {taken:["t307-476"]}
//   GET  ?date=YYYY-MM-DD&full=1   admin:  every booking for that day            {tables:{id:{...}}}
//   POST {date, id, status, table, name, guests, time, note}   admin; status "available" clears it
// Guest names and notes never leave the admin route, and each day is deleted 30 days after it has passed.
const { isAuthed, body, send, kvPipeline } = require('./_lib');

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^t\d{1,4}-\d{1,4}$/;
const STATUS = { booked: 1, occupied: 1 };
const KEEP_DAYS = 30;
const key = (d) => 'bh:tables:' + d;
const realDate = (d) => DATE.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
const str = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n) : '');

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const date = String((req.query && req.query.date) || '');
      if (!realDate(date)) return send(res, 400, { error: 'Pick a valid date' });
      const full = req.query.full === '1';
      if (full && !isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      const [flat] = await kvPipeline([['HGETALL', key(date)]]);
      const tables = {};
      for (let i = 0; i < (flat || []).length; i += 2) {
        if (!ID.test(flat[i])) continue;
        try { const v = JSON.parse(flat[i + 1]); if (Object.prototype.hasOwnProperty.call(STATUS, v.status)) tables[flat[i]] = v; } catch (e) { /* skip */ }
      }
      if (full) return send(res, 200, { tables });
      return send(res, 200, { taken: Object.keys(tables) });
    }
    if (req.method === 'POST') {
      if (!isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      const b = body(req), date = String(b.date || ''), id = String(b.id || '');
      if (!realDate(date)) return send(res, 400, { error: 'Pick a valid date' });
      if (!ID.test(id)) return send(res, 400, { error: 'Unknown table' });
      if (b.status === 'available') { await kvPipeline([['HDEL', key(date), id]]); return send(res, 200, { ok: true }); }
      if (typeof b.status !== 'string' || !Object.prototype.hasOwnProperty.call(STATUS, b.status)) return send(res, 400, { error: 'Unknown status' });
      const guests = Math.floor(Number(b.guests));
      const v = {
        table: str(b.table, 12), status: b.status, name: str(b.name, 80),
        guests: guests > 0 && guests <= 60 ? guests : 0,
        time: /^\d{2}:\d{2}$/.test(b.time) ? b.time : '', note: str(b.note, 300), updated: new Date().toISOString(),
      };
      const until = Math.floor(Date.parse(date) / 1000) + KEEP_DAYS * 86400;
      if (until < Date.now() / 1000) return send(res, 400, { error: 'That date is too far in the past' });
      await kvPipeline([['HSET', key(date), id, JSON.stringify(v)], ['EXPIREAT', key(date), until]]);
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    return send(res, 500, { error: 'Storage error' });
  }
};
