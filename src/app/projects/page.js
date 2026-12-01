import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import ProjectPlate from "@/components/ui/ProjectPlate";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/*
 * /projects: every project in data/projects.js, whether featured or not.
 * Reuses ProjectPlate, so animations, the IntersectionObserver fallback,
 * reduced-motion handling and empty-URL / empty-screenshot behaviour are
 * identical to the homepage. Nothing here depends on how many projects
 * exist.
 *
 * Heading hierarchy: one h1 ("Selected Projects"), project titles as h2
 * (headingLevel="h2" on every ProjectPlate).
 *
 * Top spacing: the Navbar is position: fixed and takes no layout space, so
 * this page supplies its own offset. It is 72px (the Navbar's height before
 * scrolling; it is 60px once scrolled) plus fluid breathing room. It is an
 * inline style so it applies regardless of class ordering.
 *
 * Note: openGraph set here replaces the layout's openGraph object as a
 * whole, so it is spelled out in full.
 */

const NAV_CLEARANCE = "calc(72px + clamp(2rem, 1rem + 3.5vw, 4.5rem))";

const heading = "Selected Projects";

const description =
  "Websites and web projects built by Jawad Ghulami, a full-stack web developer, with technologies including React, Next.js and Tailwind CSS.";

const intro =
  "A growing collection of the websites I've built, with the technology and work behind each one.";

export const metadata = {
  title: heading,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: `${site.url}/projects`,
    siteName: `${site.name} Portfolio`,
    title: `${heading} | ${site.name}`,
    description,
    locale: site.locale,
  },
  twitter: {
    card: "summary",
    title: `${heading} | ${site.name}`,
    description,
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <section
        aria-labelledby="projects-page-title"
        className="container-page flex flex-col gap-12 pb-16 md:gap-14 md:pb-20 xl:pb-24"
        style={{ paddingTop: NAV_CLEARANCE }}
      >
        <div className="flex flex-col gap-8 md:gap-10">
          <Link
            href="/"
            className="type-ui group inline-flex items-center gap-2 self-start text-accent underline decoration-accent/30 underline-offset-4 transition-colors can-hover:decoration-accent"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 ease-out-expo can-hover-group:-translate-x-0.5"
            />
            Back to home
          </Link>

          <SectionHeading as="h1" id="projects-page-title" title={heading}>
            {intro}
          </SectionHeading>
        </div>

        <div className="flex flex-col gap-16 md:gap-20 xl:gap-24">
          {projects.map((project, index) => (
            <ProjectPlate
              key={project.slug}
              project={project}
              index={index}
              number={index + 1}
              headingLevel="h2"
            />
          ))}
        </div>

        <div className="flex">
          <Button href="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </section>
    </main>
  );
}
