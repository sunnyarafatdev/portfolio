// Reads a request body. On the live Worker the body is pre-read by cf-worker.js
// (see the note there); elsewhere (next dev / next start) it is read normally.
type Store = Map<string, ArrayBuffer>;

function buffered(req: Request): ArrayBuffer | null {
  const id = req.headers.get("x-buffered-body");
  const store = (globalThis as { __bufferedBodies?: Store }).__bufferedBodies;
  return id && store?.get(id) ? store.get(id)! : null;
}

export async function readText(req: Request): Promise<string> {
  const buf = buffered(req);
  if (buf) return new TextDecoder().decode(buf);
  return req.text().catch(() => "");
}

/** Parsed JSON body, or null if missing/invalid. */
export async function readJson<T = unknown>(req: Request): Promise<T | null> {
  try {
    return JSON.parse(await readText(req)) as T;
  } catch {
    return null;
  }
}

export async function readFormData(req: Request): Promise<FormData | null> {
  const buf = buffered(req);
  try {
    if (buf) return await new Response(buf, { headers: { "content-type": req.headers.get("content-type") ?? "" } }).formData();
    return await req.formData();
  } catch {
    return null;
  }
}
