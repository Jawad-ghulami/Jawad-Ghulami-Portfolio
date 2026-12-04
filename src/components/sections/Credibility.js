import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Accessibility,
  FolderGit2,
  GitBranch,
  Layers,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";
import RevealHeading from "@/components/ui/RevealHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { portfolioStack, principles } from "@/data/about";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/*
 * Credibility ("Principles and evidence"): four working principles as
 * cards, then an evidence panel built only from data that already exists
 * in the project:
 *   - one row per project in data/projects.js (title, type, technologies),
 *     with a "Visit site" link only when that project has a url;
 *   - a link to /projects;
 *   - the GitHub profile, only if site.links.github is set;
 *   - the technologies this portfolio is built with.
 * Anything not configured is omitted: no placeholder or broken links.
 * No testimonials, ratings, statistics, certifications or affiliations.
 *
 * Headings: h2 (section), h3 for each principle and each evidence card.
 * Reveals use ScrollReveal (visible by default, safe if JS fails). Hover
 * effects (hover-capable devices only) use the CSS `translate` property,
 * so they never conflict with the reveal's transform.
 */

// Icon and tile colours per principle id. Literal class strings so Tailwind
// can detect them. Unknown ids fall back to the last entry.
const principleStyle = {
  responsive: { icon: MonitorSmartphone, tile: "bg-accent-tint text-accent" },
  accessible: { icon: Accessibility, tile: "bg-sage-tint text-sage-deep" },
  "honest-scope": { icon: ShieldCheck, tile: "bg-sand-tint text-ink" },
  communication: { icon: MessageSquare, tile: "bg-stone text-ink" },
};
const fallbackStyle = principleStyle.communication;

const projectDot = { apex: "bg-accent", nail: "bg-sage", portfolio: "bg-sand" };

const linkClass =
  "type-ui inline-flex items-center gap-2 text-accent underline decoration-accent/30 underline-offset-4 transition-colors can-hover:decoration-accent";

const cardClass =
  "group relative flex min-w-0 flex-col gap-5 border border-rule bg-white p-6 transition-[translate,border-color,box-shadow] duration-500 ease-out-expo md:p-7 can-hover:-translate-y-1 can-hover:border-accent/40 can-hover:shadow-[0_18px_36px_-24px_rgba(31,27,23,0.35)]";

function CardHeader({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-[2px] bg-stone text-ink transition-colors duration-300 can-hover-group:bg-accent can-hover-group:text-white"
      >
        <Icon className="size-[18px]" strokeWidth={1.5} />
      </span>
      <h3 className="type-heading text-ink">{title}</h3>
    </div>
  );
}

export default function Credibility() {
  return (
    <section
      id="credibility"
      aria-labelledby="credibility-title"
      className="section-space border-t border-rule bg-stone"
    >
      <div className="container-page flex flex-col gap-12 md:gap-14">
        <RevealHeading
          id="credibility-title"
          label="How I work"
          title="Principles and evidence"
        >
          The principles I work by, and where you can check the work for
          yourself.
        </RevealHeading>

        {/* Principles */}
        <ScrollReveal as="div">
          <ul
            aria-label="Working principles"
            className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4"
          >
            {principles.map((principle, index) => {
              const { icon: Icon, tile } =
                principleStyle[principle.id] ?? fallbackStyle;

              return (
                <li
                  key={principle.id}
                  data-sr="fade"
                  style={{ "--i": index }}
                  className="min-w-0"
                >
                  <div className={cn(cardClass, "h-full")}>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-11 place-items-center rounded-[2px]",
                          tile
                        )}
                      >
                        <Icon className="size-5" strokeWidth={1.5} />
                      </span>
                      <span
                        aria-hidden="true"
                        className="type-note pt-1 text-mute transition-colors duration-300 can-hover-group:text-accent"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="type-heading text-ink">
                        {principle.title}
                      </h3>
                      <p className="type-body text-graphite">
                        {principle.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo can-hover-group:scale-x-100"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>

        {/* Evidence */}
        <div className="grid gap-8 xl:grid-cols-12 xl:gap-x-8">
          <ScrollReveal className="min-w-0 xl:col-span-3">
            <div data-sr="fade" style={{ "--i": 0 }} className="xl:sticky xl:top-28">
              <h3 className="type-heading text-ink">Evidence</h3>
              <p className="type-body mt-3 max-w-[34ch] text-graphite">
                Real projects, real code and the technology behind this
                portfolio.
              </p>
              <span
                aria-hidden="true"
                className="mt-5 flex gap-1"
              >
                <span className="h-[3px] w-8 bg-accent" />
                <span className="h-[3px] w-4 bg-sage" />
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal className="min-w-0 xl:col-span-9">
            <div className="grid gap-4 md:grid-cols-2 md:gap-5">
              {/* Projects */}
              <div
                data-sr="fade"
                style={{ "--i": 0 }}
                className="md:col-span-2"
              >
                <div className={cn(cardClass, "h-full")}>
                  <CardHeader icon={FolderGit2} title="Projects" />
                  <ul className="flex flex-col">
                    {projects.map((project) => (
                      <li
                        key={project.slug}
                        className="flex flex-col gap-2 border-t border-rule py-4 first:border-t-0 first:pt-0 md:flex-row md:items-center md:justify-between md:gap-6"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-2 size-1.5 shrink-0",
                              projectDot[project.visual] ?? "bg-ink/30"
                            )}
                          />
                          <div className="flex min-w-0 flex-col gap-1">
                            <p className="type-body text-ink">
                              {project.title}
                              <span className="type-note ml-3 text-mute">
                                {project.kind}
                              </span>
                            </p>
                            <p className="type-note text-mute">
                              {project.tags.join(" · ")}
                            </p>
                          </div>
                        </div>
                        {project.url ? (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(linkClass, "shrink-0")}
                          >
                            Visit {project.title}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                  <Link href="/projects" className={cn(linkClass, "self-start")}>
                    View all projects
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>

              {/* GitHub: only when configured */}
              {site.links.github ? (
                <div data-sr="fade" style={{ "--i": 1 }}>
                  <div className={cn(cardClass, "h-full")}>
                    <CardHeader icon={GitBranch} title="GitHub" />
                    <p className="type-body text-graphite">
                      My GitHub profile, where my code lives.
                    </p>
                    <a
                      href={site.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(linkClass, "mt-auto self-start")}
                    >
                      View GitHub profile
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              ) : null}

              {/* This portfolio */}
              <div
                data-sr="fade"
                style={{ "--i": 2 }}
                className={site.links.github ? undefined : "md:col-span-2"}
              >
                <div className={cn(cardClass, "h-full")}>
                  <CardHeader icon={Layers} title="This portfolio" />
                  <p className="type-body text-graphite">Built with:</p>
                  <ul className="flex flex-wrap gap-2">
                    {portfolioStack.map((name) => (
                      <li
                        key={name}
                        className="type-note border border-rule bg-paper px-3 py-1.5 text-ink"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
