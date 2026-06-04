import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import fs from 'node:fs';
import { insertRsvp, listRsvps, backend } from './db.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
// Token to protect the admin RSVP list. Override with env var ADMIN_KEY.
const ADMIN_KEY = process.env.ADMIN_KEY || 'carl-and-cyrielle';

const app = express();
app.use(express.json({ limit: '16kb' }));

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// --- Submit an RSVP ----------------------------------------------------------
app.post('/api/rsvp', (req, res) => {
  const name = clean(req.body.name, 120);
  const phone = clean(req.body.phone, 40);
  const email = clean(req.body.email, 160);
  const attendingRaw = clean(req.body.attending, 8).toLowerCase();

  const errors = {};
  if (!name) errors.name = 'Please enter your name.';
  if (!phone) errors.phone = 'Please enter your phone number.';
  if (!email || !isEmail(email)) errors.email = 'Please enter a valid email.';
  if (attendingRaw !== 'yes' && attendingRaw !== 'no')
    errors.attending = 'Please let us know if you can attend.';

  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, errors });
  }

  const record = insertRsvp({
    name,
    phone,
    email,
    attending: attendingRaw,
    created_at: new Date().toISOString(),
  });

  console.log('[rsvp]', record.name, '-', record.attending);
  res.json({ ok: true });
});

// --- Admin: list RSVPs (protected by ?key=) ----------------------------------
app.get('/api/rsvp', (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  const rows = listRsvps();
  res.json({
    ok: true,
    count: rows.length,
    yes: rows.filter((r) => r.attending === 'yes').length,
    no: rows.filter((r) => r.attending === 'no').length,
    rsvps: rows,
  });
});

// --- Serve built client in production ---------------------------------------
const dist = join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(join(dist, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT} (storage: ${backend})`);
});
