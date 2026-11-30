import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

/*
 * Services: a sticky heading on the left (desktop), hairline rows on the
 * right. Server component; only Reveal is a client component.
 *
 * Hover (hover-capable devices only): the number turns proof blue, the
 * text shifts 8px, a blue line draws along the row's top edge, and the
 * icon tile takes a soft peach tint. The rows
 * are not links, so there are no matching focus states.
 */

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-space bg-white"
    >
      <div className="container-page grid gap-14 xl:grid-cols-12 xl:gap-x-8">
        <div className="min-w-0 xl:col-span-5 xl:col-start-1">
          <div className="xl:sticky xl:top-32">
            <SectionHeading id="services-title" title="How I can help">
              From a single landing page to a website with forms, email and a
              database behind it.
            </SectionHeading>
          </div>
        </div>

        <ol className="min-w-0 border-b border-rule xl:col-span-7 xl:col-start-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.id}
                as="li"
                className="group relative border-t border-rule"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-proof transition-transform duration-500 ease-out-expo can-hover-group:scale-x-100"
                />
                <div className="grid grid-cols-[2.25rem_1fr_auto] gap-x-4 py-8 md:grid-cols-[4rem_1fr_auto] md:gap-x-8 md:py-10">
                  <span
                    aria-hidden="true"
                    className="type-note pt-2 text-mute transition-colors duration-300 can-hover-group:text-proof"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex min-w-0 flex-col gap-3 transition-transform duration-[450ms] ease-out-expo can-hover-group:translate-x-2">
                    <h3 className="type-heading text-ink">{service.title}</h3>
                    <p className="type-body max-w-[52ch] text-graphite">
                      {service.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-[2px] border border-rule bg-paper text-ink/70 transition-colors duration-300 can-hover-group:border-peach can-hover-group:bg-peach/30 can-hover-group:text-ink md:size-11"
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="size-5 md:size-6"
                    />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
