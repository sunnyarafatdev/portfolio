import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Arafat Sunny — digital marketing, paid media, design, video, web development and SEO. WhatsApp, email or the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactSection asPage />;
}
