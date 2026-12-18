import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import FeaturedWork from "@/components/home/FeaturedWork";
import AboutSnapshot from "@/components/home/AboutSnapshot";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import { getProjects, getTestimonials } from "@/lib/content";

// Reads admin-managed content on each request.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, testimonials] = await Promise.all([getProjects(), getTestimonials()]);
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork projects={projects} />
      <Testimonials testimonials={testimonials} />
      <AboutSnapshot />
      <ContactSection />
    </>
  );
}
