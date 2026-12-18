import { cookies } from "next/headers";
import { getEnv } from "./cf";

export const SESSION_COOKIE = "as_admin";
const SESSION_DAYS = 7;
const enc = new TextEncoder();

/** The session key is derived from the admin password: changing the password signs everyone out. */
async function key(password: string) {
  return crypto.subtle.importKey(
    "raw",
    await crypto.subtle.digest("SHA-256", enc.encode(`arafatsunny-admin-session:${password}`)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

const toHex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (hex: string) => new Uint8Array((hex.match(/.{2}/g) ?? []).map((h) => parseInt(h, 16)));

export async function createSession(password: string) {
  const expires = Date.now() + SESSION_DAYS * 864e5;
  const sig = await crypto.subtle.sign("HMAC", await key(password), enc.encode(String(expires)));
  return { value: `${expires}.${toHex(sig)}`, expires: new Date(expires) };
}

async function verifySession(value: string | undefined, password: string) {
  if (!value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  return crypto.subtle.verify("HMAC", await key(password), fromHex(sig), enc.encode(exp));
}

/** Constant-time password check (compares SHA-256 digests). */
export async function passwordMatches(input: string, password: string) {
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(input)),
    crypto.subtle.digest("SHA-256", enc.encode(password)),
  ]);
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export async function isAdmin() {
  const { ADMIN_PASSWORD } = await getEnv();
  if (!ADMIN_PASSWORD) return false;
  const jar = await cookies();
  return verifySession(jar.get(SESSION_COOKIE)?.value, ADMIN_PASSWORD);
}

/** Blocks cross-site form posts: mutating requests must come from this site. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(req.url).host;
  } catch {
    return false;
  }
}

export const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

/** Use at the top of every admin API handler. Returns an error Response, or null when allowed. */
export async function guard(req: Request) {
  if (req.method !== "GET" && !sameOrigin(req)) return json({ error: "Bad origin." }, 403);
  if (!(await isAdmin())) return json({ error: "Not signed in." }, 401);
  return null;
}
