// Public content = items in src/data/*.ts + items added in the admin panel (D1).
// If the database is not set up (or fails), the site falls back to the files alone.
import { designs as fileDesigns, projects as fileProjects, videos as fileVideos } from "@/data/work";
import { testimonials as fileTestimonials } from "@/data/testimonials";
import { siteConfig } from "./site";
import { getEnv } from "./cf";
import { getSetting, listEntries } from "./db";
import type { Kind, EntryData } from "./entries";

async function fromDb<K extends Kind>(kind: K): Promise<EntryData[K][]> {
  const { DB } = await getEnv();
  if (!DB) return [];
  try {
    return (await listEntries(DB, kind)).map((e) => e.data);
  } catch (err) {
    console.error(`content: could not read ${kind} entries`, err);
    return [];
  }
}

export async function getProjects() {
  const db = await fromDb("project");
  // Admin entries come first; a slug already used in the files wins.
  const taken = new Set(fileProjects.map((p) => p.slug));
  return [...db.filter((p) => !taken.has(p.slug)), ...fileProjects];
}

export const getDesigns = async () => [...(await fromDb("design")), ...fileDesigns];
export const getVideos = async () => [...(await fromDb("video")), ...fileVideos];
export const getTestimonials = async () => [...(await fromDb("testimonial")), ...fileTestimonials];

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** CV link: uploaded in admin, else public/cv/arafat-sunny-cv.pdf if present, else null (button hidden). */
export async function getCvUrl(): Promise<string | null> {
  const { DB } = await getEnv();
  if (DB) {
    try {
      const v = await getSetting(DB, "cv");
      if (v) return v;
    } catch (err) {
      console.error("content: could not read CV setting", err);
    }
  }
  return siteConfig.cvAvailable ? siteConfig.cvPath : null;
}
