import Link from "next/link";
import { ArrowUpRight, Check, MousePointer2 } from "lucide-react";
import AboutPortrait from "@/components/ui/AboutPortrait";
import AboutStage from "@/components/ui/AboutStage";
import RevealHeading from "@/components/ui/RevealHeading";
import ToolIcon from "@/components/ui/ToolIcon";
import {
  about,
  aboutStacks,
  focusCard,
  INDEPENDENT_ROLE,
  portrait,
  processSteps,
  workingStyle,
} from "@/data/about";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/*
 * About: a bento grid. This file is a SERVER component: all text, lists and
 * markup are static HTML. The only client code is AboutStage (decides when
 * each card's entrance plays) and AboutPortrait (image with a placeholder
 * fallback). All motion is CSS, see globals.css, "About bento grid".
 *
 * Desktop (1200px+): 3 equal columns x 4 equal rows, hairline borders.
 *
 *            col 1            col 2                 col 3
 *   row 1  +-------------+------------------+------------------+
 *          |             | Ticker           | Statement        |
 *   row 2  |  Portrait   +------------------+------------------+
 *          |  rows 1-3   | Focus            | Working style    |
 *   row 3  |             | rows 2-3         +------------------+
 *          |             |                  | Projects         |
 *   row 4  +-------------+------------------+------------------+
 *          | Stacks      | Timeline, columns 2-3               |
 *          +-------------+-------------------------------------+
 *
 * Tablet (810-1199px): 2 columns. Portrait, then pairs in DOM order, with
 * the portrait and the timeline spanning both columns.
 * Mobile: 1 column in DOM order, with a vertical timeline.
 *
 * The DOM order below is therefore the mobile and tablet reading order;
 * at xl every card is placed explicitly.
 *
 * Content comes from data/about.js and data/projects.js. Nothing here is a
 * statistic: no years, counts, levels or percentages.
 */

const labelClass =
  "type-note uppercase tracking-[0.14em] text-mute";

/* ------------------------------------------------------------------ */
/* Laurel frame (decorative SVG), generated so the two branches match  */
/* ------------------------------------------------------------------ */

const LAUREL_STATIONS = Array.from({ length: 7 }, (_, index) => {
  const degrees = 112 + index * 21;
  const radians = (degrees * Math.PI) / 180;
  return {
    x: Number((80 + 54 * Math.cos(radians)).toFixed(2)),
    y: Number((70 + 54 * Math.sin(radians)).toFixed(2)),
    degrees,
  };
});

function arcPoint(degrees) {
  const radians = (degrees * Math.PI) / 180;
  return `${(80 + 54 * Math.cos(radians)).toFixed(2)} ${(
    70 +
    54 * Math.sin(radians)
  ).toFixed(2)}`;
}

