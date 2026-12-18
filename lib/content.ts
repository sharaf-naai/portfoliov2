// All copy lives here. Text wrapped in *asterisks* renders as the serif italic accent.

// Personal details (from my-info.md).
export const me = {
  name: "Sharaf N.", // nav logo and page title
  signature: "Sharaf Naai", // the big hand-signed name in the hero
  title: "Web developer",
  location: "Morocco",
  email: "charafeddinenaai@gmail.com",
  whatsapp: "https://wa.me/212681679598",
  github: "https://github.com/sharaf-naai",
  linkedin: "https://www.linkedin.com/in/charaf-e-naai-3970b4219",
};

export const brand = me.name;

export const nav = {
  links: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Let's talk", href: "#contact" },
};

export const hero = {
  label: `${me.title} · Based in ${me.location}`,
  hint: "Move your cursor. Make your mark.",
  line1: "Made to look good.",
  line2: "Built to feel different.",
  disciplines: "Design / Development / Interaction",
  body: "I design and build distinctive websites for people and brands with a point of view. Considered from the first click to the final detail.",
  cta: { label: "Get in touch", href: "#contact" },
  link: { label: "View my work", href: "#work" },
  scroll: "Scroll to discover",
};

export const marquee = [
  "Motion",
  "Copywriting",
  "Design systems",
  "Interaction",
  "Art direction",
  "Prototyping",
  "Development",
  "Brand",
];

export const studio = {
  label: "01 / About",
  badge: "Live file",
  start: "Most sites get looked at.",
  end: "Mine get *played with.*",
  learnMore: "Learn more",
  collaborators: ["Design", "Build"],
};

export const whatWeDo = {
  label: "02 / Services",
  meta: "Four disciplines, one developer",
  heading: "What I do",
};

export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  meta: string;
  bg: "cream" | "accent" | "ink";
};

export const services: Service[] = [
  {
    id: "design",
    title: "Web Design",
    description: "I turn your brand into page layouts, typography and motion, then build a clickable prototype so you can try the design before development.",
    tags: ["UI", "UX", "Motion", "Design systems"],
    meta: "Figma · Prototypes",
    bg: "cream",
  },
  {
    id: "development",
    title: "Development",
    description: "I build fast, accessible websites with Next.js and connect a content editor so you can update pages yourself.",
    tags: ["Next.js", "GSAP", "CMS", "A11y"],
    meta: "Code · Performance",
    bg: "accent",
  },
  {
    id: "mobile",
    title: "Mobile Experience",
    description: "I adapt navigation, forms and interactions for smaller screens, then test how they feel on touch devices.",
    tags: ["Responsive", "Touch", "PWA", "Perf"],
    meta: "Thumbs · Gestures",
    bg: "ink",
  },
  {
    id: "launch",
    title: "Launch & Support",
    description: "I set up hosting, search metadata and analytics, check the site before launch and help you make updates after it goes live.",
    tags: ["Hosting", "Analytics", "SEO", "QA"],
    meta: "Ship · Measure",
    bg: "cream",
  },
];

export const process = {
  link: { label: "View process", href: "#process" },
  band: "One person from the first call to launch day",
  bandCta: { label: "Book a call", href: "#contact" },
};

export const processSteps = {
  label: "03 / Process",
  meta: "4 steps · first call to launch",
  heading: "How I *work*",
  intro: "A simple, transparent process. You always know what's happening and what comes next.",
  steps: [
    {
      title: "Discover",
      description: "A call to understand your goals, your audience and what success looks like. You get a clear scope and timeline.",
      duration: "Week 1",
    },
    {
      title: "Design",
      description: "Moodboards, wireframes, then full designs. We iterate together until it looks and feels right.",
      duration: "Weeks 1–3",
    },
    {
      title: "Build",
      description: "Hand-coded, responsive and fast. A live preview link lets you follow the progress as it comes together.",
      duration: "Weeks 3–6",
    },
    {
      title: "Launch",
      description: "Testing, deployment and a walkthrough so you can edit it yourself. I stick around after go-live.",
      duration: "Week 6+",
    },
  ],
};

export const work = {
  label: "04 / Projects",
  meta: "Recent projects",
  heading: "Selected *work*",
  intro: "A handful of things I've built recently. Made to be remembered, not just visited.",
  projects: [
    {
      title: "Studio Vale",
      purpose: "Studio Vale homepage featuring a model portrait and a link to book a shoot",
      category: "Model photography studio",
      year: "2026",
      image: "/work/models.webp",
      href: "https://portfolio-models-seven.vercel.app/",
    },
    {
      title: "Thornfield Woods",
      purpose: "Sales site for homes in a pine forest",
      category: "Real estate",
      year: "2026",
      image: "/work/houses.webp",
      href: "https://portfolio-houses.vercel.app/",
    },
    {
      title: "ClientOS",
      purpose: "ClientOS dashboard showing leads, clients and upcoming meetings",
      category: "Social media marketing agency CRM",
      year: "2026",
      image: "/work/clientos.webp",
      href: "https://portfolio-crm-qqld.vercel.app/",
    },
    {
      title: "Vesper",
      purpose: "Vesper furniture homepage featuring a cream sofa in a softly lit living room at dusk",
      category: "A furniture house after dusk",
      year: "2026",
      image: "/work/fournitures.webp",
      href: "https://portfolio-fournitures.vercel.app/",
    },
    {
      title: "Jouci",
      purpose: "Landing page for a cold-pressed juice brand",
      category: "Brand site",
      year: "2026",
      image: "/work/juice.webp",
      href: "https://portfolio-juice.vercel.app/",
    },
    {
      title: "MindCare",
      purpose: "Website for booking and managing mental health appointments",
      category: "Healthcare booking and management",
      year: "2026",
      image: "/work/healthcare.webp",
      href: "https://portfolio-healthcare.vercel.app/",
    },
  ],
};

export const footer = {
  heading: "Let's *talk.*",
  intro: `Got a project or an opportunity? Tell me about it.`,
  email: me.email,
  socials: [
    { label: "GitHub", href: me.github },
    { label: "LinkedIn", href: me.linkedin },
    { label: "WhatsApp", href: me.whatsapp },
  ],
  copyright: `© ${new Date().getFullYear()} ${me.name}. Based in ${me.location}.`,
  clear: "Clear canvas",
};
