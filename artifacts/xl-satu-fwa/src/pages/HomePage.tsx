import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/home/Hero";
import { Pricing } from "@/components/home/Pricing";
import { Features } from "@/components/home/Features";
import { FeatureHighlight } from "@/components/home/FeatureHighlight";
import { WhyFwa } from "@/components/home/WhyFwa";
import { Coverage } from "@/components/home/Coverage";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";
import { Brochure } from "@/components/home/Brochure";
import { FloatingWA } from "@/components/home/FloatingWA";
import { Footer } from "@/components/home/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white font-sans selection:bg-[#00F0FF] selection:text-[#020617]">
      <Navbar />
      <Brochure />
      <Hero />
      <Pricing />
      <Features />
      <FeatureHighlight />
      <WhyFwa />
      <Coverage />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingWA />
    </main>
  );
}
