import Link from "next/link";
import { experience } from "@/data/profile";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";

export default function AboutSnapshot() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="About"
            title={<span id="about-title">A digital marketer who understands the web</span>}
            intro="6+ years driving growth across banking, paints, education and lifestyle brands — agency-side and in-house. I understand both sides of a campaign: the ad and the page it lands on."
          />
          <Link href="/about" className="btn-dark mt-8">
            Full CV &amp; experience <ArrowRight />
          </Link>
        </div>

        <Reveal className="lg:col-span-7">
          <ol id="experience" aria-label="Experience" className="card divide-y divide-line">
            {experience.map((r) => (
              <li key={r.company + r.period} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                <div>
                  <p className="font-display font-semibold">{r.company}</p>
                  <p className="text-sm text-muted">{r.title}</p>
                </div>
                <p className="font-mono text-xs text-muted whitespace-nowrap">
                  {r.current && (
                    <span className="mr-2 rounded-full bg-accent px-2 py-0.5 text-ink font-semibold">Now</span>
                  )}
                  {r.period}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
