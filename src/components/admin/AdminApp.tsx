"use client";

import { useState } from "react";
import { categories, categoryLabel } from "@/data/categories";
import type { Entry, Kind } from "@/lib/entries";
import { parseVideoLink, slugify } from "@/lib/entries";
import { api } from "./api";
import Uploader from "./Uploader";

type Form = Record<string, unknown>;

const tabs: { kind: Kind | "cv"; label: string; hint: string }[] = [
  { kind: "design", label: "Designs", hint: "Images for the Graphics Design gallery on the Portfolio page." },
  { kind: "video", label: "Videos", hint: "YouTube or Google Drive videos for the Video section." },
  { kind: "project", label: "Projects", hint: "Marketing, web or SEO work. Add a case study to get its own page." },
  { kind: "testimonial", label: "Testimonials", hint: "Shown on the home page once at least one exists." },
  { kind: "cv", label: "CV", hint: "The PDF behind the “Download CV” button on the About page." },
];

const input =
  "w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Field({ label, children, required, help }: { label: string; children: React.ReactNode; required?: boolean; help?: string }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5">
        {label} {required && <span className="text-rose-700">*</span>}
      </span>
      {children}
      {help && <span className="block mt-1 text-xs text-muted">{help}</span>}
    </label>
  );
}

const s = (v: unknown) => (typeof v === "string" ? v : "");

/** Entry data → editable form values (lists become multi-line text). */
function toForm(kind: Kind, data: Record<string, unknown> | undefined): Form {
  if (!data) return kind === "project" ? { category: "marketing" } : kind === "video" ? {} : {};
  if (kind === "project") {
    const cs = (data.caseStudy ?? {}) as { problem?: string; approach?: string[]; results?: { value?: string; label: string }[] };
    return {
      ...data,
      tags: ((data.tags as string[]) ?? []).join(", "),
      problem: cs.problem ?? "",
      approach: (cs.approach ?? []).join("\n"),
      results: (cs.results ?? []).map((r) => (r.value ? `${r.value} | ${r.label}` : r.label)).join("\n"),
    };
  }
  if (kind === "video") {
    const link = data.provider === "drive" ? `https://drive.google.com/file/d/${data.id}/view` : `https://youtu.be/${data.id}`;
    return { ...data, link };
  }
  return { ...data };
}

/** Form values → the shape the API validates. */
function fromForm(kind: Kind, f: Form): Form {
  if (kind === "project") {
    return {
      ...f,
      tags: s(f.tags).split(",").map((t) => t.trim()).filter(Boolean),
      caseStudy: { problem: f.problem, approach: f.approach, results: f.results },
    };
  }
  if (kind === "video") {
    const parsed = parseVideoLink(s(f.link));
    return { ...f, provider: parsed?.provider, id: parsed?.id };
  }
  return f;
}

function titleOf(e: Entry) {
  const d = e.data as unknown as Record<string, unknown>;
  return s(d.title) || s(d.name) || "Untitled";
}
function thumbOf(e: Entry) {
  const d = e.data as unknown as Record<string, unknown>;
  if (e.kind === "video" && !d.thumbnail && d.provider === "youtube") return `https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`;
  return s(d.src) || s(d.image) || s(d.thumbnail) || s(d.photo);
}
function subOf(e: Entry) {
  const d = e.data as unknown as Record<string, unknown>;
  if (e.kind === "project") return `${categoryLabel(d.category as never)}${d.caseStudy ? " · case study" : ""}${d.featured ? " · featured" : ""}`;
  if (e.kind === "testimonial") return [d.role, d.company].filter(Boolean).join(", ");
  return s(d.client);
}

