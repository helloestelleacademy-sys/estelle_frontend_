import { Hero } from "@/components/landing/hero";
import { LevelUp } from "@/components/landing/level-up";
import { Challenges } from "@/components/landing/challenges";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { FaqToBanner, Footer, Personalized } from "@/components/landing/closing";
import { Motion } from "@/components/landing/motion";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip bg-[#faf8fd]">
        <Hero />
        <LevelUp />
        <Challenges />
        <Testimonials />
        <Pricing />
        <Personalized />
        <FaqToBanner />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
