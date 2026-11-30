import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import RevealHeading from "@/components/ui/RevealHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { joinWithAnd, portfolioStack, principles } from "@/data/about";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/*
 * Credibility: four working principles, then an evidence list built only
 * from data that already exists in the project:
 *   - a link to /projects;
 *   - one "Live site" row per project that has a url (none while empty);
 *   - the GitHub profile, only if site.links.github is set;
 *   - the technologies this portfolio is built with (plain text).
 * Anything not configured is omitted: no placeholder or broken links.
 * No testimonials, ratings, statistics, certifications or affiliations.
 *
 * Headings: h2 (section), h3 for each principle and for "Evidence".
 * Reveals use ScrollReveal (visible by default, safe if JS fails).
 */

// Literal class strings so Tailwind can detect them
const xlDelay = [
  "xl:[--i:0]",
  "xl:[--i:1]",
  "xl:[--i:2]",
  "xl:[--i:3]",
];

const linkClass =
  "type-ui inline-flex items-center gap-2 text-proof underline decoration-proof/30 underline-offset-4 transition-colors can-hover:decoration-proof";

function EvidenceLink({ link }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {link.label}
        <ArrowUpRight aria-hidden="true" className="size-4" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

export default function Credibility() {
  const rows = [
    {
      id: "projects",
      label: "Projects",
      text: "The websites I've built, with the technology and work behind each one.",
      link: { href: "/projects", label: "View all projects" },
    },
    ...projects
      .filter((project) => project.url)
      .map((project) => ({
        id: `live-${project.slug}`,
        label: "Live site",
        text: project.title,
        link: {
          href: project.url,
          label: `Visit ${project.title}`,
          external: true,
        },
      })),
    ...(site.links.github
      ? [
          {
            id: "github",
            label: "GitHub",
            text: "My GitHub profile.",
            link: {
              href: site.links.github,
              label: "View GitHub profile",
              external: true,
            },
          },
        ]
      : []),
    {
      id: "stack",
      label: "This portfolio",
      text: `Built with ${joinWithAnd(portfolioStack)}.`,
    },
  ];

  return (
    <section
      id="credibility"
      aria-labelledby="credibility-title"
      className="section-space border-t border-rule"
    >
      <div className="container-page flex flex-col gap-16 md:gap-24">
        <RevealHeading id="credibility-title" title="Principles and evidence">
          The principles I work by, and where you can check the work for
          yourself.
        </RevealHeading>

        <ul
          aria-label="Working principles"
          className="grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-4"
        >
          {principles.map((principle, index) => (
            <ScrollReveal as="li" key={principle.id} className="min-w-0">
              <div
                aria-hidden="true"
                data-sr="rule"
                className={cn("h-px w-full bg-rule", xlDelay[index])}
              />
              <div
                data-sr="fade"
                className={cn("flex flex-col gap-3 pt-6", xlDelay[index])}
              >
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-8 bg-proof"
                />
                <h3 className="type-heading text-ink">{principle.title}</h3>
                <p className="type-body max-w-[36ch] text-graphite">
                  {principle.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <div className="grid gap-8 xl:grid-cols-12 xl:gap-x-8">
          <ScrollReveal className="min-w-0 xl:col-span-4">
            <div data-sr="fade" style={{ "--i": 0 }}>
              <h3 className="type-heading text-ink">Evidence</h3>
              <p className="type-body mt-3 max-w-[36ch] text-graphite">
                Links to the work and the technology behind this portfolio.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="min-w-0 xl:col-span-8 xl:col-start-5">
            <ul className="flex flex-col">
              {rows.map((row, index) => (
                <li
                  key={row.id}
                  data-sr="fade"
                  style={{ "--i": Math.min(index, 4) }}
                  className="grid gap-2 border-t border-rule py-5 transition-colors duration-300 last:border-b can-hover:bg-white md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-x-8"
                >
                  <span className="type-note text-mute">{row.label}</span>
                  <span className="type-body text-ink">{row.text}</span>
                  {row.link ? <EvidenceLink link={row.link} /> : null}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
