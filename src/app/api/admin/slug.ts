import type { D1Database } from "@/lib/cf";
import { listEntries } from "@/lib/db";
import { projects } from "@/data/work";

/** True if a project slug is already used by a file project or another admin project. */
export async function slugTaken(db: D1Database, slug: string, exceptId?: string) {
  if (projects.some((p) => p.slug === slug)) return true;
  return (await listEntries(db, "project")).some((e) => e.data.slug === slug && e.id !== exceptId);
}
