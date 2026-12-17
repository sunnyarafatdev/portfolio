export const siteConfig = {
  name: "Arafat Sunny",
  title: "Arafat Sunny — Digital Marketing Specialist | Dhaka",
  description:
    "Arafat Sunny — Digital Marketing Specialist & Paid Media Buyer based in Dhaka, Bangladesh. Meta, Google, TikTok, LinkedIn, X & Pinterest Ads, conversion tracking, SEO, and web development.",
  url: "https://arafatsunny.com",
  email: "contact@arafatsunny.com",
  phone: "+8801609000914",
  /** WhatsApp chat link built from the phone number above (digits only). */
  whatsapp: "https://wa.me/8801609000914",
  linkedin: "https://www.linkedin.com/in/arafatsunny",
  location: "Mohammadpur, Dhaka-1207, Bangladesh",
  jobTitle: "Digital Marketing Specialist & Paid Media Buyer",
  employer: "Cloud Bridge ISC",
  sameAs: ["https://www.linkedin.com/in/arafatsunny"],
  /**
   * CV download. Put the PDF at public/cv/arafat-sunny-cv.pdf and the
   * "Download CV" button appears automatically on the next build.
   */
  cvPath: "/cv/arafat-sunny-cv.pdf",
  cvAvailable: process.env.NEXT_PUBLIC_CV_AVAILABLE === "1",
  /** Google Tag Manager container ID (e.g. GTM-XXXXXXX). Empty = GTM off. */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
};
