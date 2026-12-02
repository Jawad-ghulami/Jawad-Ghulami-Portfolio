/*
 * FAQ content. Edit the wording here; the FAQ section renders whatever is in
 * this list, in this order.
 *
 * Each answer is a list of parts so some words can be real links:
 *   "plain text"                       text
 *   { type: "contact", text: "..." }   opens the contact modal
 *   { type: "email", text: "..." }     mailto link to site.email
 *   { type: "whatsapp", text: "..." }  opens a WhatsApp chat in a new tab
 *
 * Only confirmed facts belong here: no prices, timelines, availability,
 * languages or time zones.
 */
export const faqs = [
  {
    id: "website-types",
    question: "What types of websites do you develop?",
    answer: [
      "I build business websites, landing pages and full-stack websites that need forms, email or a database behind them. I have independently built two websites so far: Apex Car Removal, a real client website for a car removal business in New Zealand, and a website for a nail artist. I can also help improve and maintain an existing website.",
    ],
  },
  {
    id: "technologies",
    question: "Which technologies do you work with?",
    answer: [
      "Frontend development is my main focus: HTML, CSS, JavaScript, React, Next.js, Tailwind CSS and Bootstrap. I am still developing my backend skills, including Node.js, Express.js, PHP, MySQL, MongoDB, REST APIs and Next.js API routes. I also use Git and GitHub, and design tools such as Figma, Photoshop and Illustrator.",
    ],
  },
  {
    id: "custom-business-website",
    question: "Can you build a custom business website?",
    answer: [
      "Yes. Apex Car Removal is a real client project in New Zealand: a responsive business website with a quote request form, a purchase invoice form, email integration, SEO-focused page structure, and deployment with domain configuration. I start by understanding what the website needs to achieve, and then decide how to build it.",
    ],
  },
  {
    id: "responsive",
    question: "Do you develop responsive websites?",
    answer: [
      "Yes. I design layouts for phones, tablets and desktops from the beginning. I also check responsiveness, accessibility and usability to help ensure a consistent experience across devices.",
    ],
  },
  {
    id: "international-clients",
    question: "Can you work with international clients?",
    answer: [
      "Yes. I am happy to work with clients anywhere, and we can communicate by email or WhatsApp.",
    ],
  },
  {
    id: "discuss-project",
    question: "How can I discuss a project with you?",
    answer: [
      "Send a message through the ",
      { type: "contact", text: "contact form" },
      ", email me at ",
      { type: "email", text: "jawad.gh1@outlook.com" },
      ", or ",
      { type: "whatsapp", text: "chat on WhatsApp" },
      ". It helps to tell me what the website needs to do and who it is for.",
    ],
  },
];
