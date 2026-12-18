import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { categoryLabel } from "@/data/categories";
import ProjectThumb from "@/components/ProjectThumb";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };


// Rendered on request so case studies added in the admin panel work too.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p?.caseStudy) return {};
  return {
    title: `${p.title} — case study`,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project?.caseStudy) notFound();
  const cs = project.caseStudy;

  const others = (await getProjects()).filter((p) => p.caseStudy).filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article>
      <header className="relative overflow-hidden bg-ink text-white pt-28 sm:pt-36 pb-14 sm:pb-20">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-site mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/portfolio" className="hover:text-accent">Portfolio</Link>
            <span aria-hidden="true"> / </span>
            <span>{categoryLabel(project.category)}</span>
          </nav>
          <h1 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl tracking-tight max-w-3xl text-balance">
            {project.title}
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl leading-relaxed">{project.summary}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {project.client && (
              <div>
                <dt className="text-white/60">Client</dt>
                <dd className="font-semibold">{project.client}</dd>
              </div>
            )}
            {project.period && (
              <div>
                <dt className="text-white/60">When</dt>
                <dd className="font-semibold">{project.period}</dd>
              </div>
            )}
            <div>
              <dt className="text-white/60">Focus</dt>
              <dd className="font-semibold">{project.tags.join(", ")}</dd>
            </div>
          </dl>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-accent mt-8">
              Visit live site <ArrowUpRight />
            </a>
          )}
        </div>
      </header>

      <div className="max-w-site mx-auto px-5 sm:px-8 py-16 sm:py-24 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-14">
          <section aria-labelledby="problem">
            <p className="eyebrow mb-3">01</p>
            <h2 id="problem" className="font-display font-bold text-2xl sm:text-3xl">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">{cs.problem}</p>
          </section>

          <section aria-labelledby="approach">
            <p className="eyebrow mb-3">02</p>
            <h2 id="approach" className="font-display font-bold text-2xl sm:text-3xl">What I did</h2>
            <ul className="mt-5 space-y-3">
              {cs.approach.map((a) => (
                <li key={a} className="flex gap-3 leading-relaxed text-ink/85">
                  <span className="text-brand-strong font-bold" aria-hidden="true">—</span>
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {cs.results.length > 0 && (
          <section aria-labelledby="result" className="lg:col-span-5">
            <div className="rounded-2xl bg-ink text-white p-7 sm:p-8 lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent mb-3">03</p>
              <h2 id="result" className="font-display font-bold text-2xl sm:text-3xl">The result</h2>
              <ul className="mt-6 divide-y divide-white/10">
                {cs.results.map((r) => (
                  <li key={r.label} className="py-4 first:pt-0 last:pb-0">
                    {r.value && (
                      <span className="block font-display font-extrabold text-4xl text-accent leading-none">{r.value}</span>
                    )}
                    <span className={`block text-white/85 ${r.value ? "mt-2 text-sm" : "font-semibold"}`}>{r.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {project.image && (
          <div className="lg:col-span-12 rounded-2xl overflow-hidden border border-line">
            <ProjectThumb project={project} sizes="(max-width: 1280px) 92vw, 1200px" />
          </div>
        )}
      </div>

      <aside className="border-t border-line bg-surface">
        <div className="max-w-site mx-auto px-5 sm:px-8 py-14 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-2">More work</p>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/portfolio/${o.slug}`} className="font-display font-semibold text-lg hover:text-brand-strong">
                    {o.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/portfolio" className="btn-ghost-dark">All work</Link>
            <Link href="/contact" className="btn-dark">
              Start a project <ArrowRight />
            </Link>
          </div>
        </div>
      </aside>
    </article>
  );
}
