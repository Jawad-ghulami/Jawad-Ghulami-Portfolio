"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ProjectVisual from "@/components/ui/ProjectVisual";
import { cn } from "@/lib/utils";

/*
 * One project "plate". Even index: wide (image left). Odd index: narrow
 * (text left, image right). Below 1200px every plate stacks.
 *
 * Props
 *   project       an entry from data/projects.js
 *   index         position in the list being displayed (drives the layout
 *                 alternation)
 *   number        optional catalogue number shown on the plate; defaults to
 *                 index + 1. Pass the project's position in the full
 *                 project list so it keeps the same number on every page.
 *   headingLevel  "h2" | "h3" | "h4" for the project title; default "h3"
 *                 (homepage: h1 hero, h2 section, h3 project). On /projects
 *                 pass "h2". The "Scope" heading renders one level below.
 *
 * Reveal (progressive enhancement, see globals.css "Project plates"):
 * the plate is visible by default. After hydration this component marks it
 * data-plate-state="pending" only if it is below the fold, reduced motion
 * is off and IntersectionObserver works, then "visible" when it scrolls
 * into view. The observer is created BEFORE the pending state is applied;
 * if setup throws, the attribute is removed and everything stays visible.
 * All motion is CSS; Framer Motion is not used, and no hidden inline style
 * exists, so screenshots and placeholders stay visible with JavaScript
 * off, reduced motion on, or a failed observer.
 *
 * Links: when project.url is set, the "View live site" button is the only
 * link. The image is not interactive. A decorative "View site" chip
 * appears on hover and when the button has keyboard focus (CSS
 * :hover / :focus-within); it is aria-hidden. With an empty url, no link,
 * chip or button renders.
 */

const sizesWide = "(min-width: 1200px) 66vw, 100vw";
const sizesNarrow = "(min-width: 1200px) 48vw, 100vw";

const titleLevels = { h2: 2, h3: 3, h4: 4 };

const itemStyle = (order) => ({ "--i": order });

// Per-project accent, chosen from project.visual: terracotta for the business
// site, sage for the nail artist site. Decorative only (bars, crop marks,
// tag underlines, the chip); text colours stay ink or terracotta, because sage
// is too light to read as text. Literal class strings for Tailwind.
const accents = {
  apex: {
    bar: "bg-accent",
    mark: "border-accent/60",
    underline: "bg-accent",
    chip: "bg-accent text-white",
    number: "text-accent",
  },
  nail: {
    bar: "bg-sage",
    mark: "border-sage",
    underline: "bg-sage",
    chip: "bg-sage text-ink",
    number: "text-ink",
  },
  portfolio: {
    bar: "bg-sand",
    mark: "border-sand",
    underline: "bg-sand",
    chip: "bg-sand text-ink",
    number: "text-ink",
  },
};