function EntryForm({ kind, initial, onCancel, onSaved }: { kind: Kind; initial?: Entry; onCancel: () => void; onSaved: (e: Entry) => void }) {
  const [f, setF] = useState<Form>(() => toForm(kind, initial?.data as unknown as Record<string, unknown>));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k: string, v: unknown) => setF((p) => ({ ...p, [k]: v }));
  const text = (k: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input value={s(f[k])} onChange={(e) => set(k, e.target.value)} className={input} {...props} />
  );
  const area = (k: string, rows = 3, placeholder?: string) => (
    <textarea value={s(f[k])} onChange={(e) => set(k, e.target.value)} rows={rows} placeholder={placeholder} className={`${input} resize-y`} />
  );

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = fromForm(kind, f);
      const res = initial
        ? await api<{ id: string; data: Entry["data"] }>(`/api/admin/entries/${initial.id}`, { method: "PUT", body: JSON.stringify({ data }) })
        : await api<{ id: string; data: Entry["data"] }>("/api/admin/entries", { method: "POST", body: JSON.stringify({ kind, data }) });
      onSaved({ id: res.id, kind, data: res.data, sort: initial?.sort ?? Number.MAX_SAFE_INTEGER });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="card p-6 sm:p-8 space-y-5">
      <h3 className="font-display font-bold text-lg">{initial ? "Edit" : "Add new"}</h3>

      {kind === "design" && (
        <>
          <Uploader
            label="Image"
            required
            value={s(f.src)}
            onChange={(u) => setF((p) => ({ ...p, src: u?.url, width: u?.width, height: u?.height }))}
          />
          <Field label="Title" required>{text("title", { maxLength: 120 })}</Field>
          <Field label="Image description (for blind visitors & Google)" required help="Describe what the image shows, e.g. “Eid sale Facebook ad for a paint brand”.">
            {text("alt", { maxLength: 300 })}
          </Field>
          <Field label="Client / brand">{text("client", { maxLength: 120 })}</Field>
        </>
      )}

      {kind === "video" && (
        <>
          <Field label="YouTube or Google Drive link" required help="Drive videos must be shared as “Anyone with the link”.">
            {text("link", { placeholder: "https://youtu.be/… or https://drive.google.com/file/d/…/view" })}
          </Field>
          <Field label="Title" required>{text("title", { maxLength: 120 })}</Field>
          <Field label="Client / brand">{text("client", { maxLength: 120 })}</Field>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={f.vertical === true} onChange={(e) => set("vertical", e.target.checked)} />
            Vertical video (Reels / Shorts format)
          </label>
          <Uploader label="Thumbnail (required for Google Drive)" value={s(f.thumbnail)} onChange={(u) => set("thumbnail", u?.url)} />
        </>
      )}

      {kind === "testimonial" && (
        <>
          <Field label="Quote" required>{area("quote", 4)}</Field>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Name" required>{text("name", { maxLength: 100 })}</Field>
            <Field label="Role" required>{text("role", { maxLength: 100 })}</Field>
            <Field label="Company">{text("company", { maxLength: 100 })}</Field>
          </div>
          <Uploader label="Photo" value={s(f.photo)} onChange={(u) => set("photo", u?.url)} />
        </>
      )}

      {kind === "project" && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Title" required>
              <input
                value={s(f.title)}
                maxLength={140}
                onChange={(e) => setF((p) => ({ ...p, title: e.target.value, ...(initial ? {} : { slug: slugify(e.target.value) }) }))}
                className={input}
              />
            </Field>
            <Field label="Web address" help={`arafatsunny.com/portfolio/${s(f.slug) || "…"} (only used with a case study)`}>
              {text("slug", { maxLength: 80 })}
            </Field>
            <Field label="Category" required>
              <select value={s(f.category)} onChange={(e) => set("category", e.target.value)} className={input}>
                {categories
                  .filter((c) => c.id !== "design" && c.id !== "video")
                  .map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
              </select>
            </Field>
            <Field label="Client">{text("client", { maxLength: 120 })}</Field>
            <Field label="When" help="e.g. 2025 or Jan — Mar 2025">{text("period", { maxLength: 60 })}</Field>
            <Field label="Live link">{text("url", { placeholder: "https://…" })}</Field>
          </div>
          <Field label="Short summary" required>{area("summary", 2)}</Field>
          <Field label="Tags" help="Comma separated, e.g. Meta Ads, Lead generation">{text("tags")}</Field>
          <Uploader label="Screenshot" value={s(f.image)} onChange={(u) => set("image", u?.url)} />
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={f.featured === true} onChange={(e) => set("featured", e.target.checked)} />
            Show on the home page
          </label>

          <fieldset className="rounded-xl border border-line p-5 space-y-4">
            <legend className="px-2 text-sm font-semibold">Case study (optional — fill problem and what you did to create the page)</legend>
            <Field label="The problem">{area("problem", 3)}</Field>
            <Field label="What I did" help="One point per line.">{area("approach", 4)}</Field>
            <Field label="The result" help="One per line. Use “number | label” for a big number, e.g. “27% | Sales uplift”.">
              {area("results", 3)}
            </Field>
          </fieldset>
        </>
      )}

      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={busy} className="btn-dark disabled:opacity-60">
          {busy ? "Saving…" : "Save"}
        </button>
        <button type="button" onClick={onCancel} className="btn-ghost-dark">Cancel</button>
      </div>
    </form>
  );
}

function CvPanel({ cv, setCv }: { cv: string | null; setCv: (v: string | null) => void }) {
  const [error, setError] = useState("");
  const save = async (url: string | null) => {
    setError("");
    try {
      await api("/api/admin/cv", { method: "PUT", body: JSON.stringify({ url }) });
      setCv(url);
    } catch (err) {
      setError((err as Error).message);
    }
  };
  return (
    <div className="card p-6 sm:p-8 space-y-4">
      <p className="text-sm">{cv ? "The Download CV button is live on the About page." : "No CV uploaded — the Download CV button is hidden."}</p>
      <Uploader label={cv ? "Replace CV (PDF)" : "Upload CV (PDF)"} accept="pdf" value={cv ?? undefined} onChange={(u) => u && save(u.url)} />
      {cv && (
        <button type="button" onClick={() => confirm("Remove the CV from the site?") && save(null)} className="text-sm text-rose-700 underline">
          Remove CV
        </button>
      )}
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
    </div>
  );
}

