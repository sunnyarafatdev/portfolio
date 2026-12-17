// Everything on the About page (and the home snapshot) comes from here.

export type Stat = { value: string; label: string };

/** Headline numbers shown near the top of the home page. */
export const stats: Stat[] = [
  { value: "6+", label: "Years in digital marketing" },
  { value: "27%", label: "Sales uplift for agency clients" },
  { value: "26%", label: "More enrollments from one Meta campaign" },
  { value: "20%", label: "Lower cost per lead" },
  { value: "500+", label: "Ad creatives & content pieces" },
];

export const summary: string[] = [
  "I'm Arafat Sunny, a Digital Marketing Specialist and Paid Media Buyer based in Dhaka, Bangladesh, with 6+ years driving scalable growth across banking, paints, education, and lifestyle brands. I currently work with Cloud Bridge ISC, a study abroad consultancy, since February 2026.",
  "My core work is planning and running full-funnel paid campaigns — Meta, Google, TikTok — and proving results through proper conversion tracking (Pixel, CAPI, GTM, GA4). Alongside that, I build and ship independent web projects, from static SEO-driven sites to Shopify and WordPress stores.",
  "That combination is rare: most marketers can't code, and most developers don't think about search intent or ad tracking. I understand both sides of a campaign — the ad and the page it lands on — which is how I've driven results like a 27% sales uplift for agency clients and a 26% enrollment increase through a single campaign.",
];

export type Role = {
  title: string;
  company: string;
  companyType: string;
  period: string;
  current?: boolean;
  achievements: string[];
};

export const experience: Role[] = [
  {
    title: "Sr. Executive, Digital Marketing & Paid Media Buyer",
    company: "Cloud Bridge ISC",
    companyType: "Educational Consultant",
    period: "Feb 2026 — Present",
    current: true,
    achievements: [
      "Plan and manage paid media campaigns on Meta (Facebook, Instagram) and Google Ads for student lead generation",
      "Optimize campaign targeting, creatives, and bidding to reduce cost-per-lead (CPL)",
      "Collaborate with admission teams to improve lead-to-enrollment conversion",
      "Track performance through analytics and reporting dashboards to continuously improve ROI",
    ],
  },
  {
    title: "Digital Marketing Specialist",
    company: "TestPrep Center",
    companyType: "Educational Institution",
    period: "Nov 2024 — Jan 2026",
    achievements: [
      "Increased student enrollments by 26% through an Andromeda-based Meta campaign",
      "Reduced CPL by 20% while improving lead quality using AI-driven bidding and creative testing",
      "Scaled lead generation across IELTS, SAT, PTE, and English programs",
      "Strengthened brand authority and conversion rates via optimized landing pages and ad creatives",
    ],
  },
  {
    title: "Sr. Executive, Digital Marketing & Branding",
    company: "MetaConnect Ltd.",
    companyType: "Advertising & Marketing Agency",
    period: "May 2021 — Oct 2024",
    achievements: [
      "Drove a 27% sales uplift for clients across multiple industries (banking, paints, education, lifestyle)",
      "Increased campaign engagement rates by 52% for lifestyle brand clients",
      "Improved lead conversion rates by 23% through targeted campaigns for UBL",
      "Generated 300+ successful hires via social media recruitment campaigns",
      "Delivered 35% traffic growth for banking and paint sector clients",
      "Created 500+ high-performing ad creatives and content pieces",
    ],
  },
  {
    title: "Executive, Digital Marketing & Sales",
    company: "LCBS Dhaka Ltd.",
    companyType: "Chartered University",
    period: "Mar 2020 — Apr 2021",
    achievements: [
      "Developed and managed multi-channel digital marketing campaigns for student recruitment",
      "Increased student inquiries through targeted social media campaigns",
      "Improved website engagement via optimized content and design updates",
      "Boosted enrollment rates through digital sales and conversion strategies",
    ],
  },
];

export type Education = { degree: string; school: string; detail: string };

export const education: Education[] = [
  {
    degree: "BSc in Computer Science & Engineering",
    school: "Bangladesh University",
    detail: "Enrolled",
  },
  {
    degree: "Diploma in Computer Technology",
    school: "AITVET",
    detail: "3.50/4.00 · 2022",
  },
];

export type Certification = { name: string; issuer?: string };

export const certifications: Certification[] = [
  { name: "Google Digital Garage" },
  { name: "DV360", issuer: "Google Digital Academy" },
  { name: "Meta Social Media Marketing Blueprint" },
];

/**
 * Tools grouped by discipline. A group with no tools is hidden,
 * so add your design / video tools here when you want them shown.
 */
export const toolGroups: { discipline: string; tools: string[] }[] = [
  {
    discipline: "Paid media",
    tools: [
      "Meta Ads (Advantage+, Andromeda)",
      "Google Ads (PPC)",
      "TikTok Ads",
      "LinkedIn Ads",
      "X Ads",
      "Pinterest Ads",
    ],
  },
  {
    discipline: "Tracking & analytics",
    tools: ["Meta Pixel", "Conversions API (CAPI)", "Google Tag Manager (server-side)", "GA4"],
  },
  {
    discipline: "SEO",
    tools: ["Google Search Console", "Bing Webmaster Tools", "JSON-LD structured data"],
  },
  {
    discipline: "Web development",
    tools: ["React", "Next.js", "Tailwind CSS", "WordPress", "WooCommerce", "CartFlows", "Shopify"],
  },
  { discipline: "Graphics design", tools: [] },
  { discipline: "Video editing", tools: [] },
];
