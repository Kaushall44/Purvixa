import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { LogoMarquee } from "@/components/logo-marquee";
import { TaglineReveal } from "@/components/tagline-reveal";
import { ProblemSolution } from "@/components/problem-solution";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Work } from "@/components/work";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <LogoMarquee />
        <TaglineReveal />
        <ProblemSolution />
        <Services />
        <Process />
        <Work />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
