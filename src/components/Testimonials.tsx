import Image from "next/image";
import type { Testimonial } from "@/data/testimonials";
import SectionHeading from "./SectionHeading";

/** Renders nothing until real testimonials are added (admin panel or src/data/testimonials.ts). */
export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="py-20 sm:py-28">
      <div className="max-w-site mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Testimonials" title={<span id="testimonials-title">What people say</span>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name + t.quote.slice(0, 20)} className="card p-7 flex flex-col">
              <blockquote className="text-ink leading-relaxed flex-1">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo && (
                  <Image src={t.photo} alt="" width={44} height={44} className="rounded-full object-cover w-11 h-11" />
                )}
                <span>
                  <span className="block font-semibold text-sm">{t.name}</span>
                  <span className="block text-sm text-muted">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
