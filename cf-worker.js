// Cloudflare Worker entry: wraps the OpenNext worker.
//
// On the live Worker, POST bodies reach Next.js route handlers empty even though they
// arrive at the Worker intact (cannot be reproduced with local `wrangler dev`).
// So the body is read here, once, and kept in memory for this request; route handlers
// read it with readBody() from src/lib/body.ts using the id in the x-buffered-body header.
import openNext from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const MAX_BUFFER = 20 * 1024 * 1024; // 20 MB, above the 15 MB upload limit
const HEADER = "x-buffered-body";
const store = (globalThis.__bufferedBodies ??= new Map());

export default {
  async fetch(request, env, ctx) {
    const headers = new Headers(request.headers);
    headers.delete(HEADER); // never trust this header from outside

    let id = null;
    if (request.body && request.method !== "GET" && request.method !== "HEAD") {
      if (Number(request.headers.get("content-length") ?? 0) > MAX_BUFFER) {
        return new Response("Payload too large", { status: 413 });
      }
      const body = await request.arrayBuffer();
      if (body.byteLength > MAX_BUFFER) return new Response("Payload too large", { status: 413 });
      id = crypto.randomUUID();
      store.set(id, body);
      headers.set(HEADER, id);
      request = new Request(request, { headers, body });
    } else {
      request = new Request(request, { headers });
    }

    try {
      return await openNext.fetch(request, env, ctx);
    } finally {
      if (id) store.delete(id);
    }
  },
};
