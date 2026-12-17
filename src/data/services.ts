import type { Category } from "./categories";

export type Service = {
  id: Category;
  title: string;
  summary: string;
  points: string[];
  /** The lead skill gets the large card and the "Lead skill" badge. */
  lead?: boolean;
};

export const services: Service[] = [
  {
    id: "marketing",
    lead: true,
    title: "Digital Marketing & Paid Media",
    summary:
      "Full-funnel paid campaigns that perform — with the conversion tracking to prove what's working.",
    points: [
      "Paid campaigns across Meta, Google Ads (PPC), TikTok, LinkedIn, X, and Pinterest",
      "Conversion tracking: Meta Pixel and Conversions API (CAPI)",
      "Server-side tracking via GTM",
      "Audience testing and budget optimization",
    ],
  },
  {
    id: "design",
    title: "Graphics Design",
    summary: "Ad creatives and social content made for performance, not just looks.",
    points: [
      "500+ ad creatives and content pieces delivered",
      "Creative testing to find what converts",
    ],
  },
  {
    id: "video",
    title: "Video Editing",
    summary: "Short-form video for ads and social media.",
    points: ["Video ad creatives for paid campaigns", "Edits for Reels, TikTok and YouTube"],
  },
  {
    id: "web",
    title: "Web Development",
    summary: "Fast sites and stores built around conversion — the page the ad lands on.",
    points: [
      "React/Next.js and Tailwind builds, plus static sites",
      "Shopify theme customization and WordPress/WooCommerce stores",
      "Site speed and conversion-focused UX fixes",
    ],
  },
  {
    id: "seo",
    title: "SEO",
    summary: "On-page, technical and off-page SEO that compounds over time.",
    points: [
      "Keyword-mapped content, meta tags, JSON-LD",
      "Core Web Vitals, crawlability, sitemaps, canonicals",
      "Link-building, Search Console & Bing Webmaster Tools",
    ],
  },
];
