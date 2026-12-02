import { Plus } from "lucide-react";
import ContactLink from "@/components/ui/ContactLink";
import RevealHeading from "@/components/ui/RevealHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { faqs } from "@/data/faq";
import { site, whatsappHref } from "@/data/site";

/*
 * FAQ (id="faq"): an accordion built on native <details>/<summary>.
 *
 * Why native: it works without JavaScript, the browser provides keyboard
 * support (Tab to a question, Enter or Space to open or close) and
 * announces expanded/collapsed state, and there is no client code to
 * fail. Opening plays a short fade-and-lift on the answer (globals.css,
 * "FAQ"), disabled by reduced motion. Closing is instant: <details> cannot
 * animate closing without JavaScript.
 *
 * Answers come from data/faq.js. Parts of an answer can be live links:
 * the contact form link opens the existing contact modal (ContactLink).
 *
 * Not in the navbar by design. Server component; ContactLink is the only
 * client piece, and the scroll reveal is the same progressive-enhancement
 * ScrollReveal used by the other sections (content visible by default).
 */

const linkClass =
  "text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-200 can-hover:decoration-accent";

function AnswerPart({ part }) {
  if (typeof part === "string") return part;

  if (part.type === "contact") {
    return (
      <ContactLink className={linkClass}>
        {part.text}
      </ContactLink>
    );
  }

  if (part.type === "email") {
    return (
      <a href={`mailto:${site.email}`} className={linkClass}>
        {part.text}
      </a>
    );
  }

  if (part.type === "whatsapp") {
    return (
      <a
        href={whatsappHref()}
        className={linkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {part.text}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return part.text ?? null;
}

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-space border-t border-rule bg-paper"
    >
      <div className="container-page grid gap-10 xl:grid-cols-12 xl:gap-x-12">
        <RevealHeading
          id="faq-title"
          label="FAQ"
          title="Questions, answered"
          className="xl:col-span-4"
        >
          Quick answers about what I build, the technologies I use and how to
          get in touch.
        </RevealHeading>

        <ScrollReveal as="div" className="min-w-0 xl:col-span-8">
          <ul className="flex flex-col gap-3">
            {faqs.map((item, index) => (
              <li
                key={item.id}
                data-sr="fade"
                style={{ "--i": index }}
                className="min-w-0"
              >
                <details className="group rounded-2xl border border-ink/10 bg-white transition-colors duration-300 open:border-accent/40 open:bg-white can-hover:border-ink/25">
                  <summary className="type-heading flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-6 py-5 text-ink marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/15 text-accent transition-[rotate,background-color,border-color,color] duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-white"
                    >
                      <Plus className="size-4" strokeWidth={1.5} />
                    </span>
                  </summary>
                  <div
                    data-faq-answer=""
                    className="type-body-l max-w-[62ch] px-6 pb-6 text-graphite sm:px-7 sm:pb-7"
                  >
                    <p>
                      {item.answer.map((part, partIndex) => (
                        <AnswerPart key={partIndex} part={part} />
                      ))}
                    </p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
