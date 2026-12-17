import Image from "next/image";
import Link from "next/link";
import { stats } from "@/data/profile";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";
import { ArrowRight } from "../Icons";

// Server-rendered, no entrance animation: content is visible immediately.
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink text-white pt-24 sm:pt-32">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="hero-grid absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-site mx-auto px-5 sm:px-8 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <Image
              src="/headshot.jpg"
              alt=""
              width={64}
              height={64}
              className="lg:hidden w-16 h-16 rounded-2xl object-cover ring-2 ring-accent/80"
              loading="eager"
            />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/80 leading-relaxed">
              <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2 align-middle" aria-hidden="true" />
              {siteConfig.jobTitle}
              <span className="block sm:inline sm:before:content-['_·_']">Dhaka, Bangladesh</span>
            </p>
          </div>

          <h1 className="mt-7 font-display font-extrabold text-[2.5rem] leading-[1.05] sm:text-6xl tracking-tight text-balance">
            I grow brands through <span className="text-accent">data-driven paid media.</span>
          </h1>

          <p className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed">
            Digital Marketing Specialist &amp; Paid Media Buyer at Cloud Bridge ISC, running campaigns across Meta,
            Google, TikTok, LinkedIn, X, and Pinterest — with the conversion tracking to prove what&apos;s working. I
            also build and understand the websites behind the campaigns, with graphics design, video editing and SEO
            alongside.
          </p>

          <ul aria-label="Skills" className="mt-7 flex flex-wrap gap-2">
            {services.map((s) => (
              <li
                key={s.id}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium border ${
                  s.lead ? "bg-white text-ink border-white" : "border-white/20 text-white/90"
                }`}
              >
                {s.lead ? "Digital Marketing" : s.title}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link href="/portfolio" className="btn-accent">
              View my work <ArrowRight />
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              Contact me
            </Link>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-5">
          <div className="relative ml-auto max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] border border-white/10" aria-hidden="true" />
            <div className="aspect-[4/5] relative rounded-3xl overflow-hidden bg-ink-2">
              <Image
                src="/headshot.jpg"
                alt="Portrait of Arafat Sunny, Digital Marketing Specialist"
                fill
                sizes="400px"
                className="object-cover"
                priority
              />
            </div>
            <p className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-ink/85 backdrop-blur px-4 py-2 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" /> Open to opportunities
            </p>
          </div>
        </div>
      </div>

      <div className="relative max-w-site mx-auto px-5 sm:px-8 mt-14 sm:mt-20">
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-white/10">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end py-6 sm:py-8 pr-4 ${i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""} ${
                i > 0 ? "lg:pl-6 lg:border-l lg:border-white/10" : ""
              }`}
            >
              <dt className="mt-2 text-sm text-white/75 leading-snug">{s.label}</dt>
              <dd className="font-display font-extrabold text-4xl sm:text-5xl text-accent leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
