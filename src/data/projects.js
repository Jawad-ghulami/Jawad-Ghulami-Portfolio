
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
