import { getEnv } from "@/lib/cf";

// Serves files uploaded in the admin panel from the R2 bucket.
export async function GET(_req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const { key } = await params;
  const path = key.join("/");
  if (!/^uploads\/[A-Za-z0-9._-]+$/.test(path)) return new Response("Not found", { status: 404 });

  const { MEDIA } = await getEnv();
  const obj = MEDIA ? await MEDIA.get(path) : null;
  if (!obj) return new Response("Not found", { status: 404 });

  const type = obj.httpMetadata?.contentType ?? "application/octet-stream";
  return new Response(obj.body, {
    headers: {
      "Content-Type": type,
      "Content-Length": String(obj.size),
      ETag: obj.httpEtag,
      // File names are random and never reused, so they can be cached forever.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      ...(type === "application/pdf" ? { "Content-Disposition": 'inline; filename="arafat-sunny-cv.pdf"' } : {}),
    },
  });
}
