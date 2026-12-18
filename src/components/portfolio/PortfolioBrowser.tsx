"use client";

import { useEffect, useState } from "react";
import { categories, type Category } from "@/data/categories";
import type { DesignItem, Project, VideoItem } from "@/data/work";
import ProjectCard from "../ProjectCard";
import DesignGallery from "./DesignGallery";
import VideoGrid from "./VideoGrid";

type Filter = "all" | Category;

const intros: Record<Category, string> = {
  marketing: "Paid media campaigns, lead generation and conversion tracking.",
  design: "Design work. Click any image to view it full size.",
  video: "Video work. Videos load only when you press play.",
  web: "Websites and online stores — screenshots and live links.",
  seo: "Search projects built to rank.",
};

type Props = { projects: Project[]; designs: DesignItem[]; videos: VideoItem[] };

export default function PortfolioBrowser({ projects, designs, videos }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const countFor = (c: Category) =>
    c === "design" ? designs.length : c === "video" ? videos.length : projects.filter((p) => p.category === c).length;
  // Only categories with real content are shown — empty ones stay hidden until items are added.
  const visible = categories.filter((c) => countFor(c.id) > 0);
  const visibleIds = visible.map((c) => c.id).join(",");

  // Support links like /portfolio#web
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1) as Category;
      if (visibleIds.split(",").includes(h)) setFilter(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [visibleIds]);

  const choose = (f: Filter) => {
    setFilter(f);
    history.replaceState(null, "", f === "all" ? window.location.pathname : `#${f}`);
  };

  const shown = visible.filter((c) => filter === "all" || filter === c.id);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-5 px-5 sm:mx-0 sm:px-0 py-3 bg-paper/95 backdrop-blur border-b border-line">
        <div role="group" aria-label="Filter work by type" className="flex gap-2 overflow-x-auto no-scrollbar">
          {[{ id: "all" as Filter, short: "All work" }, ...visible].map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => choose(c.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${
                  active ? "bg-ink text-white border-ink" : "bg-surface text-ink border-line hover:border-ink"
                }`}
              >
                {c.short}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 space-y-16 sm:space-y-20">
        {shown.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 id={`${c.id}-title`} className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                {c.label}
              </h2>
              <p className="text-sm text-muted max-w-md">{intros[c.id]}</p>
            </div>

            {c.id === "design" ? (
              <DesignGallery items={designs} />
            ) : c.id === "video" ? (
              <VideoGrid items={videos} />
            ) : (
              <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((p) => p.category === c.id)
                  .map((p) => (
                    <li key={p.slug}>
                      <ProjectCard project={p} />
                    </li>
                  ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
