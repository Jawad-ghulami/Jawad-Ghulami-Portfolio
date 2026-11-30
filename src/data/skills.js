/**
 * Skills and tools.
 *
 * `marqueeItems` is the ticker vocabulary: the skills you listed, in a
 * deliberate order. Keep it honest: only list what you can stand behind.
 *
 * `expertise` feeds the Expertise section. `status` is shown under a
 * column title; `usedInProjects` marks technologies used across the
 * projects as a whole (currently JavaScript, React, Next.js and Tailwind
 * CSS). Only flag a technology that genuinely applies to your projects as
 * a group, and review the flags when you add a project.
 */

export const marqueeItems = [
  "Frontend Development",
  "Backend Development",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PHP",
  "MySQL",
  "MongoDB",
  "Responsive Design",
  "Technical SEO",
];

export const expertise = [
  {
    id: "frontend",
    title: "Frontend",
    status: "Primary focus",
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript", usedInProjects: true },
      { name: "React", usedInProjects: true },
      { name: "Next.js", usedInProjects: true },
      { name: "Tailwind CSS", usedInProjects: true },
      { name: "Bootstrap" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    status: "Developing",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "PHP" },
      { name: "REST APIs" },
      { name: "Next.js API routes" },
      { name: "Email integrations" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    status: "Developing",
    items: [{ name: "MySQL" }, { name: "MongoDB" }],
  },
  {
    id: "tools",
    title: "Tools and workflow",
    status: null,
    items: [
      { name: "Git and GitHub" },
      { name: "Figma" },
      { name: "Photoshop" },
      { name: "Illustrator" },
      { name: "Technical SEO" },
      { name: "Website deployment and hosting" },
      { name: "Domain configuration" },
      { name: "AI tools and automation" },
    ],
  },
];
