import RevealHeading from "@/components/ui/RevealHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ToolIcon from "@/components/ui/ToolIcon";
import { expertise } from "@/data/skills";
import { cn } from "@/lib/utils";

/*
 * Expertise ("The stack"): a compact grid of technology chips, built from
 * data/skills.js. Server component; only RevealHeading and ScrollReveal are
 * client components.
 *
 * Layout: the first group (Frontend, my primary focus) is a full-width
 * panel with larger chips and a brand mark where one exists. The remaining
 * groups sit side by side below it in smaller chips. No logos are required:
 * a name without a mark simply renders as text.
 *
 * Accuracy: no bars, percentages, levels or years. Each group shows its
 * status from the data ("Primary focus", "Developing") as text, with a
 * small marker; meaning never rests on colour alone. The accent square
 * marks items flagged `usedInProjects`, with a legend and screen-reader
 * text. The wording does not mention a number of projects.
 *
 * Hover (hover-capable devices only): a chip lifts 2px, its border takes
 * the accent colour, and its mark takes the brand colour. Chips are not
 * links, so they have no focus states.
 */

function Chip({ item, large }) {
  return (
    <li
      className={cn(
        "group inline-flex items-center gap-2.5 border bg-paper text-ink transition-[translate,border-color,background-color] duration-300 ease-out-expo",
        "border-rule can-hover:-translate-y-0.5 can-hover:border-accent/60 can-hover:bg-white",
        large ? "type-ui h-11 px-4" : "type-note h-9 gap-2 px-3"
      )}
    >
      <ToolIcon
        name={item.name}
        tone="quiet"
        className={large ? "size-5" : "size-4"}
      />
      <span>{item.name}</span>
      {item.usedInProjects ? (
        <>
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 bg-accent"
          />
          <span className="sr-only">(used across my projects)</span>
        </>
      ) : null}
    </li>
  );
}

function Status({ status, primary }) {
  if (!status) return null;

  return (
    <p className="type-note flex items-center gap-2 text-mute">
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", primary ? "bg-accent" : "bg-sage")}
      />
      {status}
    </p>
  );
}

export default function Expertise() {
  const [primary, ...others] = expertise;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="section-space border-t border-rule"
    >
      <div className="container-page flex flex-col gap-10 md:gap-12">
        <div className="grid items-end gap-6 xl:grid-cols-12 xl:gap-x-8">
          <div className="min-w-0 xl:col-span-7">
            <RevealHeading id="expertise-title" label="Technology" title="The stack">
              Frontend is my primary focus. Backend and databases are areas I
              am actively developing.
            </RevealHeading>
          </div>

          <p className="type-note flex items-center gap-3 text-mute xl:col-span-4 xl:col-start-9 xl:justify-end">
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            Used across my projects
          </p>
        </div>

        <div className="flex flex-col gap-4 md:gap-5">
          {/* Primary group */}
          <ScrollReveal
            as="div"
            className="relative border border-rule bg-white p-6 md:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-accent"
            />
            <div
              data-sr="fade"
              style={{ "--i": 0 }}
              className="grid gap-5 md:grid-cols-[13rem_1fr] md:gap-x-10"
            >
              <div className="flex flex-col gap-2">
                <h3 className="type-heading text-ink">{primary.title}</h3>
                <Status status={primary.status} primary />
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {primary.items.map((item) => (
                  <Chip key={item.name} item={item} large />
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Remaining groups */}
          <div className="grid gap-4 md:gap-5 xl:grid-cols-3">
            {others.map((group, index) => (
              <ScrollReveal
                key={group.id}
                as="div"
                className="relative min-w-0 border border-rule bg-white/60 p-5 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-sage"
                />
                <div
                  data-sr="fade"
                  style={{ "--i": index + 1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <h3 className="type-heading text-ink">{group.title}</h3>
                    <Status status={group.status} />
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Chip key={item.name} item={item} />
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
