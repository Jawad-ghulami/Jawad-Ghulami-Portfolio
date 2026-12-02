import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Credibility from "@/components/sections/Credibility";
import Expertise from "@/components/sections/Expertise";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import SkillsMarquee from "@/components/sections/SkillsMarquee";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <Hero />
      <SkillsMarquee />
      <Services />

      {/* #work wraps Projects and Expertise: the navigation anchor lands at
          the top of Projects, and "Work" stays highlighted while either
          section is on screen. */}
      <div id="work">
        <Projects />
        <Expertise />
      </div>

      {/* #about wraps About and Credibility in the same way. The About grid
          now contains the process timeline (id="process"), so the separate
          Process section is no longer rendered. The child sections have
          their own unique ids (about-me, process, credibility). */}
      <div id="about">
        <About />
        <Credibility />
      </div>

      <FAQ />
      <Contact />
    </main>
  );
}
