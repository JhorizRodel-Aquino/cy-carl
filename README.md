# Carl & Cyrielle — Wedding Website 🤍

A scrapbook + dried-flowers themed one-page wedding site. **Burgundy** primary,
**olive green** accent. React + Tailwind front end, Express + SQLite backend for RSVPs.

Wedding day: **November 26, 2026** · Tagaytay.

## Run it

```bash
npm install          # installs client + server (workspaces)
npm run dev          # client on http://localhost:5273, API on http://localhost:3001
```

Open **http://localhost:5273**. The Vite dev server proxies `/api/*` to Express.

### Production

```bash
npm run build        # builds client into client/dist
npm start            # Express serves the built site + API on http://localhost:3001
```

## Where to edit things

| What | File |
| ---- | ---- |
| Names, story, venues, timeline, FAQs, dress-code colors, bank details, hashtag | `client/src/data/wedding.js` |
| Photos & QR images (drop real files, same names) | `client/public/images/` (see its `README.md`) |
| Colors / fonts theme | `client/tailwind.config.js` |

## RSVP responses

Submissions are stored by the Express server (SQLite at `server/rsvp.db`, or a
JSON fallback at `server/rsvp.json` if the native SQLite module is unavailable).

View all responses (count + Yes/No tally + list):

```
http://localhost:3001/api/rsvp?key=carl-and-cyrielle
```

Change the key by setting the `ADMIN_KEY` env var when starting the server.

## Sections

Sticky navbar (scroll-spy + mobile menu) · Hero (animated envelope + live
countdown + RSVP) · The Couple · Love Story · Wedding Details · Timeline ·
Dress Code (interactive paper dolls) · Entourage · FAQs · Mini Gallery ·
Gifts / Bank QR · Footer.

All animations respect `prefers-reduced-motion`, and the layout is mobile-first.
