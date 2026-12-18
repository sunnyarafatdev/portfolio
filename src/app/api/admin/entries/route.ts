import { getEnv } from "@/lib/cf";
import { guard, json } from "@/lib/auth";
import { createEntry, getSetting, listEntries } from "@/lib/db";
import { kinds, validate, type Kind } from "@/lib/entries";
import { slugTaken } from "../slug";
import { readJson } from "@/lib/body";

export async function GET(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const { DB } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);
  const [entries, cv] = await Promise.all([listEntries(DB), getSetting(DB, "cv")]);
  return json({ entries, cv });
}

export async function POST(req: Request) {
  const body = await readJson<{ kind?: unknown; data?: unknown }>(req);
  const denied = await guard(req);
  if (denied) return denied;
  const { DB } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);

  const kind = body?.kind as Kind;
  if (!kinds.includes(kind) || !body?.data || typeof body.data !== "object") return json({ error: "Bad request." }, 400);

  const v = validate(kind, body.data as Record<string, unknown>);
  if (!v.ok) return json({ error: v.error }, 400);
  if (kind === "project" && (await slugTaken(DB, (v.value as { slug: string }).slug))) {
    return json({ error: "Another project already uses this slug (web address). Change the slug." }, 409);
  }

  const id = await createEntry(DB, kind, v.value);
  return json({ id, data: v.value }, 201);
}
