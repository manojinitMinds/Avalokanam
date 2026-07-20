import { Hero } from "@/components/home/Hero";
import { TrustStats } from "@/components/home/TrustStats";
import { Services } from "@/components/home/Services";
import { BookSession } from "@/components/home/BookSession";
import { HowItWorks } from "@/components/home/HowItWorks";
import { About } from "@/components/home/About";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { Contact } from "@/components/home/Contact";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/therapy-room-user-hd.webp?v=4k-v2"
        type="image/webp"
        fetchPriority="high"
      />
      <Hero />
      <TrustStats />
      <Services />
      <BookSession />
      <HowItWorks />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTA />
    </>
  );
}
