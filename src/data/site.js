export const site = {
  name: "Jawad Ghulami",
  title: "Full-Stack Web Developer",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://jawad-ghulami-portfolio.vercel.app",
  email: "jawad.gh1@outlook.com",

  phone: "+93729784504",
  phoneDisplay: "+93 72 978 4504",
  whatsapp: "93729784504",
  locale: "en_NZ",

  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
  description:
    "Portfolio of Jawad Ghulami, a full-stack web developer building responsive websites with React, Next.js and Tailwind CSS, and developing backend skills.",
  links: {
    github: "https://github.com/jawad283",
    linkedin: "https://www.linkedin.com/in/jawad-ghulami",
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
