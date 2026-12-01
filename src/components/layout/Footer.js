import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, whatsappHref } from "@/data/site";

/*
 * Footer: separate from the Contact section. A dark band with the name,
 * a short description, page links, contact and social links, and a
 * copyright line. The year is generated when the page renders, so it
 * never goes stale. Social links render only when configured in
 * data/site.js (LinkedIn appears once its URL is set).
 * Server component, no client JavaScript.
 */

const linkClass =
  "type-body inline-flex items-center gap-2 text-paper/75 transition-colors duration-300 can-hover:text-accent-soft focus-visible:text-accent-soft";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="relative bg-footer text-paper">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-sage to-transparent"
      />
      <div className="container-page grid gap-12 py-14 md:grid-cols-2 xl:grid-cols-12 xl:gap-x-8 xl:py-20">
        <div className="flex flex-col gap-5 xl:col-span-5">
          <p className="type-heading text-paper">{site.name}</p>
          <p className="type-body max-w-[40ch] text-paper/65">
            A web developer building modern, responsive and user-friendly
            websites with React, Next.js and Tailwind CSS, and developing
            backend skills.
          </p>
        </div>

        <nav aria-label="Footer" className="xl:col-span-2 xl:col-start-7">
          <h2 className="type-note mb-4 text-paper/60">Pages</h2>
          <ul className="flex flex-col gap-3">
            {site.nav.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="xl:col-span-4 xl:col-start-9">
          <h2 className="type-note mb-4 text-paper/60">Get in touch</h2>
          <ul className="flex flex-col gap-3">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`} className={linkClass}>
                <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />
                WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            {site.links.linkedin ? (
              <li>
                <a
                  href={site.links.linkedin}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name="linkedin" />
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
            {site.links.github ? (
              <li>
                <a
                  href={site.links.github}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name="github" />
                  GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <p className="container-page type-note py-6 text-paper/55">
          &copy; {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
