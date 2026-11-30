import RevealHeading from "@/components/ui/RevealHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { processSteps } from "@/data/about";
import { cn } from "@/lib/utils";

/*
 * Process: five steps in an ordered list.
 *   1200px and up: five columns along one horizontal line (the line draws
 *                  left to right, then the steps follow).
 *   below 1200px:  a vertical timeline, with a left rule and a node per
 *                  step. No line drawing; each step simply fades in as it
 *                  is scrolled to.
 *
 * Each step has its own ScrollReveal, so long vertical lists reveal as they
 * are scrolled to. The xl:[--i:n] classes only stagger on desktop, where all
 * five steps appear together. Node and numeral colour changes on hover use
 * can-hover-group, so they only run on hover-capable devices.
 *
 * Reveals use ScrollReveal (visible by default, safe if JS fails).
 */

// Literal class strings so Tailwind can detect them
const xlDelay = [
  "xl:[--i:1]",
  "xl:[--i:2]",
  "xl:[--i:3]",
  "xl:[--i:4]",
  "xl:[--i:5]",
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="section-space border-t border-rule bg-white"
    >
      <div className="container-page flex flex-col gap-16 md:gap-20">
        <RevealHeading id="process-title" title="How I work">
          A clear, step-by-step way of working on a website, from the first
          conversation to launch.
        </RevealHeading>

        <div className="relative">
          <ScrollReveal
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[5px] hidden xl:block"
          >
            <div data-sr="rule" className="h-px w-full bg-ink/30" />
          </ScrollReveal>

          <ol className="flex flex-col xl:grid xl:grid-cols-5 xl:gap-x-8">
            {processSteps.map((step, index) => (
              <ScrollReveal
                as="li"
                key={step.id}
                className="group relative border-l border-rule pb-12 pl-8 last:pb-0 xl:border-l-0 xl:pt-12 xl:pb-0 xl:pl-0"
              >
                <span
                  aria-hidden="true"
                  data-sr="fade"
                  className={cn(
                    "absolute top-1.5 -left-[6px] xl:top-0 xl:left-0",
                    xlDelay[index],
                  )}
                >
                  <span className="block size-2.5 bg-ink transition-colors duration-300 can-hover-group:bg-proof" />
                </span>

                <div
                  data-sr="fade"
                  className={cn("flex flex-col gap-3 xl:gap-4", xlDelay[index])}
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-[length:clamp(2.5rem,2rem+1.5vw,3.5rem)] leading-none font-light tracking-[-0.03em] text-ink transition-colors duration-300 [font-optical-sizing:auto] can-hover-group:text-proof"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-heading text-ink">{step.title}</h3>
                  <p className="type-body max-w-[36ch] text-graphite">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
