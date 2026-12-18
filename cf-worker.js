// Cloudflare Worker entry: wraps the OpenNext worker.
// On the live Worker, POST bodies were reaching Next.js route handlers empty
// (Content-Length present, body stream already drained). Reading the body here,
// once, and handing Next a fully buffered copy fixes it for every API route.
import openNext from "./.open-next/worker.js";

export * from "./.open-next/worker.js";

const MAX_BUFFER = 20 * 1024 * 1024; // 20 MB, above the 15 MB upload limit

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname === "/__echo-len") {
      const t = request.body ? await request.text() : "";
      return Response.json({ hasBody: !!request.body, len: t.length, cl: request.headers.get("content-length") });
    }
    if (request.body && request.method !== "GET" && request.method !== "HEAD") {
      const length = Number(request.headers.get("content-length") ?? 0);
      if (length > MAX_BUFFER) return new Response("Payload too large", { status: 413 });
      const body = await request.arrayBuffer();
      if (body.byteLength > MAX_BUFFER) return new Response("Payload too large", { status: 413 });
      request = new Request(request, { body });
    }
    return openNext.fetch(request, env, ctx);
  },
};
