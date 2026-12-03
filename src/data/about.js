/**
 * Content for the About, Process and Credibility sections.
 * Everything here comes from facts you have confirmed. Do not add years or
 * months of experience, results, certifications or testimonials.
 */

/** Projects with this role (see data/projects.js) count as independently built. */
export const INDEPENDENT_ROLE = "Independently built";
import Image from "next/image";

/**
 * Your portrait for the About section.
 *
 * WHERE TO PUT IT: save your photo as
 *   public/images/jawad-portrait.jpg
 * (create the public/images folder if needed). That file is served at
 * /images/jawad-portrait.jpg, the path below. If you use a different file
 * name or format (for example .webp), change `src` to match.
 *
 * Best results: portrait orientation, about 3:4, at least 900 x 1200 px,
 * head and shoulders, face in the upper half.
 *
 * Until the file exists (or if `src` is ""), a "JG" monogram placeholder is
 * shown at the same size, so nothing breaks. See AboutPortrait.js.
 */
export const portrait = {
  src: "/image/myPhoto.webp",
  alt: "Portrait of Jawad Ghulami",
};

export const about = {
  label: "About",
  statement: "I build websites that are modern, responsive and easy to use.",
  role: "Web Developer",
  focus: "Frontend development, with backend skills in development",
  paragraphs: [
    "I'm Jawad Ghulami, a web developer focused primarily on frontend development. I work with HTML, CSS, JavaScript, React, Next.js, Tailwind CSS and Bootstrap to build modern, responsive and user-friendly websites.",
    "I'm also developing my backend engineering skills, including Node.js, Express.js, PHP, MySQL, MongoDB, REST APIs and Next.js API routes. I aim to understand how the interface and the underlying functionality work together.",
  ],
  approach:
    "I like to understand what a website needs to achieve before deciding how to build it.",
};

/** The "Primary focus" card in the About grid. */
export const focusCard = {
  label: "Primary focus",
  badge: "Frontend",
  title: "Modern, responsive websites",
  description:
    "I build user-friendly websites with HTML, CSS, JavaScript, React, Next.js, Tailwind CSS and Bootstrap.",
};

/** The "Working style" card. The chips are decorative labels, not people. */
export const workingStyle = {
  label: "Working style",
  title: "From idea to build",
  chips: ["Your idea", "My build"],
};

/**
 * Technologies in the About grid (the drifting ticker and the stack card).
 * Names only: no levels, scores or percentages.
 */
export const aboutStacks = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Bootstrap",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "PHP",
    "MySQL",
    "MongoDB",
    "REST APIs",
    "Next.js API routes",
    "Email integrations",
  ],
};

export const processSteps = [
  {
    id: "discovery",
    title: "Discovery",
    description: "Understand the business, audience, goals and requirements.",
  },
  {
    id: "planning",
    title: "Planning",
    description:
      "Define the structure, pages, features and technical approach.",
  },
  {
    id: "design-development",
    title: "Design & Development",
    description:
      "Build the responsive interface and required functionality using appropriate web technologies.",
  },
  {
    id: "testing-refinement",
    title: "Testing & Refinement",
    description:
      "Test across screen sizes and check accessibility, usability and performance, with practical checks and refinements before launch.",
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "Handle deployment and domain configuration, then provide a clear handover.",
  },
];

export const principles = [
  {
    id: "responsive",
    title: "Responsive by default",
    description:
      "Layouts are planned for phones, tablets and desktops from the start, not shrunk down afterwards.",
  },
  {
    id: "accessible",
    title: "Accessible and usable",
    description:
      "Semantic markup, keyboard support and readable typography, so a website works for as many people as possible.",
  },
  {
    id: "honest-scope",
    title: "Honest scope",
    description:
      "I say clearly what I can build well and where I'm still learning, so expectations match what I deliver.",
  },
  {
    id: "communication",
    title: "Clear communication",
    description: "Plain language and clear expectations throughout a project.",
  },
];

/** Technologies this portfolio itself is built with. */
export const portfolioStack = [
  "Next.js",
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Framer Motion",
];

/** ["a"] -> "a", ["a", "b"] -> "a and b", ["a", "b", "c"] -> "a, b and c" */
export function joinWithAnd(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
