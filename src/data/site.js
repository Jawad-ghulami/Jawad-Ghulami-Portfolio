/**
 * Single source of truth for personal details and configurable URLs.
 * Leave a value as an empty string until you have the real one:
 * components render a link only when its value is non-empty.
 *
 * `nav` order must match the order of the sections on the homepage.
 * Hrefs start with "/#" so they work from any page (for example from
 * /projects), not only from the homepage.
 */

export const site = {
  name: "Jawad Ghulami",
  title: "Full-Stack Web Developer",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://jawad-ghulami-portfolio.vercel.app",
  email: "jawad.gh1@outlook.com",
  // Phone and WhatsApp share one number. whatsapp is digits only, as wa.me
  // requires (country code, no "+" or spaces).
  phone: "+93729784504",
  phoneDisplay: "+93 72 978 4504",
  whatsapp: "93729784504",
  locale: "en_NZ",
  /*
   * Where the contact form posts its JSON ({ name, email, subject,
   * message }). Set NEXT_PUBLIC_CONTACT_ENDPOINT in .env.local (or in your
   * host's environment settings) to the URL of a route or service that
   * sends the email. While it is empty the form does NOT pretend to send:
   * it tells the visitor and offers a pre-filled email instead.
   */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
  description:
    "Portfolio of Jawad Ghulami, a full-stack web developer building responsive websites with React, Next.js and Tailwind CSS, and developing backend skills.",
  links: {
    github: "https://github.com/jawad283",
    linkedin: "", // paste your LinkedIn profile URL here, e.g. "https://www.linkedin.com/in/your-name"
    resume: "", // e.g. "/jawad-ghulami-resume.pdf" once the file is in /public
  },
  nav: [
    { label: "Home", href: "/#home", id: "home" },
    { label: "Services", href: "/#services", id: "services" },
    { label: "Work", href: "/#work", id: "work" },
    { label: "About", href: "/#about", id: "about" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ],
};

/** wa.me link that opens a WhatsApp chat with Jawad, optionally pre-filled. */
export function whatsappHref(text = "") {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