export default function AdminApp({ initialEntries, initialCv }: { initialEntries: Entry[]; initialCv: string | null }) {
  const [entries, setEntries] = useState(initialEntries);
  const [cv, setCv] = useState(initialCv);
  const [tab, setTab] = useState<Kind | "cv">("design");
  const [editing, setEditing] = useState<Entry | "new" | null>(null);
  const [notice, setNotice] = useState("");

  const current = tabs.find((t) => t.kind === tab)!;
  const items = tab === "cv" ? [] : entries.filter((e) => e.kind === tab).sort((a, b) => a.sort - b.sort);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 4000);
  };

  async function remove(e: Entry) {
    if (!confirm(`Delete “${titleOf(e)}”? This removes it from the website.`)) return;
    try {
      await api(`/api/admin/entries/${e.id}`, { method: "DELETE" });
      setEntries((p) => p.filter((x) => x.id !== e.id));
      flash("Deleted.");
    } catch (err) {
      alert((err as Error).message);
    }
  }

  async function move(i: number, dir: -1 | 1) {
    const order = [...items];
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    const ids = order.map((e) => e.id);
    setEntries((p) => p.map((e) => (ids.includes(e.id) ? { ...e, sort: ids.indexOf(e.id) + 1 } : e)));
    try {
      await api("/api/admin/reorder", { method: "POST", body: JSON.stringify({ kind: tab, ids }) });
    } catch (err) {
      alert((err as Error).message);
    }
  }

  async function logout() {
    await api("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    window.location.reload();
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="font-display font-bold text-3xl tracking-tight">Website content</h1>
        <button type="button" onClick={logout} className="text-sm font-semibold text-muted hover:text-ink">Sign out</button>
      </div>

      <div role="tablist" aria-label="Content type" className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((t) => {
          const count = t.kind === "cv" ? (cv ? 1 : 0) : entries.filter((e) => e.kind === t.kind).length;
          return (
            <button
              key={t.kind}
              role="tab"
              aria-selected={tab === t.kind}
              onClick={() => {
                setTab(t.kind);
                setEditing(null);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold border ${
                tab === t.kind ? "bg-ink text-white border-ink" : "bg-surface border-line hover:border-ink"
              }`}
            >
              {t.label} <span className="opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-muted">{current.hint} Changes go live immediately.</p>
      <p aria-live="polite" className="mt-2 text-sm font-semibold text-emerald-700 min-h-[1.25rem]">{notice}</p>

      <div className="mt-4">
        {tab === "cv" ? (
          <CvPanel cv={cv} setCv={setCv} />
        ) : editing ? (
          <EntryForm
            key={editing === "new" ? "new" : editing.id}
            kind={tab}
            initial={editing === "new" ? undefined : editing}
            onCancel={() => setEditing(null)}
            onSaved={(saved) => {
              setEntries((p) => (p.some((e) => e.id === saved.id) ? p.map((e) => (e.id === saved.id ? saved : e)) : [...p, saved]));
              setEditing(null);
              flash("Saved — it is live on the website now.");
            }}
          />
        ) : (
          <>
            <button type="button" onClick={() => setEditing("new")} className="btn-accent">
              + Add {current.label.toLowerCase().replace(/s$/, "")}
            </button>
            {items.length === 0 ? (
              <p className="mt-6 card p-6 text-sm text-muted">Nothing here yet. This section stays hidden on the website until you add something.</p>
            ) : (
              <ul className="mt-6 card divide-y divide-line">
                {items.map((e, i) => {
                  const thumb = thumbOf(e);
                  return (
                    <li key={e.id} className="flex items-center gap-4 p-4">
                      {thumb ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thumb} alt="" className="w-14 h-14 rounded-lg object-cover bg-paper shrink-0" />
                      ) : (
                        <span className="w-14 h-14 rounded-lg bg-paper shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold truncate">{titleOf(e)}</p>
                        <p className="text-sm text-muted truncate">{subOf(e)}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="p-2 rounded-lg hover:bg-paper disabled:opacity-30">↑</button>
                        <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down" className="p-2 rounded-lg hover:bg-paper disabled:opacity-30">↓</button>
                        <button type="button" onClick={() => setEditing(e)} className="px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-paper">Edit</button>
                        <button type="button" onClick={() => remove(e)} className="px-3 py-1.5 rounded-lg text-sm font-semibold text-rose-700 hover:bg-rose-50">Delete</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            {tab === "project" && (
              <p className="mt-4 text-xs text-muted">Projects already written in the code (src/data/work.ts) also show on the site; they are not listed here.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
