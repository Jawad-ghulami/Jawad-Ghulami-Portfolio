import {
  Briefcase,
  Layers,
  LayoutTemplate,
  Monitor,
  Search,
  Smartphone,
  Wrench,
} from "lucide-react";

/**
 * Services offered. Each `icon` is a lucide-react component.
 * Descriptions stay within the skills and projects you have confirmed.
 */

export const services = [
  {
    id: "frontend",
    title: "Frontend Web Development",
    description:
      "Interfaces built with React, Next.js and Tailwind CSS: clean structure, responsive layouts and careful attention to detail.",
    icon: Monitor,
  },
  {
    id: "full-stack",
    title: "Full-Stack Website Development",
    description:
      "Websites that need more than pages: form handling, API routes and email integrations, with backend and database functionality developed using modern web technologies.",
    icon: Layers,
  },
  {
    id: "business",
    title: "Business Websites",
    description:
      "Clear, professional websites for businesses, including quote or enquiry forms, as in my Apex Car Removal client project.",
    icon: Briefcase,
  },
  {
    id: "landing",
    title: "Landing Pages",
    description:
      "Focused single-page sites that present one offer or message clearly and make the next step easy to take.",
    icon: LayoutTemplate,
  },
  {
    id: "responsive",
    title: "Responsive Website Development",
    description:
      "Layouts planned for phones, tablets and desktops from the start, not shrunk down afterwards.",
    icon: Smartphone,
  },
  {
    id: "maintenance",
    title: "Website Maintenance and Improvements",
    description:
      "Updates, fixes and refinements for an existing website: layout changes, new sections, forms and content.",
    icon: Wrench,
  },
  {
    id: "seo",
    title: "Technical SEO Implementation",
    description:
      "A search-friendly foundation: semantic HTML, metadata, sitemap and a clean page structure and content.",
    icon: Search,
  },
];
