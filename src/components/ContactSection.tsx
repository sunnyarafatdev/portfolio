import { siteConfig } from "@/lib/site";
import ContactForm from "./ContactForm";
import { LinkedInIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const H = asPage ? "h1" : "h2";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`relative overflow-hidden bg-ink text-white ${asPage ? "pt-32 pb-20 sm:pt-40 sm:pb-28" : "py-20 sm:py-28"}`}
    >
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="relative max-w-site mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-3">Contact</p>
          <H id="contact-title" className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-balance">
            Let&apos;s grow your brand.
          </H>
          <p className="mt-5 text-white/80 leading-relaxed max-w-md">
            Open to digital marketing roles, freelance projects and collaborations. The fastest way to reach me is
            WhatsApp — or send a message and I&apos;ll reply by email.
          </p>

          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-accent mt-8">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>

          <ul className="mt-10 space-y-4 text-sm">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 text-white/90 hover:text-accent">
                <MailIcon /> {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-3 text-white/90 hover:text-accent">
                <PhoneIcon /> {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white/90 hover:text-accent"
              >
                <LinkedInIcon /> linkedin.com/in/arafatsunny
              </a>
            </li>
            <li className="text-white/70 pl-8">{siteConfig.location}</li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
