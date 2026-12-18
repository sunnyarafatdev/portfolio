import { cookies } from "next/headers";
import { getEnv } from "@/lib/cf";
import { SESSION_COOKIE, createSession, json, passwordMatches, sameOrigin } from "@/lib/auth";
import { getSetting, setSetting } from "@/lib/db";

const MAX_FAILS = 8;
const LOCK_MINUTES = 15;

export async function POST(req: Request) {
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

  const body = (await req.json().catch(() => ({}))) as { password?: unknown };
  const password = typeof body.password === "string" ? body.password : "";

  if (!(await passwordMatches(password, env.ADMIN_PASSWORD))) {
    await new Promise((r) => setTimeout(r, 1000));
    if (env.DB) {
      const count = fails.count + 1;
      const until = count >= MAX_FAILS ? Date.now() + LOCK_MINUTES * 60_000 : 0;
      await setSetting(env.DB, lockKey, JSON.stringify({ count: until ? 0 : count, until })).catch(() => undefined);
    }
    return json({ error: "Wrong password." }, 401);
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
