import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import FeaturedWork from "@/components/home/FeaturedWork";
import AboutSnapshot from "@/components/home/AboutSnapshot";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedWork />
      <Testimonials />
      <AboutSnapshot />
      <ContactSection />
    </>
  );
}
