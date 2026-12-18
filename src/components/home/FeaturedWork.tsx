import Link from "next/link";
import type { Project } from "@/data/work";
import ProjectCard from "../ProjectCard";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";

export default function FeaturedWork({ projects }: { projects: Project[] }) {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  if (featuredProjects.length === 0) return null;

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 sm:py-28 bg-surface border-y border-line">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-title">Results, not just reach</span>}
            intro="Marketing and web work — from my day-to-day roles to independent projects."
          />
          <Link href="/portfolio" className="btn-ghost-dark self-start md:self-auto shrink-0">
            All work <ArrowRight />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
