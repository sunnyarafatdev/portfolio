import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const caseStudies = (await getProjects()).filter((p) => p.caseStudy);
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("", 1),
    page("/portfolio", 0.9),
    page("/about", 0.8),
    page("/contact", 0.7),
    ...caseStudies.map((p) => page(`/portfolio/${p.slug}`, 0.6)),
  ];
}
