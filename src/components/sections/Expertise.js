import SectionHeading from "@/components/ui/SectionHeading";
import { DrawRule, Reveal } from "@/components/ui/Reveal";
import { expertise } from "@/data/skills";
import { cn } from "@/lib/utils";

/*
 * Expertise: a text-only four-column specimen sheet. Server component;
 * only Reveal and DrawRule are client components.
 *
 * No logos, bars, percentages or years. Status notes come from the data
 * ("Primary focus", "Developing"). The proof-blue square marks items
 * flagged `usedInProjects` in data/skills.js, with a visible legend and
 * screen-reader text, so meaning never rests on colour alone. The wording
 * does not mention a number of projects, so it stays accurate as projects
 * are added.
 *
 * Reveal delays reuse the 0.109s step from the reference extraction.
 */

// One small accent bar per category (decorative, so meaning never rests on
// colour). Blue, coral, peach, then neutral. Literal class strings so
// Tailwind can detect them.
const groupAccents = ["bg-proof", "bg-coral", "bg-peach", "bg-ink/30"];

export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="section-space border-t border-rule bg-white"
    >
      <div className="container-page flex flex-col gap-16 md:gap-20">
        <SectionHeading id="expertise-title" title="The stack">
          Frontend is my primary focus. Backend and databases are areas I am
          actively developing.
        </SectionHeading>

        <div>
          <p className="type-note mb-8 flex items-center gap-3 text-mute">
            <span aria-hidden="true" className="size-1.5 bg-proof" />
            Technologies used across my projects.
          </p>

          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
            {expertise.map((group, index) => (
              <div key={group.id} className="min-w-0">
                <DrawRule delay={index * 0.109} />
                <Reveal delay={index * 0.109} className="pt-6">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mb-4 block h-[3px] w-8",
                      groupAccents[index % groupAccents.length]
                    )}
                  />
                  <h3 className="type-heading text-ink">{group.title}</h3>

                  {group.status ? (
                    <p className="type-note mt-2 min-h-[1.4em] text-mute">
                      {group.status}
                    </p>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mt-2 block min-h-[1.4em]"
                    />
                  )}

                  <ul className="mt-6 flex flex-col">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="type-body flex items-center justify-between gap-4 border-t border-rule py-2.5 text-ink last:border-b"
                      >
                        <span>{item.name}</span>
                        {item.usedInProjects ? (
                          <>
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 bg-proof"
                            />
                            <span className="sr-only">
                              (used across my projects)
                            </span>
                          </>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
