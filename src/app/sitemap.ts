import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { caseStudies } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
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
