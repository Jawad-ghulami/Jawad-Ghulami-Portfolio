import { Mail, MessageCircle, Phone, Download } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, whatsappHref } from "@/data/site";

/*
 * Contact (id="contact"): a light section with the contact form built in,
 * next to the direct ways to reach me. The "Contact" buttons elsewhere on
 * the site open the same form in a modal; this section is where they land
 * without JavaScript. The form is the one ContactForm component, so there
 * is a single set of fields, validation and sending logic.
 *
 * Only configured links render: LinkedIn and the résumé appear once their
 * URLs are set in data/site.js. The footer is a separate component
 * (components/layout/Footer.js).
 * Server component; Reveal and ContactForm are client components.
 */

function Row({ icon, label, detail, href, external = false, download = false }) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center gap-4 border-t border-rule py-4 text-ink transition-colors duration-300 last:border-b can-hover:text-accent"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        <span className="grid size-10 shrink-0 place-items-center bg-accent-tint text-accent">
          {icon}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="type-note text-mute">{label}</span>
          <span className="type-body-l min-w-0 break-words">{detail}</span>
        </span>
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    </li>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-space relative border-t border-rule bg-paper"
    >
      <div className="container-page grid gap-12 xl:grid-cols-12 xl:gap-x-12">
        <div className="flex min-w-0 flex-col gap-7 xl:col-span-5">
          <Reveal className="type-note flex items-center gap-3 text-mute">
            <span aria-hidden="true" className="flex gap-0.5">
              <span className="size-1.5 bg-accent" />
              <span className="size-1.5 bg-sage" />
            </span>
            Contact
          </Reveal>

          <Reveal delay={0.1}>
            <h2 id="contact-title" className="type-display-l text-ink">
              Have a project in mind?
            </h2>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-8">
            <p className="type-body-l max-w-[44ch] text-graphite">
              For freelance work or employment opportunities, send a message
              with the form, or reach me directly by email, phone or WhatsApp.
            </p>

            <ul>
              <Row
                icon={<Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />}
                label="Email"
                detail={site.email}
                href={`mailto:${site.email}`}
              />
              <Row
                icon={<Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />}
                label="Phone"
                detail={site.phoneDisplay}
                href={`tel:${site.phone}`}
              />
              <Row
                icon={<MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />}
                label="WhatsApp"
                detail="Chat on WhatsApp"
                href={whatsappHref("Hi Jawad, I found your portfolio and would like to talk about a project.")}
                external
              />
              {site.links.linkedin ? (
                <Row
                  icon={<SocialIcon name="linkedin" />}
                  label="LinkedIn"
                  detail="Connect on LinkedIn"
                  href={site.links.linkedin}
                  external
                />
              ) : null}
              {site.links.github ? (
                <Row
                  icon={<SocialIcon name="github" />}
                  label="GitHub"
                  detail="github.com/jawad283"
                  href={site.links.github}
                  external
                />
              ) : null}
              {site.links.resume ? (
                <Row
                  icon={<Download aria-hidden="true" className="size-4" strokeWidth={1.5} />}
                  label="Résumé"
                  detail="Download résumé"
                  href={site.links.resume}
                  download
                />
              ) : null}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="min-w-0 xl:col-span-7">
          <div className="relative border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(31,27,23,0.35)] sm:p-9">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-accent"
            />
            <h3 className="type-heading mb-6 text-ink">
              Send me a message
            </h3>
            <ContactForm variant="inline" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
