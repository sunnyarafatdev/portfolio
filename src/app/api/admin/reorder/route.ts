import { getEnv } from "@/lib/cf";
import { guard, json } from "@/lib/auth";
import { reorder } from "@/lib/db";
import { kinds, type Kind } from "@/lib/entries";

export async function POST(req: Request) {
  const denied = await guard(req);
  if (denied) return denied;
  const { DB } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);

  const body = (await req.json().catch(() => null)) as { kind?: unknown; ids?: unknown } | null;
  const kind = body?.kind as Kind;
  const ids = Array.isArray(body?.ids) ? body.ids.filter((x): x is string => typeof x === "string").slice(0, 500) : null;
  if (!kinds.includes(kind) || !ids) return json({ error: "Bad request." }, 400);
  await reorder(DB, kind, ids);
  return json({ ok: true });
}
