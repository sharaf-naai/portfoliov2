// Personal details (from my-info.md).
export const me = {
  signature: "Sharaf Naai", // the big hand-signed name in the hero
  location: "Morocco",
  email: "charafeddinenaai@gmail.com",
  whatsapp: "https://wa.me/212681679598",
  github: "https://github.com/sharaf-naai",
  linkedin: "https://www.linkedin.com/in/charaf-e-naai-3970b4219",
};

export const nav = {
  links: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
};

export type Service = {
  id: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: "design",
    title: "Web Design",
    description: "I design the layout, typography and animations around your brand. You can try the navigation in a clickable prototype before I write code.",
  },
  {
    id: "development",
    title: "Web Development",
    description: "I build websites and web apps with Next.js, including booking systems and client dashboards. I can add a content editor so you can update pages yourself.",
  },
  {
    id: "mobile",
    title: "Responsive Design",
    description: "I adapt menus, images and forms to each screen size and test tasks like booking an appointment on a phone.",
  },
  {
    id: "launch",
    title: "SEO & Launch",
    description: "I set up hosting and analytics, write page titles and descriptions, and check that search engines can find your pages.",
  },
];

export const processSteps = {
  steps: [
    {
      title: "Scope",
      description: "We agree on what visitors need to do, which pages and features to build, and when to launch.",
      duration: "Week 1",
    },
    {
      title: "Design",
      description: "You review the page layouts and try the main steps a customer would take, from the first visit to an enquiry.",
      duration: "Weeks 1–3",
    },
    {
      title: "Build",
      description: "I send you a preview link so you can test the site on your phone and computer as I build it.",
      duration: "Weeks 3–6",
    },
    {
      title: "Launch",
      description: "I test the links and forms, publish the site and show you how to update it. I’m available for changes after launch.",
      duration: "Week 6+",
    },
  ],
};

export const work = {
  projects: [
    {
      title: "Studio Vale",
      purpose: "Studio Vale homepage featuring a model portrait and a link to book a shoot",
      category: "Photography portfolio with a booking link",
      image: "/work/studio-vale-photography-portfolio.webp",
      href: "https://portfolio-models-seven.vercel.app/",
    },
    {
      title: "Thornfield Woods",
      purpose: "Sales site for homes in a pine forest",
      category: "Real estate website for homes in a pine forest",
      image: "/work/thornfield-woods-real-estate.webp",
      href: "https://portfolio-houses.vercel.app/",
    },
    {
      title: "ClientOS",
      purpose: "ClientOS dashboard showing leads, clients and upcoming meetings",
      category: "Agency CRM for tracking leads, clients and meetings",
      image: "/work/clientos-agency-crm.webp",
      href: "https://portfolio-crm-qqld.vercel.app/",
    },
    {
      title: "Vesper",
      purpose: "Vesper furniture homepage featuring a cream sofa in a softly lit living room at dusk",
      category: "Furniture brand website",
      image: "/work/vesper-furniture-website.webp",
      href: "https://portfolio-fournitures.vercel.app/",
    },
    {
      title: "Jouci",
      purpose: "Landing page for a cold-pressed juice brand",
      category: "Landing page for cold-pressed juices",
      image: "/work/jouci-juice-landing-page.webp",
      href: "https://portfolio-juice.vercel.app/",
    },
    {
      title: "MindCare",
      purpose: "Website for booking and managing mental health appointments",
      category: "Mental health appointment booking and management",
      image: "/work/mindcare-appointment-booking.webp",
      href: "https://portfolio-healthcare.vercel.app/",
    },
  ],
};

export const footer = {
  socials: [
    { label: "GitHub", href: me.github },
    { label: "LinkedIn", href: me.linkedin },
    { label: "WhatsApp", href: me.whatsapp },
  ],
};
