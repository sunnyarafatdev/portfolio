import Image from "next/image";
import type { Project } from "@/data/work";
import { categoryLabel } from "@/data/categories";

/** Real screenshot when available; otherwise a clean typographic tile (no fake mockups). */
export default function ProjectThumb({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image) {
    return (
      <div className="aspect-[16/10] relative overflow-hidden bg-ink">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const headline = project.caseStudy?.results.find((r) => r.value);

  return (
    <div className="aspect-[16/7] sm:aspect-[16/10] relative overflow-hidden bg-ink text-white p-6 flex flex-col justify-between">
      <div className="hero-glow absolute inset-0 opacity-70" aria-hidden="true" />
      <p className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
        {categoryLabel(project.category)}
      </p>
      <div className="relative">
        {headline ? (
          <>
            <p className="font-display font-extrabold text-5xl text-accent leading-none">{headline.value}</p>
            <p className="mt-2 text-sm text-white/80">{headline.label}</p>
          </>
        ) : (
          <p className="font-display font-bold text-2xl leading-tight">{project.client ?? project.title}</p>
        )}
      </div>
    </div>
  );
}
