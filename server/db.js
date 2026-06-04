// RSVP storage. Tries better-sqlite3 first; if the native module is unavailable
// (e.g. build tools missing), falls back to a simple JSON file store so the site
// still works everywhere. Both backends expose the same insertRsvp/listRsvps API.

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import fs from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, 'rsvp.db');
const JSON_PATH = join(__dirname, 'rsvp.json');

let impl;

try {
  const { default: Database } = await import('better-sqlite3');
  const sql = new Database(DB_PATH);
  sql.pragma('journal_mode = WAL');
  sql.exec(`
    CREATE TABLE IF NOT EXISTS rsvps (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL,
      phone      TEXT    NOT NULL,
      email      TEXT    NOT NULL,
      attending  TEXT    NOT NULL,
      created_at TEXT    NOT NULL
    )
  `);

  const insertStmt = sql.prepare(
    `INSERT INTO rsvps (name, phone, email, attending, created_at)
     VALUES (@name, @phone, @email, @attending, @created_at)`
  );
  const listStmt = sql.prepare(`SELECT * FROM rsvps ORDER BY created_at DESC`);

  impl = {
    backend: 'sqlite',
    insertRsvp(row) {
      const info = insertStmt.run(row);
      return { id: info.lastInsertRowid, ...row };
    },
    listRsvps() {
      return listStmt.all();
    },
  };
  console.log('[db] using better-sqlite3 ->', DB_PATH);
} catch (err) {
  console.warn('[db] better-sqlite3 unavailable, falling back to JSON store:', err.message);

  const read = () => {
    try {
      return JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
    } catch {
      return [];
    }
  };
  const write = (rows) => fs.writeFileSync(JSON_PATH, JSON.stringify(rows, null, 2));

  impl = {
    backend: 'json',
    insertRsvp(row) {
      const rows = read();
      const record = { id: rows.length + 1, ...row };
      rows.push(record);
      write(rows);
      return record;
    },
    listRsvps() {
      return read().slice().reverse();
    },
  };
  console.log('[db] using JSON store ->', JSON_PATH);
}

export const { insertRsvp, listRsvps, backend } = impl;
