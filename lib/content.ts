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
  tags: string[];
};

export const services: Service[] = [
  {
    id: "design",
    title: "Web Design",
    description: "I turn your brand into page layouts, typography and motion, then build a clickable prototype so you can try the design before development.",
    tags: ["UI", "UX", "Motion", "Design systems"],
  },
  {
    id: "development",
    title: "Web Development",
    description: "I build fast, accessible websites with Next.js and connect a content editor so you can update pages yourself.",
    tags: ["Next.js", "GSAP", "CMS", "A11y"],
  },
  {
    id: "mobile",
    title: "Mobile Experience",
    description: "I adapt navigation, forms and interactions for smaller screens, then test how they feel on touch devices.",
    tags: ["Responsive", "Touch", "PWA", "Perf"],
  },
  {
    id: "launch",
    title: "Launch & Support",
    description: "I set up hosting, search metadata and analytics, check the site before launch and help you make updates after it goes live.",
    tags: ["Hosting", "Analytics", "SEO", "QA"],
  },
];

export const processSteps = {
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
  projects: [
    {
      title: "Studio Vale",
      purpose: "Studio Vale homepage featuring a model portrait and a link to book a shoot",
      category: "Photography portfolio",
      year: "2026",
      image: "/work/studio-vale-photography-portfolio.webp",
      href: "https://portfolio-models-seven.vercel.app/",
    },
    {
      title: "Thornfield Woods",
      purpose: "Sales site for homes in a pine forest",
      category: "Real estate website",
      year: "2026",
      image: "/work/thornfield-woods-real-estate.webp",
      href: "https://portfolio-houses.vercel.app/",
    },
    {
      title: "ClientOS",
      purpose: "ClientOS dashboard showing leads, clients and upcoming meetings",
      category: "Social media marketing agency CRM",
      year: "2026",
      image: "/work/clientos-agency-crm.webp",
      href: "https://portfolio-crm-qqld.vercel.app/",
    },
    {
      title: "Vesper",
      purpose: "Vesper furniture homepage featuring a cream sofa in a softly lit living room at dusk",
      category: "Furniture website",
      year: "2026",
      image: "/work/vesper-furniture-website.webp",
      href: "https://portfolio-fournitures.vercel.app/",
    },
    {
      title: "Jouci",
      purpose: "Landing page for a cold-pressed juice brand",
      category: "Juice brand landing page",
      year: "2026",
      image: "/work/jouci-juice-landing-page.webp",
      href: "https://portfolio-juice.vercel.app/",
    },
    {
      title: "MindCare",
      purpose: "Website for booking and managing mental health appointments",
      category: "Healthcare booking platform",
      year: "2026",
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
