import Link from "next/link";
import { getEnv } from "@/lib/cf";
import { isAdmin } from "@/lib/auth";
import { getSetting, listEntries } from "@/lib/db";
import LoginForm from "@/components/admin/LoginForm";
import AdminApp from "@/components/admin/AdminApp";

export const dynamic = "force-dynamic";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="flex items-center justify-between mb-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-ink text-accent font-display font-extrabold text-sm">
            AS
          </span>
          <span className="font-display font-bold">Admin</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-brand-strong hover:underline">
          View site →
        </Link>
      </div>
      {children}
    </div>
  );
}

export default async function AdminPage() {
  const env = await getEnv();
  const missing = [
    !env.DB && "Database (D1 binding named DB)",
    !env.ADMIN_PASSWORD && "Admin password (secret named ADMIN_PASSWORD)",
    !env.MEDIA && "File storage (R2 binding named MEDIA) — needed for uploads only",
  ].filter(Boolean) as string[];
  const blocking = !env.DB || !env.ADMIN_PASSWORD;

  if (blocking) {
    return (
      <Shell>
        <div className="card p-7 sm:p-9 max-w-2xl">
          <h1 className="font-display font-bold text-2xl">Admin panel setup is not finished</h1>
          <p className="mt-3 text-muted">The public website works normally. These are still missing on Cloudflare:</p>
          <ul className="mt-5 space-y-2">
            {missing.map((m) => (
              <li key={m} className="flex gap-2.5">
                <span className="text-rose-700 font-bold" aria-hidden="true">✕</span>
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">Setup steps are in the repository README, under “Admin panel”.</p>
        </div>
      </Shell>
    );
  }

  if (!(await isAdmin())) {
    return (
      <Shell>
        <LoginForm />
      </Shell>
    );
  }

  const [entries, cv] = await Promise.all([listEntries(env.DB!), getSetting(env.DB!, "cv")]);
  return (
    <Shell>
      {!env.MEDIA && (
        <p role="status" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          File storage (R2) is not set up yet, so image and PDF uploads will fail. Text items, YouTube videos and projects
          without screenshots work now.
        </p>
      )}
      <AdminApp initialEntries={entries} initialCv={cv} />
    </Shell>
  );
}
