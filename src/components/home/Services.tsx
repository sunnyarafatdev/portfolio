import Link from "next/link";
import { services } from "@/data/services";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I do"
          title={<span id="services-title">Five skills, one growth partner</span>}
          intro="Digital marketing is my core skill. Graphics design, video editing, web development and SEO support it."
        />

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.04} className={s.lead ? "md:col-span-2" : ""}>
              <article
                className={`h-full rounded-2xl p-6 sm:p-7 ${
                  s.lead ? "bg-ink text-white" : "card"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-sm ${s.lead ? "text-accent" : "text-brand-strong"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.lead && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] bg-accent text-ink px-2.5 py-1 rounded-full">
                      Lead skill
                    </span>
                  )}
                </div>
                <h3 className={`mt-4 font-display font-semibold ${s.lead ? "text-2xl" : "text-xl"}`}>{s.title}</h3>
                <p className={`mt-2 leading-relaxed ${s.lead ? "text-white/80" : "text-muted"}`}>{s.summary}</p>
                {s.points.length > 0 && (
                <ul
                  className={`mt-5 grid gap-2 text-sm leading-relaxed ${
                    s.lead ? "sm:grid-cols-2 sm:gap-x-8 text-white/85" : "hidden sm:grid text-ink/80"
                  }`}
                >
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className={s.lead ? "text-accent" : "text-brand-strong"} aria-hidden="true">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
                )}
                {s.lead && (
                  <Link
                    href="/portfolio#marketing"
                    className="mt-6 inline-flex text-sm font-semibold text-accent hover:underline underline-offset-4"
                  >
                    See marketing results →
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
