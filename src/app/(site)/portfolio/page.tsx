import type { Metadata } from "next";
import PortfolioBrowser from "@/components/portfolio/PortfolioBrowser";
import SectionHeading from "@/components/SectionHeading";
import { getDesigns, getProjects, getVideos } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Work by Arafat Sunny — paid media and digital marketing results, web development and SEO projects.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const [projects, designs, videos] = await Promise.all([getProjects(), getDesigns(), getVideos()]);
  return (
    <div className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Portfolio"
          title="Work that moves numbers"
          intro="Campaigns, websites and SEO projects — filter by type of work. Case studies show the problem, what I did and the result."
        />
        <div className="mt-10">
          <PortfolioBrowser projects={projects} designs={designs} videos={videos} />
        </div>
      </div>
    </div>
  );
}
