import { ArrowRight } from "lucide-react";
import ContactLink from "@/components/ui/ContactLink";
import RevealHeading from "@/components/ui/RevealHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/*
 * Services ("How I can help"): a heading composition on top and a grid of
 * service cards below. Server component; Reveal, RevealHeading and
 * ContactLink are the only client parts.
 *
 * Grid (xl, 12 columns): rows of 2, 3 and 2 cards for the seven services
 * in data/services.js. Below xl it is one column, then two columns from
 * 810px. If the number of services changes, update `spans` below (the
 * fallback is a single-column span of 4).
 *
 * Each card has a real action: "Discuss this" opens the contact modal with
 * the subject pre-filled ("Enquiry: <service>"). Without JavaScript the
 * link goes to the Contact section.
 *
 * Hover (hover-capable devices only; keyboard focus gets the same accent
 * line): the card lifts 4px, its border takes the accent colour, the icon
 * tile fills with the accent colour, an accent line draws along the
 * bottom edge, and the arrow moves. The lift uses the CSS `translate`
 * property, so it never conflicts with Reveal's entrance transform.
 */

// Literal class strings so Tailwind can detect them. Index = card order.
const spans = [
  "xl:col-span-6",
  "xl:col-span-6",
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-6",
  "xl:col-span-6",
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-space border-y border-rule bg-stone"
    >
      <div className="container-page flex flex-col gap-10 md:gap-12">
        <div className="grid items-end gap-6 xl:grid-cols-12 xl:gap-x-8">
          <div className="min-w-0 xl:col-span-8">
            <RevealHeading
              id="services-title"
              label="Services"
              title="How I can help"
              titleClassName="type-display-l text-ink"
            />
          </div>
          <Reveal
            delay={0.2}
            className="min-w-0 xl:col-span-4 xl:col-start-9"
          >
            <p className="type-body-l max-w-[40ch] text-graphite">
              From a single landing page to a website with forms, email and a
              database behind it.
            </p>
          </Reveal>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-12">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal
                key={service.id}
                as="li"
                delay={(index % 3) * 0.08}
                className={cn(
                  "group relative flex min-w-0 flex-col gap-5 border border-rule bg-white p-6 transition-[translate,border-color,box-shadow] duration-500 ease-out-expo focus-within:border-accent/50 md:p-7",
                  "can-hover:-translate-y-1 can-hover:border-accent/50 can-hover:shadow-[0_18px_36px_-24px_rgba(31,27,23,0.35)]",
                  index === services.length - 1 && "md:max-xl:col-span-2",
                  spans[index] ?? "xl:col-span-4"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-[2px] bg-sage-tint text-sage-deep transition-colors duration-300 group-focus-within:bg-accent group-focus-within:text-white can-hover-group:bg-accent can-hover-group:text-white"
                  >
                    <Icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="type-note pt-1 text-mute transition-colors duration-300 group-focus-within:text-accent can-hover-group:text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="type-heading text-ink">{service.title}</h3>
                  <p className="type-body max-w-[52ch] text-graphite">
                    {service.description}
                  </p>
                </div>

                <ContactLink
                  subject={`Enquiry: ${service.title}`}
                  className="type-ui mt-auto inline-flex items-center gap-2 self-start pt-1 text-accent underline decoration-accent/30 underline-offset-4 transition-colors can-hover:decoration-accent"
                >
                  Discuss this
                  <span className="sr-only">: {service.title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 ease-out-expo can-hover-group:translate-x-1 group-focus-within:translate-x-1"
                  />
                </ContactLink>

                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-focus-within:scale-x-100 can-hover-group:scale-x-100"
                />
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
