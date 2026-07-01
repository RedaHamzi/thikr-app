import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { DEFAULT_THIKR_LIST } from '../data/thikr-list';

// ─── Connection singleton ────────────────────────────────────────────────────

const sqliteConn = new SQLiteConnection(CapacitorSQLite);
let db: SQLiteDBConnection | null = null;

const DB_NAME = 'thikr_app';
const DB_VERSION = 1;

// ─── Schema ──────────────────────────────────────────────────────────────────

const SCHEMA = `
CREATE TABLE IF NOT EXISTS thikr (
  id           TEXT PRIMARY KEY,
  name_ar      TEXT NOT NULL,
  name_en      TEXT NOT NULL DEFAULT '',
  translation  TEXT NOT NULL DEFAULT '',
  target_count INTEGER,
  sort_order   INTEGER NOT NULL DEFAULT 0,
  is_default   INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS thikr_session (
  id            TEXT PRIMARY KEY,
  thikr_id      TEXT NOT NULL,
  thikr_name_ar TEXT NOT NULL,
  thikr_name_en TEXT NOT NULL,
  count         INTEGER NOT NULL,
  date          TEXT NOT NULL,
  time          TEXT NOT NULL,
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_streak (
  date      TEXT PRIMARY KEY,
  has_thikr INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS badge (
  id           TEXT PRIMARY KEY,
  badge_type   TEXT NOT NULL,
  earned_at    TEXT NOT NULL,
  streak_count INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS setting (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

// ─── Init ────────────────────────────────────────────────────────────────────

export async function initDb(): Promise<void> {
  const platform = Capacitor.getPlatform();

  if (platform === 'web') {
    // Load jeep-sqlite web component for browser / dev mode
    const { defineCustomElements } = await import('jeep-sqlite/loader');
    defineCustomElements(window);
    await customElements.whenDefined('jeep-sqlite');
    await CapacitorSQLite.initWebStore();
  }

  // Re-use existing connection if available
  const isConn = (await sqliteConn.isConnection(DB_NAME, false)).result;
  if (isConn) {
    db = await sqliteConn.retrieveConnection(DB_NAME, false);
  } else {
    db = await sqliteConn.createConnection(
      DB_NAME,
      false,
      'no-encryption',
      DB_VERSION,
      false,
    );
  }

  await db.open();

  // Create tables
  await db.execute(SCHEMA);

  // Seed default Athkar if table is empty
  const countRes = await db.query('SELECT COUNT(*) as cnt FROM thikr;');
  const cnt = countRes.values?.[0]?.cnt ?? 0;

  if (cnt === 0) {
    for (let i = 0; i < DEFAULT_THIKR_LIST.length; i++) {
      const t = DEFAULT_THIKR_LIST[i];
      await db.run(
        `INSERT INTO thikr (id, name_ar, name_en, translation, target_count, sort_order, is_default)
         VALUES (?, ?, ?, ?, ?, ?, 1);`,
        [t.id, t.nameAr, t.nameEn, t.transliterationEn ?? '', t.targetCount ?? null, i],
      );
    }
  }

  // Persist to IndexedDB on web
  if (platform === 'web') {
    await sqliteConn.saveToStore(DB_NAME);
  }
}

// ─── Accessor ────────────────────────────────────────────────────────────────

export function getDb(): SQLiteDBConnection {
  if (!db) throw new Error('DB not initialised — call initDb() first.');
  return db;
}

export function getSqliteConn(): SQLiteConnection {
  return sqliteConn;
}
