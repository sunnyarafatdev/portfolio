import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { certifications, education, experience, summary, toolGroups } from "@/data/profile";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";
import Reveal from "@/components/Reveal";
import { getCvUrl } from "@/lib/content";

export const dynamic = "force-dynamic";
import { ArrowRight, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About & CV",
  description:
    "Arafat Sunny's CV — 6+ years in digital marketing and paid media across banking, paints, education and lifestyle brands, plus design, video, web development and SEO.",
  alternates: { canonical: "/about" },
};

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 lg:grid-cols-12 py-12 sm:py-16 border-t border-line scroll-mt-24">
      <h2 id={`${id}-title`} className="lg:col-span-3 font-display font-bold text-2xl tracking-tight">
        {title}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function AboutPage() {
  const cvUrl = await getCvUrl();
  const groups = toolGroups.filter((g) => g.tools.length > 0);

  return (
    <>
      <header className="relative overflow-hidden bg-ink text-white pt-28 sm:pt-36 pb-14 sm:pb-20">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-5 sm:px-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-4">About · CV</p>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight">Arafat Sunny</h1>
            <p className="mt-3 text-lg sm:text-xl text-white/85">{siteConfig.jobTitle}</p>
            <p className="mt-1 text-white/70">{siteConfig.location}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              {cvUrl && (
                <a href={cvUrl} download="arafat-sunny-cv.pdf" className="btn-accent">
                  Download CV (PDF)
                </a>
              )}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={cvUrl ? "btn-ghost-light" : "btn-accent"}
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <Link href="/contact" className="btn-ghost-light">
                Contact
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4">
            <Image
              src="/headshot.jpg"
              alt="Portrait of Arafat Sunny"
              width={320}
              height={320}
              priority
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-64 lg:h-64 lg:ml-auto rounded-3xl object-cover ring-2 ring-white/10"
            />
          </div>
        </div>
      </header>

      <div className="max-w-site mx-auto px-5 sm:px-8 pb-10">
        <Block id="summary" title="Summary">
          <div className="space-y-4 text-lg leading-relaxed text-ink/85 max-w-3xl">
            {summary.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Block>

        <Block id="skills" title="Skills">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id} className={`rounded-xl p-5 ${s.lead ? "bg-ink text-white sm:col-span-2 lg:col-span-1" : "card"}`}>
                <p className="font-display font-semibold">
                  {s.title}
                  {s.lead && (
                    <span className="ml-2 align-middle font-mono text-[10px] uppercase tracking-[0.18em] bg-accent text-ink px-2 py-0.5 rounded-full">
                      Lead
                    </span>
                  )}
                </p>
                <p className={`mt-1 text-sm leading-relaxed ${s.lead ? "text-white/80" : "text-muted"}`}>{s.summary}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="experience" title="Experience">
          <ol className="relative border-l-2 border-line ml-1.5 space-y-10">
            {experience.map((r) => (
              <li key={r.company + r.period} className="relative pl-7">
                <span
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    r.current ? "bg-accent border-ink" : "bg-paper border-brand"
                  }`}
                  aria-hidden="true"
                />
                <Reveal>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display font-semibold text-lg">{r.title}</h3>
                    <p className="font-mono text-xs text-muted whitespace-nowrap">{r.period}</p>
                  </div>
                  <p className="text-sm text-muted mt-0.5">
                    <span className="font-semibold text-ink">{r.company}</span> · {r.companyType}
                    {r.current && (
                      <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-ink">Current</span>
                    )}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm sm:text-base leading-relaxed text-ink/85">
                    {r.achievements.map((a) => (
                      <li key={a} className="flex gap-2.5">
                        <span className="text-brand-strong" aria-hidden="true">—</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="education" title="Education">
          <ul className="grid gap-4 sm:grid-cols-2">
            {education.map((e) => (
              <li key={e.degree} className="card p-6">
                <p className="font-display font-semibold">{e.degree}</p>
                <p className="mt-1 text-sm text-muted">
                  {e.school} · {e.detail}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="certifications" title="Certifications">
          <ul className="grid gap-4 sm:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className="card p-6">
                <p className="font-display font-semibold">{c.name}</p>
                {c.issuer && <p className="mt-1 text-sm text-muted">{c.issuer}</p>}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="tools" title="Tools">
          <dl className="grid gap-6 sm:grid-cols-2">
            {groups.map((g) => (
              <div key={g.discipline}>
                <dt className="eyebrow mb-3">{g.discipline}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.tools.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Block>
      </div>

      <section className="bg-surface border-t border-line">
        <div className="max-w-site mx-auto px-5 sm:px-8 py-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-display font-bold text-2xl sm:text-3xl tracking-tight max-w-xl">
            Need campaigns that are measured, not guessed?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/portfolio" className="btn-ghost-dark">See my work</Link>
            <Link href="/contact" className="btn-dark">
              Get in touch <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
