import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ProblemSolution } from "@/components/problem-solution";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Work } from "@/components/work";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { About } from "@/components/about";
import { TeamSection } from "@/components/team-section";
import { Why } from "@/components/why";
import { SITE_URL } from "@/lib/config";

export default function Home() {
  return (
    <>
      <link rel="canonical" href={`${SITE_URL}/`} />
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
