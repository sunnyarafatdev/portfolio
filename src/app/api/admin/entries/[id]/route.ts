import { getEnv } from "@/lib/cf";
import { guard, json } from "@/lib/auth";
import { deleteEntry, getEntry, updateEntry } from "@/lib/db";
import { validate } from "@/lib/entries";
import { deleteMedia, mediaPaths } from "@/lib/media";
import { slugTaken } from "../../slug";
import { readJson } from "@/lib/body";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  const body = await readJson<{ data?: unknown }>(req);
  const denied = await guard(req);
  if (denied) return denied;
  const { DB, MEDIA } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);

  const { id } = await params;
  const existing = await getEntry(DB, id);
  if (!existing) return json({ error: "Not found." }, 404);

  if (!body?.data || typeof body.data !== "object") return json({ error: "Bad request." }, 400);
  const v = validate(existing.kind, body.data as Record<string, unknown>);
  if (!v.ok) return json({ error: v.error }, 400);
  if (existing.kind === "project" && (await slugTaken(DB, (v.value as { slug: string }).slug, id))) {
    return json({ error: "Another project already uses this slug (web address). Change the slug." }, 409);
  }

  await updateEntry(DB, id, v.value);
  // Remove files that this entry no longer uses.
  const kept = new Set(mediaPaths(v.value));
  await deleteMedia(MEDIA, mediaPaths(existing.data).filter((p) => !kept.has(p)));
  return json({ id, data: v.value });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { DB, MEDIA } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);

  const { id } = await params;
  const existing = await getEntry(DB, id);
  if (!existing) return json({ error: "Not found." }, 404);
  await deleteEntry(DB, id);
  await deleteMedia(MEDIA, mediaPaths(existing.data));
  return json({ ok: true });
}