export default function ProjectPlate({
  project,
  index,
  number,
  headingLevel = "h3",
}) {
  const ref = useRef(null);

  const isWide = index % 2 === 0;
  const catalogueNumber = number ?? index + 1;
  const numberLabel = String(catalogueNumber).padStart(2, "0");
  const figure = String(catalogueNumber + 1).padStart(2, "0");

  // Title heading at the requested level; "Scope" is one level below it
  const titleLevel = titleLevels[headingLevel] ?? 3;
  const TitleTag = `h${titleLevel}`;
  const ScopeTag = `h${titleLevel + 1}`;

  const desktop = project.image?.desktop;
  const mobile = project.image?.mobile;
  const hasDesktop = Boolean(desktop?.src);
  const hasMobile = Boolean(mobile?.src);
  const showPhone = hasMobile || !hasDesktop;
  // A phone screenshot that already includes its device frame and
  // transparent corners: shown as is, without our own border and clipping
  const mockup = Boolean(mobile?.mockup);
  const hasLink = Boolean(project.url);
  const kind = project.visual ?? "apex";
  const accent = accents[kind] ?? accents.apex;

  const titleId = `project-${project.slug}-title`;
  const scopeId = `project-${project.slug}-scope`;
  const placeholderLabel = `Placeholder preview of the ${project.title} website. A real screenshot will replace it.`;

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    // Already revealed: nothing to do
    if (element.dataset.plateState === "visible") return undefined;

    // No observer support: leave the plate visible
    if (typeof window.IntersectionObserver === "undefined") return undefined;

    // Reduced motion: leave the plate visible
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    // Already on screen (or scrolled past): leave it visible, no flash
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) {
      return undefined;
    }

    let observer = null;

    try {
      // 1. Create and configure the observer first
      observer = new window.IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            element.dataset.plateState = "visible";
            observer?.disconnect();
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0 }
      );

      // 2. Only then hide the plate, and start observing
      element.dataset.plateState = "pending";
      observer.observe(element);
    } catch {
      // Setup failed: never leave the plate hidden
      observer?.disconnect();
      delete element.dataset.plateState;
      return undefined;
    }

    return () => {
      observer.disconnect();
      // A torn-down observer can no longer reveal the plate, so do not
      // leave it pending (e.g. StrictMode re-runs the effect)
      if (element.dataset.plateState === "pending") {
        delete element.dataset.plateState;
      }
    };
  }, []);

  return (
    <article
      ref={ref}
      data-plate=""
      aria-labelledby={titleId}
      className="flex flex-col gap-6 md:gap-8"
    >
      <div
        aria-hidden="true"
        data-plate-rule=""
        className="h-px w-full bg-rule"
      />

      <div className="grid gap-8 md:gap-10 xl:grid-cols-12 xl:gap-x-8">
        {/* Visual */}
        <figure
          className={cn(
            "-mx-5 min-w-0 md:mx-0 xl:row-start-1",
            isWide
              ? "xl:col-span-8 xl:col-start-1"
              : "xl:col-span-6 xl:col-start-7"
          )}
        >
          <div className="relative">
            <div
              data-plate-frame=""
              style={{
                aspectRatio: desktop?.width && desktop?.height
                  ? `${desktop.width} / ${desktop.height}`
                  : "16 / 10",
              }}
              className="relative overflow-hidden border-y border-ink/15 bg-white md:border"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 top-0 z-10 h-[3px]",
                  accent.bar
                )}
              />
              <div data-plate-settle="" className="absolute inset-0">
                <div data-plate-hover="" className="absolute inset-0">
                  {hasDesktop ? (
                    <Image
                      src={desktop.src}
                      alt={desktop.alt || `${project.title} website screenshot`}
                      fill
                      sizes={isWide ? sizesWide : sizesNarrow}
                      className="object-cover object-top"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={placeholderLabel}
                      className="h-full w-full"
                    >
                      <ProjectVisual kind={kind} format="desktop" />
                    </div>
                  )}
                </div>
              </div>

              {hasLink ? (
                <span
                  aria-hidden="true"
                  data-plate-chip=""
                  className={cn(
                    "type-note absolute top-3 right-3 z-10 origin-top-right px-3 py-2",
                    accent.chip
                  )}
                >
                  View site
                </span>
              ) : null}
            </div>

            <div
              aria-hidden="true"
              data-plate-marks=""
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <span
                data-plate-mark=""
                data-corner="tl"
                className={cn("absolute -top-2 -left-2 size-3 border-t border-l", accent.mark)}
              />
              <span
                data-plate-mark=""
                data-corner="tr"
                className={cn("absolute -top-2 -right-2 size-3 border-t border-r", accent.mark)}
              />
              <span
                data-plate-mark=""
                data-corner="bl"
                className={cn("absolute -bottom-2 -left-2 size-3 border-b border-l", accent.mark)}
              />
              <span
                data-plate-mark=""
                data-corner="br"
                className={cn("absolute -right-2 -bottom-2 size-3 border-r border-b", accent.mark)}
              />
            </div>

            {showPhone ? (
              <div
                data-plate-phone=""
                className={cn(
                  "absolute right-[5%] -bottom-[7%] z-10",
                  mockup ? "w-[19%] md:w-[15%]" : "w-[26%] md:w-[22%]"
                )}
              >
                <div
                  data-plate-phone-hover=""
                  style={{
                    aspectRatio:
                      mobile?.width && mobile?.height
                        ? `${mobile.width} / ${mobile.height}`
                        : "780 / 1688",
                  }}
                  className={cn(
                    "relative",
                    mockup
                      ? "drop-shadow-[0_14px_22px_rgba(31,27,23,0.3)]"
                      : "overflow-hidden border border-ink/20 bg-white shadow-[0_14px_30px_-12px_rgba(31,27,23,0.3)]"
                  )}
                >
                  {hasMobile ? (
                    <Image
                      src={mobile.src}
                      alt={
                        mobile.alt || `${project.title} website on a phone`
                      }
                      fill
                      sizes="(min-width: 810px) 20vw, 30vw"
                      className={cn(
                        "object-top",
                        mockup ? "object-contain" : "object-cover"
                      )}
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`Placeholder preview of the ${project.title} website on a phone. A real screenshot will replace it.`}
                      className="h-full w-full"
                    >
                      <ProjectVisual kind={kind} format="phone" />
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <figcaption className="type-note mt-6 text-mute max-md:px-5">
            Fig. {figure}.{" "}
            {hasDesktop
              ? `${project.title} website.`
              : project.status
                ? `${project.status}.`
                : "Screenshot placeholder. A real capture will replace it."}
          </figcaption>
        </figure>

        {/* Text */}
        <div
          className={cn(
            "flex min-w-0 flex-col gap-5 xl:row-start-1 xl:self-end",
            isWide
              ? "xl:col-span-4 xl:col-start-9"
              : "xl:col-span-5 xl:col-start-1"
          )}
        >
          <p
            data-plate-item=""
            style={itemStyle(0)}
            className="type-note flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span aria-hidden="true" className={accent.number}>
              {numberLabel}
            </span>
            <span className="text-ink">{project.kind}</span>
            {project.status ? (
              <span className="rounded-full bg-sand-tint px-2.5 py-0.5 text-ink">
                {project.status}
              </span>
            ) : null}
            {project.location ? (
              <>
                <span aria-hidden="true" className="text-mute">
                  /
                </span>
                <span className="sr-only">, </span>
                <span className="text-mute">{project.location}</span>
              </>
            ) : null}
          </p>

          <TitleTag
            id={titleId}
            data-plate-item=""
            style={itemStyle(1)}
            className="type-display-m text-ink"
          >
            {project.title}
          </TitleTag>

          <p
            data-plate-item=""
            style={itemStyle(2)}
            className="type-body max-w-[44ch] text-graphite"
          >
            {project.description}
          </p>

          {project.role ? (
            <dl
              data-plate-item=""
              style={itemStyle(3)}
              className="type-note grid grid-cols-[4.5rem_1fr] gap-y-1"
            >
              <dt className="text-mute">Role</dt>
              <dd className="text-ink">{project.role}</dd>
            </dl>
          ) : null}

          {project.scope?.length ? (
            <div data-plate-item="" style={itemStyle(4)}>
              <ScopeTag id={scopeId} className="type-note mb-2.5 text-mute">
                Scope
              </ScopeTag>
              <ul
                aria-labelledby={scopeId}
                className="flex flex-wrap gap-2"
              >
                {project.scope.map((item) => (
                  <li
                    key={item}
                    className="type-note border border-rule bg-white px-2.5 py-1.5 text-graphite"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <ul
            data-plate-item=""
            style={itemStyle(5)}
            aria-label="Technologies"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {project.tags.map((tag) => (
              <li key={tag} className="type-note relative pb-1 text-ink">
                {tag}
                <span
                  aria-hidden="true"
                  data-plate-tagline=""
                  className={cn("absolute inset-x-0 bottom-0 h-px", accent.underline)}
                />
              </li>
            ))}
          </ul>

          {hasLink ? (
            <div data-plate-item="" style={itemStyle(6)}>
              <Button href={project.url} variant="secondary" icon external>
                View live site
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
