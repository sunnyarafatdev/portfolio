import type { Category } from "./categories";

/* ------------------------------------------------------------------ */
/*  PROJECTS — marketing, web and SEO work (cards + case studies)      */
/* ------------------------------------------------------------------ */

export type CaseStudy = {
  /** The challenge / brief. */
  problem: string;
  /** What was done. */
  approach: string[];
  /** Measured outcome. Leave empty if there is no verified result. */
  results: { value?: string; label: string }[];
};

export type Project = {
  slug: string;
  title: string;
  client?: string;
  /** Section the project appears in on the Portfolio page. */
  category: Category;
  summary: string;
  tags: string[];
  period?: string;
  /** Live website link. */
  url?: string;
  /** Real screenshot in /public (e.g. "/work/site.jpg"). Leave empty for a text tile. */
  image?: string;
  /** Shown on the home page. */
  featured?: boolean;
  /** Adds a /portfolio/<slug> case study page. */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "testprep-center-meta-lead-generation",
    title: "Meta lead generation for TestPrep Center",
    client: "TestPrep Center",
    category: "marketing",
    summary:
      "Andromeda-based Meta campaign that grew student enrollments by 26% and cut cost per lead by 20%.",
    tags: ["Meta Ads", "Lead generation", "Creative testing"],
    period: "Nov 2024 — Jan 2026",
    featured: true,
    caseStudy: {
      problem:
        "Grow student enrollments across IELTS, SAT, PTE and English programs while bringing down cost per lead and keeping lead quality high.",
      approach: [
        "Ran an Andromeda-based Meta campaign",
        "Used AI-driven bidding and creative testing",
        "Scaled lead generation across IELTS, SAT, PTE, and English programs",
        "Optimized landing pages and ad creatives to lift conversion rates",
      ],
      results: [
        { value: "+26%", label: "Student enrollments" },
        { value: "−20%", label: "Cost per lead, with better lead quality" },
      ],
    },
  },
  {
    slug: "metaconnect-agency-campaigns",
    title: "Multi-industry campaigns at MetaConnect",
    client: "MetaConnect Ltd. (agency)",
    category: "marketing",
    summary:
      "Agency-side campaigns for banking, paints, education and lifestyle brands — 27% sales uplift for clients.",
    tags: ["Paid social", "Branding", "Recruitment"],
    period: "May 2021 — Oct 2024",
    featured: true,
    caseStudy: {
      problem:
        "Deliver measurable growth — sales, leads, traffic and hiring — for agency clients across banking, paints, education and lifestyle.",
      approach: [
        "Planned and ran digital marketing and branding campaigns across multiple industries",
        "Ran targeted lead campaigns for UBL",
        "Ran social media recruitment campaigns",
        "Created 500+ ad creatives and content pieces",
      ],
      results: [
        { value: "27%", label: "Sales uplift for clients" },
        { value: "52%", label: "Higher engagement for lifestyle brands" },
        { value: "23%", label: "Better lead conversion for UBL" },
        { value: "35%", label: "Traffic growth for banking & paint clients" },
        { value: "300+", label: "Hires from social recruitment campaigns" },
      ],
    },
  },
  {
    slug: "cloud-bridge-isc",
    title: "Cloud Bridge ISC",
    client: "Cloud Bridge ISC",
    category: "marketing",
    summary:
      "Current role at this study abroad consultancy — running paid campaigns, conversion tracking, and website improvements.",
    tags: ["Paid Media", "Meta", "Google Ads"],
    period: "2026",
    url: "https://cloudbridge.info",
    image: "/work/cloudbridge.jpg",
  },
  {
    slug: "woocommerce-purchase-tracking-fix",
    title: "WooCommerce purchase tracking fix",
    client: "Digital product store",
    category: "marketing",
    summary:
      "Diagnosed and fixed inaccurate Facebook Purchase event tracking on a WooCommerce course store.",
    tags: ["Meta Pixel", "WordPress", "CartFlows"],
    caseStudy: {
      problem:
        "Facebook Purchase events on a WooCommerce digital course store were being tracked inaccurately.",
      approach: [
        "Diagnosed where the Purchase event tracking was going wrong",
        "Fixed the Facebook Purchase event setup on the store",
      ],
      results: [{ label: "Facebook Purchase event tracking fixed" }],
    },
  },
  {
    slug: "comfortcoresupply",
    title: "comfortcoresupply.com",
    client: "USA client",
    category: "web",
    summary:
      "Shopify theme customization plus a full Meta Pixel and server-side conversion tracking (CAPI) setup.",
    tags: ["Shopify", "Meta Pixel", "CAPI"],
    period: "2025",
    url: "https://comfortcoresupply.com",
  },
  {
    slug: "lcbs-dhaka-website",
    title: "LCBS Dhaka office website",
    client: "LCBS Dhaka Ltd.",
    category: "web",
    summary: "My first office project — WordPress customization for LCBS Dhaka's office website.",
    tags: ["WordPress"],
    period: "2020",
    url: "https://lcbsdhaka.com",
  },
  {
    slug: "calculatorboss",
    title: "calculatorboss.com",
    client: "Own project",
    category: "seo",
    summary: "190+ free calculators, built and ranked from zero with full technical and on-page SEO.",
    tags: ["Technical SEO", "On-page SEO", "Web build"],
    period: "2026",
    url: "https://calculatorboss.com",
    image: "/work/calculatorboss.jpg",
    featured: true,
    caseStudy: {
      problem: "Build a free-calculator website and grow it from zero search visibility.",
      approach: [
        "Built 190+ free calculators",
        "Applied full technical SEO",
        "Applied full on-page SEO",
      ],
      results: [
        { value: "190+", label: "Calculators built" },
        { label: "Ranked from zero" },
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/*  GRAPHICS DESIGN — image gallery (section hidden while empty)       */
/* ------------------------------------------------------------------ */

export type DesignItem = {
  /** Image in /public, e.g. "/designs/eid-campaign.jpg" */
  src: string;
  /** Describe what the image shows (for screen readers + SEO). */
  alt: string;
  title: string;
  client?: string;
  /** Pixel size of the image file (keeps the grid from jumping). */
  width: number;
  height: number;
};

export const designs: DesignItem[] = [];

/* ------------------------------------------------------------------ */
/*  VIDEO — thumbnail grid, plays on click (section hidden while empty) */
/* ------------------------------------------------------------------ */

export type VideoItem = {
  title: string;
  client?: string;
  provider: "youtube" | "drive";
  /**
   * YouTube: the video ID (the part after "v=" or "youtu.be/").
   * Google Drive: the file ID (the part between "/d/" and "/view"); set sharing to "Anyone with the link".
   */
  id: string;
  /** Optional custom thumbnail in /public. Required for Drive videos. */
  thumbnail?: string;
  /** Vertical (9:16) videos like Reels / TikTok. */
  vertical?: boolean;
};

export const videos: VideoItem[] = [];

/* ------------------------------------------------------------------ */

export const caseStudies = projects.filter((p) => p.caseStudy);
export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
