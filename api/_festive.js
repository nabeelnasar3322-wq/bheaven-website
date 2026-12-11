// Festive-season reservation requests.
// POST (public, from the booking form when a guest copies the request or opens WhatsApp): stores one request.
// GET (admin only): list requests and the guest limit per event.
// POST {id,status} (admin only): change a request's status.
// POST {id,delete:true} (admin only): permanently remove one request.
// POST {capacityFor,limit} (admin only): set one event's guest limit; limit null clears it.
// Requests are kept for KEEP_DAYS and then expire automatically.
const crypto = require('crypto');
const { isAuthed, send, body, kvPipeline, rateHit, trustedMutation } = require('./_lib');

const EVENTS = {
  xmas: { name: 'Christmas Eve Dinner', date: '24 December 2026', time: '6:30 PM – 10:30 PM', end: '2026-12-24T22:30:00+04:00', rates: { soft: 175, house: 250, premium: 350 } },
  nye: { name: "New Year's Eve Celebration", date: '31 December 2026', time: '8:00 PM – 2:00 AM', end: '2027-01-01T02:00:00+04:00', rates: { soft: 399, house: 499, premium: 599 } },
};
const PACKAGES = { soft: 'Soft package (non-alcoholic)', house: 'House package', premium: 'Premium package' };
const STATUSES = ['new', 'confirmed', 'cancelled'];
const KEEP_DAYS = 180;
const TTL = KEEP_DAYS * 86400;
const INDEX = 'festive:index';
const RECORD = (id) => 'festive:b:' + id;
const CAP = (ev) => 'festive:cap:' + ev;
const ID_RE = /^fb[0-9a-f]{16}$/;

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

function validate(b) {
  const event = clean(b.event, 10);
  const ev = Object.prototype.hasOwnProperty.call(EVENTS, event) ? EVENTS[event] : null;
  if (!ev || Date.now() >= Date.parse(ev.end)) return { error: 'That event is not available for booking.' };
  const pkg = clean(b.package, 10);
  if (!Object.prototype.hasOwnProperty.call(PACKAGES, pkg)) return { error: 'Choose a valid package.' };
  const guests = Number(b.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) return { error: 'Guests must be between 1 and 20.' };
  const name = clean(b.name, 100);
  if (!name) return { error: 'Enter your full name.' };
  const phone = clean(b.phone, 30);
  const digits = phone.replace(/\D/g, '');
  if (!/^[+0-9() .-]+$/.test(phone) || digits.length < 7 || digits.length > 15) return { error: 'Enter a valid phone number.' };
  const email = clean(b.email, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' };
  if (b.consent !== true) return { error: 'Please agree to share your details with the reservations team.' };
  return {
    rec: {
      event, eventName: ev.name, date: ev.date, time: ev.time,
      package: pkg, packageName: PACKAGES[pkg], guests,
      total: ev.rates[pkg] * guests,
      name, phone, email, notes: clean(b.notes, 500),
    },
  };
}

async function listRequests() {
  const cutoff = Date.now() - TTL * 1000;
  await kvPipeline([['ZREMRANGEBYSCORE', INDEX, '-inf', cutoff]]);
  const [ids] = await kvPipeline([['ZREVRANGE', INDEX, 0, 199]]);
  if (!ids || !ids.length) return [];
  const raw = await kvPipeline([['MGET', ...ids.map(RECORD)]]);
  const rows = (raw[0] || []).map((s) => { try { return s ? JSON.parse(s) : null; } catch (_) { return null; } });
  return rows.filter(Boolean);
}

// The guest limit per event, or null where none is set.
async function listCapacity() {
  const keys = Object.keys(EVENTS);
  const [vals] = await kvPipeline([['MGET', ...keys.map(CAP)]]);
  const out = {};
  keys.forEach((k, i) => {
    const n = Number(vals && vals[i]);
    out[k] = Number.isInteger(n) && n > 0 ? n : null;
  });
  return out;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      if (!isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      return send(res, 200, { requests: await listRequests(), capacity: await listCapacity() });
    }
    if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
    if (!trustedMutation(req)) return send(res, 403, { error: 'Request origin not allowed' });

    const b = body(req);
    // Admin: set or clear the guest limit for one event.
    if (b.capacityFor !== undefined) {
      if (!isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      const ev = String(b.capacityFor);
      if (!Object.prototype.hasOwnProperty.call(EVENTS, ev)) return send(res, 400, { error: 'Invalid event' });
      if (b.limit === null || b.limit === '') {
        await kvPipeline([['DEL', CAP(ev)]]);
      } else {
        const limit = Number(b.limit);
        if (!Number.isInteger(limit) || limit < 1 || limit > 1000) return send(res, 400, { error: 'Limit must be between 1 and 1000.' });
        await kvPipeline([['SET', CAP(ev), String(limit)]]);
      }
      return send(res, 200, { ok: true });
    }
    // Admin: delete a request permanently.
    if (b.id !== undefined && b.delete === true) {
      if (!isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      const id = String(b.id);
      if (!ID_RE.test(id)) return send(res, 400, { error: 'Invalid request' });
      await kvPipeline([['ZREM', INDEX, id], ['DEL', RECORD(id)]]);
      return send(res, 200, { ok: true });
    }
    // Admin: change a request's status.
    if (b.id !== undefined) {
      if (!isAuthed(req)) return send(res, 401, { error: 'Sign in required' });
      const id = String(b.id);
      const status = String(b.status || '');
      if (!ID_RE.test(id) || !STATUSES.includes(status)) return send(res, 400, { error: 'Invalid request' });
      const [raw] = await kvPipeline([['GET', RECORD(id)]]);
      if (!raw) return send(res, 404, { error: 'Request not found or expired' });
      const rec = JSON.parse(raw);
      rec.status = status;
      rec.updated = Date.now();
      await kvPipeline([['SET', RECORD(id), JSON.stringify(rec), 'KEEPTTL']]);
      return send(res, 200, { ok: true });
    }

    // Public: record one request. Limited per visitor so the store can't be flooded.
    if ((await rateHit(req, 'festive', 3600)) > 10) return send(res, 429, { error: 'Too many requests. Please try again later.' });
    const v = validate(b);
    if (v.error) return send(res, 400, { error: v.error });
    const id = 'fb' + crypto.randomBytes(8).toString('hex');
    const now = Date.now();
    const rec = { id, created: now, status: 'new', source: 'whatsapp', ...v.rec };
    await kvPipeline([
      ['SET', RECORD(id), JSON.stringify(rec), 'EX', TTL],
      ['ZADD', INDEX, now, id],
    ]);
    return send(res, 201, { id });
  } catch (e) {
    return send(res, 500, { error: 'Could not save the request. Please send it on WhatsApp.' });
  }
};
