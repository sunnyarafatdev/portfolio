import Link from "next/link";
import { siteConfig } from "@/lib/site";
import Logo from "./Logo";
import { LinkedInIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-site mx-auto px-5 sm:px-8 py-12 grid gap-8 md:grid-cols-3 md:items-center">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-white/70 max-w-xs">
            Digital marketing · Graphics design · Video editing · Web development · SEO
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80 md:justify-center">
          <li><Link href="/#services" className="hover:text-accent">Services</Link></li>
          <li><Link href="/portfolio" className="hover:text-accent">Portfolio</Link></li>
          <li><Link href="/about" className="hover:text-accent">About</Link></li>
          <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
        </ul>

        <div className="flex items-center gap-5 text-white/80 md:justify-end">
          <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="hover:text-accent transition-colors">
            <MailIcon />
          </a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-accent transition-colors">
            <WhatsAppIcon />
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <LinkedInIcon />
          </a>
          <a href={`tel:${siteConfig.phone}`} aria-label="Phone" className="hover:text-accent transition-colors">
            <PhoneIcon />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-site mx-auto px-5 sm:px-8 py-5 text-xs text-white/60">
          © {new Date().getFullYear()} Arafat Sunny. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
