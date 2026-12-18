// Shared between the admin UI (client) and the API (server). No server-only imports here.
import { categories, type Category } from "@/data/categories";
import type { DesignItem, Project, VideoItem } from "@/data/work";
import type { Testimonial } from "@/data/testimonials";

export type Kind = "project" | "design" | "video" | "testimonial";
export const kinds: Kind[] = ["project", "design", "video", "testimonial"];

export type EntryData = {
  project: Project;
  design: DesignItem;
  video: VideoItem;
  testimonial: Testimonial;
};

export type Entry<K extends Kind = Kind> = { id: string; kind: K; data: EntryData[K]; sort: number };

/* ---------------- validation ---------------- */

type Result<T> = { ok: true; value: T } | { ok: false; error: string };
const fail = (error: string) => ({ ok: false as const, error });

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const opt = (v: unknown, max = 500) => str(v, max) || undefined;
const list = (v: unknown, max = 20, len = 300) =>
  (Array.isArray(v) ? v : typeof v === "string" ? v.split("\n") : [])
    .map((x) => str(x, len))
    .filter(Boolean)
    .slice(0, max);

/** Only our own uploads (/media/uploads/...) are accepted as image paths. */
export const isMediaPath = (v: unknown): v is string =>
  typeof v === "string" && /^\/media\/uploads\/[A-Za-z0-9._-]+$/.test(v);

const httpUrl = (v: unknown) => {
  const s = str(v, 300);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

export function validate(kind: Kind, raw: Record<string, unknown>): Result<EntryData[Kind]> {
  switch (kind) {
    case "design": {
      const title = str(raw.title, 120);
      const alt = str(raw.alt, 300);
      const width = Math.round(Number(raw.width));
      const height = Math.round(Number(raw.height));
      if (!title) return fail("Title is required.");
      if (!alt) return fail("Image description (alt text) is required.");
      if (!isMediaPath(raw.src)) return fail("Upload an image.");
      if (!(width > 0 && height > 0)) return fail("Image size is missing — upload the image again.");
      return { ok: true, value: { title, alt, src: raw.src, width, height, client: opt(raw.client, 120) } };
    }
    case "video": {
      const title = str(raw.title, 120);
      const provider = raw.provider === "drive" ? "drive" : raw.provider === "youtube" ? "youtube" : null;
      const id = str(raw.id, 100);
      if (!title) return fail("Title is required.");
      if (!provider) return fail("Choose YouTube or Google Drive.");
      if (!/^[A-Za-z0-9_-]{6,100}$/.test(id)) return fail("Paste a valid YouTube or Google Drive link.");
      const thumbnail = isMediaPath(raw.thumbnail) ? raw.thumbnail : undefined;
      if (provider === "drive" && !thumbnail) return fail("Google Drive videos need a thumbnail image.");
      return {
        ok: true,
        value: { title, provider, id, thumbnail, vertical: raw.vertical === true, client: opt(raw.client, 120) },
      };
    }
    case "testimonial": {
      const quote = str(raw.quote, 1200);
      const name = str(raw.name, 100);
      const role = str(raw.role, 100);
      if (!quote || !name || !role) return fail("Quote, name and role are required.");
      return {
        ok: true,
        value: { quote, name, role, company: opt(raw.company, 100), photo: isMediaPath(raw.photo) ? raw.photo : undefined },
      };
    }
    case "project": {
      const title = str(raw.title, 140);
      const summary = str(raw.summary, 400);
      const category = categories.some((c) => c.id === raw.category) ? (raw.category as Category) : null;
      if (!title || !summary) return fail("Title and summary are required.");
      if (!category) return fail("Choose a category.");
      const url = httpUrl(raw.url);
      if (url === null) return fail("Live link must start with https://");
      const slug = slugify(str(raw.slug, 80) || title);
      if (!slug) return fail("Slug is required.");

      const cs = (raw.caseStudy ?? {}) as Record<string, unknown>;
      const problem = str(cs.problem, 1000);
      const approach = list(cs.approach);
      const results = list(cs.results, 10, 200).map((line) => {
        // "27% | Sales uplift" → value + label; plain text → label only
        const [a, b] = line.split("|").map((s) => s.trim());
        return b ? { value: a.slice(0, 20), label: b } : { label: a };
      });
      const caseStudy = problem && approach.length ? { problem, approach, results } : undefined;

      return {
        ok: true,
        value: {
          slug,
          title,
          summary,
          category,
          client: opt(raw.client, 120),
          period: opt(raw.period, 60),
          tags: list(raw.tags, 8, 40),
          url,
          image: isMediaPath(raw.image) ? raw.image : undefined,
          featured: raw.featured === true,
          caseStudy,
        },
      };
    }
  }
}

/** Accepts a full YouTube / Drive link or a bare ID. */
export function parseVideoLink(input: string): { provider: "youtube" | "drive"; id: string } | null {
  const s = input.trim();
  const yt = s.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,20})/);
  if (yt) return { provider: "youtube", id: yt[1] };
  const drive = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]{10,100})/);
  if (drive) return { provider: "drive", id: drive[1] };
  return null;
}