function LaurelBranch() {
  return (
    <g>
      <path
        d={`M ${arcPoint(106)} A 54 54 0 0 1 ${arcPoint(244)}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {LAUREL_STATIONS.map((station) => (
        <g key={station.degrees}>
          <ellipse
            cx={station.x}
            cy={station.y}
            rx="3.4"
            ry="9"
            fill="currentColor"
            opacity="0.85"
            transform={`translate(${station.x} ${station.y}) rotate(${
              station.degrees + 38
            }) translate(${-station.x} ${-station.y - 6})`}
          />
          <ellipse
            cx={station.x}
            cy={station.y}
            rx="3.4"
            ry="9"
            fill="currentColor"
            opacity="0.55"
            transform={`translate(${station.x} ${station.y}) rotate(${
              station.degrees - 38
            }) translate(${-station.x} ${-station.y + 6})`}
          />
        </g>
      ))}
    </g>
  );
}

function Laurel({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 140"
      className={className}
      focusable="false"
    >
      <LaurelBranch />
      <g transform="translate(160 0) scale(-1 1)">
        <LaurelBranch />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */

/**
 * One grid card. `at` is the entrance offset used at xl (the stagger);
 * below xl every card starts on its own, with no offset.
 */
function Card({ id, at, interactive = true, className, children, ...rest }) {
  return (
    <div
      data-about-card={id}
      style={at ? { "--at-xl": at } : undefined}
      className={cn(
        "relative min-w-0 border-r border-b border-rule",
        interactive && "about-card",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function ToolList({ items }) {
  return (
    <ul role="list" className="about-list">
      {items.map((name) => (
        <li
          key={name}
          className="flex shrink-0 flex-col items-center gap-2 px-4"
        >
          <ToolIcon name={name} className="size-8" />
          <span className="type-note uppercase tracking-[0.12em] whitespace-nowrap text-mute">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}

function StackGroup({ label, status, items }) {
  return (
    <div>
      <h4 className="flex items-baseline justify-between gap-3">
        <span className="type-ui text-ink">{label}</span>
        <span className="type-note text-accent">{status}</span>
      </h4>
      <ul
        role="list"
        className="mt-1.5 flex flex-wrap gap-x-2 font-sans text-[0.9375rem] leading-[1.6] text-graphite"
      >
        {items.map((item) => (
          <li
            key={item}
            className="after:ml-2 after:text-mute/60 after:content-['·'] last:after:content-none"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function About() {
  const built = projects
    .filter((project) => project.role === INDEPENDENT_ROLE)
    .map((project) => project.title);

  const initials = site.name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section
      id="about-me"
      aria-labelledby="about-title"
      className="section-space border-t border-rule"
    >
      <div className="container-page flex flex-col gap-10 md:gap-12">
        <RevealHeading id="about-title" title={about.label} />

        <AboutStage className="about-grid grid grid-cols-1 border-t border-l border-rule md:grid-cols-2 xl:grid-cols-3">
          {/* 1. Portrait: col 1, rows 1-3 */}
          <Card
            id="portrait"
            interactive={false}
            className="aspect-[4/5] bg-ink/[0.04] md:col-span-2 md:aspect-[4/3] xl:col-span-1 xl:col-start-1 xl:row-span-3 xl:row-start-1 xl:aspect-auto"
          >
            <div
              data-about-frame
              className="absolute inset-0 overflow-hidden"
            >
              <div data-about-settle className="absolute inset-0">
                <AboutPortrait
                  src={portrait.src}
                  alt={portrait.alt}
                  initials={initials}
                />
              </div>
            </div>
            <span
              aria-hidden="true"
              data-about-halo
              className="about-halo pointer-events-none absolute inset-0"
            />
          </Card>

          {/* 2. Statement (an h3 under the section's "About" h2): col 3, row 1 */}
          <Card
            id="statement"
            at="0.18s"
            className="about-card--lifted flex flex-col justify-between gap-6 bg-white p-5 md:p-6 xl:col-start-3 xl:row-start-1"
          >
            <div className="flex flex-col gap-3">
              <p className={labelClass}>Introduction</p>
              <h3
                className="font-display text-[clamp(1.25rem,1rem+0.9vw,1.625rem)] leading-[1.18] font-light tracking-[-0.015em] text-ink [font-optical-sizing:auto]"
              >
                {about.statement}
              </h3>
            </div>
            <p className="type-note text-mute">
              {site.name} · {about.role}
            </p>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[3px] bg-sage"
            />
          </Card>

          {/* 3. Ticker: col 2, row 1. Decorative: the full list is in the
              Technology card, so this is hidden from assistive tech. */}
          <Card
            id="ticker"
            at="0.1s"
            className="flex flex-col gap-4 p-5 md:p-6 xl:col-start-2 xl:row-start-1"
          >
            <p className={labelClass}>Frontend toolkit</p>
            <div aria-hidden="true" className="about-ticker my-auto">
              <div className="about-track">
                <ToolList items={aboutStacks.frontend} />
                <ToolList items={aboutStacks.frontend} />
              </div>
            </div>
          </Card>

          {/* 4. Focus: col 2, rows 2-3 */}
          <Card
            id="focus"
            at="0.26s"
            className="flex flex-col gap-5 p-5 md:p-6 xl:col-start-2 xl:row-span-2 xl:row-start-2"
          >
            <p className={labelClass}>{focusCard.label}</p>

            <div className="relative mx-auto flex h-[8.5rem] w-[9.5rem] items-center justify-center text-sage">
              <Laurel className="absolute inset-0 size-full" />
              <span className="relative font-display text-[1.375rem] font-light text-ink [font-optical-sizing:auto]">
                {focusCard.badge}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="type-heading text-ink">{focusCard.title}</h3>
              <p className="type-body text-graphite">
                {focusCard.description}
              </p>
            </div>
          </Card>

          {/* 5. Working style: col 3, row 2 */}
          <Card
            id="working"
            at="0.34s"
            className="flex flex-col gap-3 bg-white p-5 md:p-6 xl:col-start-3 xl:row-start-2"
          >
            <p className={labelClass}>{workingStyle.label}</p>
            <h3 className="type-heading text-ink">{workingStyle.title}</h3>
            <p className="font-sans text-[0.9375rem] leading-[1.6] text-graphite">
              {about.approach}
            </p>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {workingStyle.chips.map((chip, index) => (
                <span
                  key={chip}
                  data-about-chip={index}
                  className={cn(
                    "about-chip type-note absolute inline-flex items-center gap-1.5 rounded-full px-3 py-1 whitespace-nowrap",
                    index === 0 ? "bg-accent text-white" : "bg-sage text-ink"
                  )}
                >
                  <MousePointer2 className="size-3" strokeWidth={2} />
                  {chip}
                </span>
              ))}
            </div>
          </Card>

          {/* 6. Projects: col 3, row 3. Names come from data/projects.js */}
          <Card
            id="projects"
            at="0.42s"
            className="flex flex-col gap-3 bg-sand-tint/60 p-5 md:p-6 xl:col-start-3 xl:row-start-3"
          >
            <p className={labelClass}>Projects</p>
            <h3 className="type-heading text-ink">Independently built</h3>
            {built.length > 0 && (
              <ul role="list" className="flex flex-col gap-1">
                {built.map((title) => (
                  <li
                    key={title}
                    className="font-display text-[1.125rem] leading-[1.25] font-light text-ink [font-optical-sizing:auto]"
                  >
                    {title}
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/projects"
              className="type-ui mt-auto inline-flex items-center gap-1.5 pt-2 text-accent"
            >
              View projects
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Card>

          {/* 7. Technology (Stacks): col 1, row 4 */}
          <Card
            id="stacks"
            at="0.5s"
            className="flex flex-col gap-4 p-5 md:p-6 xl:col-start-1 xl:row-start-4"
          >
            <h3 className={labelClass}>Technology</h3>
            <StackGroup
              label="Frontend"
              status="Primary focus"
              items={aboutStacks.frontend}
            />
            <StackGroup
              label="Backend"
              status="Developing"
              items={aboutStacks.backend}
            />
          </Card>

          {/* 8. Process timeline: cols 2-3, row 4. Keeps id="process". */}
          <Card
            id="timeline"
            at="0.58s"
            className="bg-white p-5 md:col-span-2 md:p-6 xl:col-span-2 xl:col-start-2 xl:row-start-4"
          >
            <div id="process" aria-labelledby="process-title" role="group">
              <h3 id="process-title" className={labelClass}>
                How I work
              </h3>

              <ol role="list" className="mt-6 flex flex-col xl:grid xl:grid-cols-5">
                {processSteps.map((step, index) => {
                  const last = index === processSteps.length - 1;
                  return (
                    <li
                      key={step.id}
                      style={{ "--k": index }}
                      className="relative flex gap-4 pb-6 last:pb-0 xl:flex-col xl:items-center xl:gap-3 xl:pb-0 xl:text-center"
                    >
                      {!last && (
                        <span
                          aria-hidden="true"
                          className="absolute top-3 left-3 h-full w-px -translate-x-1/2 bg-rule xl:left-1/2 xl:h-px xl:w-full xl:translate-x-0"
                        >
                          <span
                            data-about-fill
                            className="absolute inset-0 origin-top bg-accent xl:origin-left"
                          />
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        data-about-node
                        className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full border border-rule bg-white text-white"
                      >
                        <span
                          data-about-node-fill
                          className="absolute -inset-px rounded-full bg-accent"
                        />
                        <Check
                          data-about-check
                          className="relative size-3.5"
                          strokeWidth={3}
                        />
                      </span>

                      <div className="min-w-0">
                        <h4 data-about-label className="type-ui text-ink">
                          {step.title}
                        </h4>
                        {/* Descriptions are visible on mobile and tablet.
                            At xl they stay readable to assistive tech only,
                            to keep the timeline row compact like the
                            reference. */}
                        <p className="type-body mt-1 max-w-[40ch] text-graphite xl:sr-only">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>
        </AboutStage>
      </div>
    </section>
  );
}
