import { getEnv } from "@/lib/cf";
import { guard, json } from "@/lib/auth";
import { getSetting, setSetting } from "@/lib/db";
import { isMediaPath } from "@/lib/entries";
import { deleteMedia } from "@/lib/media";
import { readJson } from "@/lib/body";

// Sets (or removes, with url: null) the CV PDF shown by the "Download CV" button.
export async function PUT(req: Request) {
  const body = await readJson<{ url?: unknown }>(req);
  const denied = await guard(req);
  if (denied) return denied;
  const { DB, MEDIA } = await getEnv();
  if (!DB) return json({ error: "Database is not set up yet." }, 503);

  const url = body?.url ?? null;
  if (url !== null && !(isMediaPath(url) && url.endsWith(".pdf"))) return json({ error: "Upload a PDF first." }, 400);

  const old = await getSetting(DB, "cv");
  await setSetting(DB, "cv", url as string | null);
  if (old && old !== url) await deleteMedia(MEDIA, [old]);
  return json({ cv: url });
}
