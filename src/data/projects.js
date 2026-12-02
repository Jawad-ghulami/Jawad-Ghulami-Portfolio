/**
 * Project data: the single source of truth for the homepage Selected work
 * section and the /projects page.
 *
 * Adding a project: append one object to `projects`. The homepage shows
 * only projects with `featured: true`; /projects shows all of them.
 * Layout alternates automatically, and no count is hardcoded anywhere.
 *
 * Fields
 *   slug        unique id, used in element ids
 *   title       project name
 *   kind        short type label, e.g. "Client project"
 *   location    optional, shown in the mono meta line
 *   role        how you were involved
 *   featured    true to show the project on the homepage
 *   description one or two sentences. Only confirmed facts.
 *   scope       optional list of confirmed work items
 *   tags        technology labels
 *   url         live site URL. Leave "" until you have it: no link or
 *               "View site" chip is rendered while it is empty.
 *   visual      which original placeholder to show until a screenshot
 *               exists: "apex" or "nail"
 *   image       screenshots. Leave src "" to show the placeholder.
 *
 * Adding screenshots: put the files in
 *   public/projects/<slug>/desktop.webp   (about 1600 x 1000)
 *   public/projects/<slug>/mobile.webp    (about 780 x 1688)
 * then set, for example:
 *   desktop: { src: "/projects/apex-car-removal/desktop.webp",
 *              alt: "Describe what the screenshot shows" }
 * Optional per image: width and height (the file's real pixel size) make
 * the frame match the screenshot's proportions instead of the default
 * 16:10 / 780:1688. mockup: true on the mobile image means the file
 * already includes a phone frame with transparent corners.
 * Use local files in /public; remote images would need next.config changes.
 */

export const projects = [
  {
    slug: "apex-car-removal",
    title: "Apex Car Removal",
    kind: "Client project",
    location: "Waikato and Bay of Plenty, New Zealand",
    role: "Independently built",
    featured: true,
    description:
      "A website for a car removal business serving Waikato and Bay of Plenty, New Zealand.",
    scope: [
      "Responsive business website",
      "Quote request form",
      "Purchase invoice form",
      "Email integration",
      "SEO-focused page structure and content",
      "Website deployment and domain configuration",
    ],
    tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    url: "", // add the live URL when you have it
    visual: "apex",
    image: {
      desktop: {
        src: "/image/desktop.webp",
        alt: "Apex Car Removal home page: the headline “Any car. Any condition. Cash today.”, Get free quote and Call now buttons, and a photo of a tow truck carrying a car.",
        width: 1337,
        height: 615,
      },
      mobile: {
        src: "/image/mobile.webp",
        alt: "The same Apex Car Removal home page on a phone.",
        width: 251,
        height: 516,
        mockup: true,
      },
    },
  },
  {
    slug: "nail-artist-website",
    title: "Nail Artist Website",
    kind: "Website project",
    location: "",
    role: "Independently built",
    featured: true,
    description:
      "A website I built for a nail artist, using the same main technology stack as the Apex Car Removal project.",
    scope: [],
    tags: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    url: "", // add the live URL when you have it
    visual: "nail",
    image: {
      desktop: { src: "", alt: "" },
      mobile: { src: "", alt: "" },
    },
  },
];

/** Projects shown on the homepage. */
export const featuredProjects = projects.filter((project) => project.featured);
