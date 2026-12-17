import Link from "next/link";
import type { Project } from "@/data/work";
import ProjectThumb from "./ProjectThumb";
import { ArrowRight, ArrowUpRight } from "./Icons";

export default function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const caseUrl = project.caseStudy ? `/portfolio/${project.slug}` : undefined;

  return (
    <article className="group relative card overflow-hidden flex flex-col h-full transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/[0.08]">
      <ProjectThumb project={project} sizes="(max-width: 768px) 92vw, 400px" />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((t) => (
            <span key={t} className="font-mono text-[11px] tracking-wide bg-brand-soft text-brand-strong px-2 py-1 rounded-md">
              {t}
            </span>
          ))}
        </div>
        <H className="font-display font-semibold text-lg leading-snug">
          {caseUrl ? (
            <Link href={caseUrl} className="after:absolute after:inset-0 hover:text-brand-strong">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </H>
        {(project.client || project.period) && (
          <p className="mt-1 text-sm text-muted">
            {[project.client, project.period].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="mt-3 text-sm text-muted leading-relaxed flex-1">{project.summary}</p>
        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          {caseUrl && (
            <Link href={caseUrl} className="inline-flex items-center gap-1.5 text-brand-strong hover:text-ink">
              Read case study <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink hover:text-brand-strong"
            >
              Visit live site <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
