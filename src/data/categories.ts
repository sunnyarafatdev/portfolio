export type Category = "marketing" | "design" | "video" | "web" | "seo";

/** Order here = order of filters and sections on the Portfolio page. */
export const categories: { id: Category; label: string; short: string }[] = [
  { id: "marketing", label: "Digital Marketing", short: "Marketing" },
  { id: "design", label: "Graphics Design", short: "Graphics Design" },
  { id: "video", label: "Video Editing", short: "Video" },
  { id: "web", label: "Web Development", short: "Web" },
  { id: "seo", label: "SEO", short: "SEO" },
];

export const categoryLabel = (id: Category) =>
  categories.find((c) => c.id === id)?.label ?? id;
