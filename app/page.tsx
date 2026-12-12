import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ProblemSolution } from "@/components/problem-solution";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Work } from "@/components/work";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { TeamSection } from "@/components/team-section";
import { Why } from "@/components/why";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <ProblemSolution />
        <Services />
        <Work />
        <Process />
        <Why />
        <Faq />
        <About />
        <TeamSection />
      </main>
      <Footer includeContactForm />
    </>
  );
}
