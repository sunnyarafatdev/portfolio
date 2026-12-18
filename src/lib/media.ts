import type { R2Bucket } from "./cf";
import { isMediaPath } from "./entries";

export const MAX_UPLOAD = 15 * 1024 * 1024; // 15 MB

/** Detects the real file type from its first bytes (the browser-reported type is not trusted). */
export function sniff(buf: Uint8Array): { ext: string; type: string } | null {
  const b = (i: number) => buf[i];
  if (b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) return { ext: "jpg", type: "image/jpeg" };
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47) return { ext: "png", type: "image/png" };
  if (b(0) === 0x47 && b(1) === 0x49 && b(2) === 0x46) return { ext: "gif", type: "image/gif" };
  if (b(0) === 0x52 && b(1) === 0x49 && b(2) === 0x46 && b(3) === 0x46 && b(8) === 0x57 && b(9) === 0x45 && b(10) === 0x42 && b(11) === 0x50)
    return { ext: "webp", type: "image/webp" };
  if (b(0) === 0x25 && b(1) === 0x50 && b(2) === 0x44 && b(3) === 0x46) return { ext: "pdf", type: "application/pdf" };
  return null;
}

/** "/media/uploads/abc.jpg" → "uploads/abc.jpg" */
export const keyFromPath = (path: string) => (isMediaPath(path) ? path.slice("/media/".length) : null);

/** Every uploaded-file path referenced inside an entry's data. */
export function mediaPaths(data: unknown): string[] {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (isMediaPath(v)) out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(data);
  return out;
}

export async function deleteMedia(bucket: R2Bucket | undefined, paths: string[]) {
  if (!bucket) return;
  await Promise.all(
    paths.map(async (p) => {
      const key = keyFromPath(p);
      if (key) await bucket.delete(key).catch(() => undefined);
    })
  );
}
