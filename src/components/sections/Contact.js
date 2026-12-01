import { ArrowUpRight, Download, Mail } from "lucide-react";
import ContactTrigger from "@/components/ui/ContactTrigger";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/*
 * Contact (id="contact"): a dark band at the end of the page, and the
 * fallback for every "Contact" button. Those buttons open the contact
 * modal; this section is where they land without JavaScript, and it lists
 * the direct ways to reach me.
 *
 * Only configured links render: LinkedIn and the résumé appear once
 * their URLs are set in data/site.js. Nothing here is a placeholder.
 * Server component; Reveal and ContactTrigger are client components.
 */

const rowClass =
  "group flex items-center justify-between gap-4 border-t border-paper/15 py-4 text-paper transition-colors duration-300 last:border-b can-hover:text-accent-soft";

function Row({ icon: Icon, label, href, external = false, download = false }) {
  return (
    <li>
      <a
        href={href}
        className={rowClass}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...(download ? { download: "" } : {})}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
          <span className="type-body-l min-w-0 break-words">{label}</span>
          {external ? (
            <span className="sr-only"> (opens in a new tab)</span>
          ) : null}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-out-expo can-hover-group:translate-x-0.5 can-hover-group:-translate-y-0.5"
        />
      </a>
    </li>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-theme="dark"
      className="section-space relative overflow-hidden bg-footer text-paper"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-sage to-transparent"
      />

      <div className="container-page grid gap-12 xl:grid-cols-12 xl:gap-x-8">
        <div className="flex min-w-0 flex-col gap-7 xl:col-span-7">
          <Reveal className="type-note flex items-center gap-3 text-paper/70">
            <span aria-hidden="true" className="flex gap-0.5">
              <span className="size-1.5 bg-accent-soft" />
              <span className="size-1.5 bg-sage" />
            </span>
            Contact
          </Reveal>

          <Reveal delay={0.1}>
            <h2 id="contact-title" className="type-display-l text-paper">
              Have a project in mind?
            </h2>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-8">
            <p className="type-body-l max-w-[48ch] text-paper/75">
              For freelance work or employment opportunities, send me a
              message. I will reply by email.
            </p>
            <div>
              <ContactTrigger variant="onDark" icon="right">
                Send a message
              </ContactTrigger>
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={0.3}
          className="min-w-0 xl:col-span-4 xl:col-start-9 xl:self-end"
        >
          <h3 className="type-note mb-4 text-paper/70">Or reach me directly</h3>
          <ul>
            <Row icon={Mail} label={site.email} href={`mailto:${site.email}`} />
            {site.links.github ? (
              <Row
                icon={ArrowUpRight}
                label="GitHub"
                href={site.links.github}
                external
              />
            ) : null}
            {site.links.linkedin ? (
              <Row
                icon={ArrowUpRight}
                label="LinkedIn"
                href={site.links.linkedin}
                external
              />
            ) : null}
            {site.links.resume ? (
              <Row
                icon={Download}
                label="Download résumé"
                href={site.links.resume}
                download
              />
            ) : null}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
