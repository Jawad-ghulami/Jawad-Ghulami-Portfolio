import Button from "@/components/ui/Button";
import ProjectPlate from "@/components/ui/ProjectPlate";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProjects, projects } from "@/data/projects";

const intro =
  "A selection of websites and digital experiences I've designed and built, combining thoughtful interfaces with reliable development.";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-space"
    >
      <div className="container-page flex flex-col gap-12 md:gap-14">
        <SectionHeading id="projects-title" title="Selected work">
          {intro}
        </SectionHeading>

        <div className="flex flex-col gap-16 md:gap-20 xl:gap-24">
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
