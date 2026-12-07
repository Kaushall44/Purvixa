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
        <section aria-labelledby="why-heading" className="scroll-mt-28 border-y border-stone-200 bg-white py-24"><div className="mx-auto max-w-5xl px-4"><h2 id="why-heading" className="heading-3 text-center">Why businesses choose Purvixa Presence</h2><div className="mt-10 overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left body-5"><thead><tr><th className="p-4"></th><th className="p-4">DIY tools</th><th className="p-4">Big agency</th><th className="p-4 text-brand-700">Purvixa Presence</th></tr></thead><tbody>{[["Who does the work?", "You", "Them, slowly", "Us — you just WhatsApp"], ["Free sample before payment", "No", "No", "Yes, always"], ["Proof it's working", "Confusing dashboards", "Quarterly reports", "One plain monthly note"], ["If you leave", "Start over", "Locked contracts", "You keep everything"]].map((row) => <tr key={row[0]} className="border-t border-stone-200">{row.map((cell, i) => <td key={i} className={`p-4 ${i === 3 ? "font-semibold text-brand-800" : "text-stone-600"}`}>{cell}</td>)}</tr>)}</tbody></table></div></div></section>
        <Faq />
        <About />
        <TeamSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
