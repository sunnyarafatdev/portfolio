import { cookies } from "next/headers";
import { getEnv } from "@/lib/cf";
import { SESSION_COOKIE, createSession, json, passwordMatches, sameOrigin } from "@/lib/auth";
import { getSetting, setSetting } from "@/lib/db";

const MAX_FAILS = 8;
const LOCK_MINUTES = 15;

export async function POST(req: Request) {
  // Read the body before anything else awaits (on Cloudflare a late read can come back empty).
  const raw = await req.text().catch(() => "");
  let body: { email?: unknown; password?: unknown } = {};
  try {
    body = JSON.parse(raw);
  } catch {}
  if (!sameOrigin(req)) return json({ error: "Bad origin." }, 403);
  const env = await getEnv();
  if (!env.ADMIN_PASSWORD) return json({ error: "Admin password is not set up yet." }, 503);

  // Per-IP lockout after repeated wrong passwords (needs the database; skipped if it is not set up).
  const ip = req.headers.get("cf-connecting-ip") ?? "local";
  const lockKey = `login_fail:${ip}`;
  let fails = { count: 0, until: 0 };
  if (env.DB) {
    try {
      fails = JSON.parse((await getSetting(env.DB, lockKey)) ?? "null") ?? fails;
    } catch {}
    if (fails.until > Date.now()) return json({ error: `Too many attempts. Try again in ${LOCK_MINUTES} minutes.` }, 429);
  }

  const password = typeof body.password === "string" ? body.password : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const wantEmail = (env.ADMIN_EMAIL ?? "").trim().toLowerCase();

  // Check both every time (no early exit) so timing does not reveal which one was wrong.
  const [passOk, emailOk] = await Promise.all([
    passwordMatches(password, env.ADMIN_PASSWORD),
    wantEmail ? passwordMatches(email, wantEmail) : Promise.resolve(true),
  ]);
  if (!(passOk && emailOk)) {
    await new Promise((r) => setTimeout(r, 1000));
    if (env.DB) {
      const count = fails.count + 1;
      const until = count >= MAX_FAILS ? Date.now() + LOCK_MINUTES * 60_000 : 0;
      await setSetting(env.DB, lockKey, JSON.stringify({ count: until ? 0 : count, until })).catch(() => undefined);
    }
    return json({ error: wantEmail ? "Wrong email or password." : "Wrong password.", diag: { raw: raw.length, cl: req.headers.get("content-length"), keys: Object.keys(body ?? {}), got: password.length, want: env.ADMIN_PASSWORD.length } }, 401);
  }

  if (env.DB) await setSetting(env.DB, lockKey, null).catch(() => undefined);
  const session = await createSession(env.ADMIN_PASSWORD);
  (await cookies()).set(SESSION_COOKIE, session.value, {
    httpOnly: true,
    secure: new URL(req.url).protocol === "https:",
    sameSite: "strict",
    path: "/",
    expires: session.expires,
  });
  return json({ ok: true });
}
