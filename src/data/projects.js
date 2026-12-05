import Image from "next/image";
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
    slug: "previous-portfolio",
    title: "Previous Portfolio",
    kind: "Personal project",
    location: "",
    // Different from INDEPENDENT_ROLE on purpose: the About card lists only
    // the two website projects, while this appears in Selected work.
    role: "Personal project",
    featured: true,
    description:
      "My previous personal portfolio website, built with React and Tailwind CSS. It is responsive, and its contact form sends email through Formspree.",
    scope: ["Responsive layout", "Contact form with email through Formspree"],
    tags: ["React", "Tailwind CSS", "Formspree"],
    url: "https://jawad-ghulami-portfolio.vercel.app",
    visual: "portfolio",
    image: {
      desktop: {
        src: "/image/portifolioDesktop.webp",
        alt: "Previous portfolio home page: the greeting “Hi, I’m Jawad Ghulami”, a short web developer introduction, My Work and Contact Me buttons, and a photo of Jawad.",
        width: 1324,
        height: 618,
      },
      mobile: {
        src: "/image/portifolioMobile.webp",
        alt: "The same previous portfolio home page on a phone.",
        width: 248,
        height: 519,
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
    status: "Coming soon", // optional label; remove this line once it is live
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
