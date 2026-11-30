import About from "@/components/sections/About";
import Credibility from "@/components/sections/Credibility";
import Expertise from "@/components/sections/Expertise";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import SkillsMarquee from "@/components/sections/SkillsMarquee";
import SectionHeading from "@/components/ui/SectionHeading";

// Scaffold sections: replaced by real sections in later stages. They only
// keep the navigation anchors working.
const scaffoldSections = [{ id: "contact", title: "Contact" }];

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

      {scaffoldSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-title`}
          className="section-space border-t border-rule"
        >
          <div className="container-page">
            <SectionHeading id={`${section.id}-title`} title={section.title} />
          </div>
        </section>
      ))}
    </main>
  );
}
