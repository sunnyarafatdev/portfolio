import type { D1Database } from "./cf";
import { kinds, type Entry, type EntryData, type Kind } from "./entries";

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS entries (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    data TEXT NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS entries_kind_sort ON entries(kind, sort)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
];

// Tables are created automatically the first time the database is used — no migration step needed.
const ready = new WeakMap<D1Database, Promise<void>>();
function ensureSchema(db: D1Database) {
  let p = ready.get(db);
  if (!p) {
    p = db.batch(SCHEMA.map((s) => db.prepare(s))).then(() => undefined);
    p.catch(() => ready.delete(db));
    ready.set(db, p);
  }
  return p;
}

type Row = { id: string; kind: string; data: string; sort: number };
const toEntry = (r: Row): Entry | null => {
  if (!kinds.includes(r.kind as Kind)) return null;
  try {
    return { id: r.id, kind: r.kind as Kind, data: JSON.parse(r.data), sort: r.sort };
  } catch {
    return null;
  }
};

export async function listEntries<K extends Kind>(db: D1Database, kind?: K): Promise<Entry<K>[]> {
  await ensureSchema(db);
  const stmt = kind
    ? db.prepare("SELECT id, kind, data, sort FROM entries WHERE kind = ? ORDER BY sort, created_at").bind(kind)
    : db.prepare("SELECT id, kind, data, sort FROM entries ORDER BY kind, sort, created_at");
  const { results } = await stmt.all<Row>();
  return results.map(toEntry).filter(Boolean) as Entry<K>[];
}

export async function getEntry(db: D1Database, id: string) {
  await ensureSchema(db);
  const row = await db.prepare("SELECT id, kind, data, sort FROM entries WHERE id = ?").bind(id).first<Row>();
  return row ? toEntry(row) : null;
}

export async function createEntry<K extends Kind>(db: D1Database, kind: K, data: EntryData[K]) {
  await ensureSchema(db);
  const id = crypto.randomUUID();
  const max = await db.prepare("SELECT COALESCE(MAX(sort), 0) AS m FROM entries WHERE kind = ?").bind(kind).first<{ m: number }>();
  await db
    .prepare("INSERT INTO entries (id, kind, data, sort) VALUES (?, ?, ?, ?)")
    .bind(id, kind, JSON.stringify(data), (max?.m ?? 0) + 1)
    .run();
  return id;
}

export async function updateEntry(db: D1Database, id: string, data: unknown) {
  await ensureSchema(db);
  await db.prepare("UPDATE entries SET data = ?, updated_at = datetime('now') WHERE id = ?").bind(JSON.stringify(data), id).run();
}

export async function deleteEntry(db: D1Database, id: string) {
  await ensureSchema(db);
  await db.prepare("DELETE FROM entries WHERE id = ?").bind(id).run();
}

/** Saves a new order for one kind: ids in display order. */
export async function reorder(db: D1Database, kind: Kind, ids: string[]) {
  await ensureSchema(db);
  await db.batch(ids.map((id, i) => db.prepare("UPDATE entries SET sort = ? WHERE id = ? AND kind = ?").bind(i + 1, id, kind)));
}

export async function getSetting(db: D1Database, key: string) {
  await ensureSchema(db);
  const row = await db.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first<{ value: string }>();
  return row?.value ?? null;
}

export async function setSetting(db: D1Database, key: string, value: string | null) {
  await ensureSchema(db);
  if (value === null) await db.prepare("DELETE FROM settings WHERE key = ?").bind(key).run();
  else
    await db
      .prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .bind(key, value)
      .run();
}
