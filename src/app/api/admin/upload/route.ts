import { getEnv } from "@/lib/cf";
import { guard, json } from "@/lib/auth";
import { MAX_UPLOAD, sniff } from "@/lib/media";
import { readFormData } from "@/lib/body";

// Stores one file in R2 and returns its public path (/media/uploads/<random>.<ext>).
export async function POST(req: Request) {
  const form = await readFormData(req);
  const denied = await guard(req);
  if (denied) return denied;
  const { MEDIA } = await getEnv();
  if (!MEDIA) return json({ error: "File storage is not set up yet." }, 503);

  const file = form?.get("file");
  if (!file || typeof file === "string") return json({ error: "No file received." }, 400);
  if (file.size > MAX_UPLOAD) return json({ error: "File is too large (max 15 MB)." }, 413);

  const buf = await file.arrayBuffer();
  const kind = sniff(new Uint8Array(buf.slice(0, 16)));
  const want = form?.get("accept") === "pdf" ? "pdf" : "image";
  if (!kind || (want === "pdf") !== (kind.ext === "pdf")) {
    return json({ error: want === "pdf" ? "Please upload a PDF file." : "Please upload a JPG, PNG, WebP or GIF image." }, 415);
  }

  const key = `uploads/${crypto.randomUUID()}.${kind.ext}`;
  await MEDIA.put(key, buf, { httpMetadata: { contentType: kind.type } });
  return json({ url: `/media/${key}` }, 201);
}
