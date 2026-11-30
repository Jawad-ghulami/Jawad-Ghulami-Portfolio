import Button from "@/components/ui/Button";
import ProjectPlate from "@/components/ui/ProjectPlate";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProjects, projects } from "@/data/projects";

/*
 * Selected work (homepage). Rendered inside the #work wrapper in page.js,
 * which is the anchor the navigation links to. Shows the projects marked
 * `featured` in data/projects.js, then a button to the full /projects page.
 * Nothing here depends on how many projects exist.
 */

const intro =
  "A selection of websites and digital experiences I've designed and built, combining thoughtful interfaces with reliable development.";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-space"
    >
      <div className="container-page flex flex-col gap-20 md:gap-24">
        <SectionHeading id="projects-title" title="Selected work">
          {intro}
        </SectionHeading>

        <div className="flex flex-col gap-24 md:gap-32 xl:gap-40">
          {featuredProjects.map((project, index) => (
            <ProjectPlate
              key={project.slug}
              project={project}
              index={index}
              number={projects.indexOf(project) + 1}
            />
          ))}
        </div>

        <div className="flex">
          <Button href="/projects" icon="right">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
