export const studio = {
  name: "HONOR Web Studios",
  founder: "Sharaf Naai",
  location: "Morocco",
  email: "charafeddinenaai@gmail.com",
  whatsapp: "https://wa.me/212681679598",
  github: "https://github.com/sharaf-naai",
  linkedin: "https://www.linkedin.com/in/charaf-e-naai-3970b4219",
};

export function whatsappLink(fr: boolean) {
  const message = fr
    ? "Bonjour HONOR, j'aimerais échanger avec vous au sujet d'un projet web."
    : "Hello HONOR, I'd love to discuss a website project with you.";
  return `${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = {
  links: [
    { numeral: "I", label: "Selected Works", fr: "Projets sélectionnés", href: "#work" },
    { numeral: "II", label: "The Studio", fr: "Le Studio", href: "#studio" },
    { numeral: "III", label: "Expertise", fr: "Expertises", href: "#services" },
    { numeral: "IV", label: "The Approach", fr: "Notre approche", href: "#process" },
    { numeral: "V", label: "Contact", fr: "Contact", href: "#contact" },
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
    description: "We translate your brand into type, composition and motion. A working prototype lets you try the navigation before development begins.",
  },
  {
    id: "development",
    title: "Web Development",
    description: "We build websites, booking systems and client dashboards with Next.js. When you need to edit pages yourself, we include a content editor.",
  },
  {
    id: "mobile",
    title: "Responsive Design",
    description: "We refine the crop of each image, the rhythm of the type and the way menus and forms work on every screen.",
  },
  {
    id: "launch",
    title: "SEO & Launch",
    description: "We set up hosting and analytics, write page titles and descriptions, and check that search engines can find your pages.",
  },
];

export const processSteps = [
  {
    title: "Discovery",
    statement: "Every project begins with a conversation.",
    description: "We explore your brand, your audience and the ambitions behind your project. Together, we establish what the website needs to achieve and what makes your brand distinct.",
    label: "Research / Strategy / Positioning",
  },
  {
    title: "Direction",
    statement: "A vision takes shape.",
    description: "We establish the visual language of your website through typography, photography, composition and motion. You see the creative direction before development begins.",
    label: "Art direction / Visual language / Prototyping",
  },
  {
    title: "Creation",
    statement: "Every detail earns its place.",
    description: "We design and develop your website, refining each interaction, layout and transition. You remain involved throughout, with regular previews and opportunities for feedback.",
    label: "Design / Development / Interaction",
  },
  {
    title: "Launch",
    statement: "Ready for the world.",
    description: "We test performance, accessibility and responsiveness across devices before launch. Once live, we provide the guidance and support you need to manage your website confidently.",
    label: "Testing / Deployment / Support",
  },
];

export const projects = {
  "studio-vale": {
    title: "Studio Vale",
    image: "/work/studio-vale-photography-portfolio.webp",
    href: "https://portfolio-models-seven.vercel.app/",
  },
  "thornfield-woods": {
    title: "Thornfield Woods",
    image: "/work/thornfield-woods-real-estate.webp",
    href: "https://portfolio-houses.vercel.app/",
  },
  "clientos": {
    title: "ClientOS",
    image: "/work/clientos-agency-crm.webp",
    href: "https://portfolio-crm-qqld.vercel.app/",
  },
  "vesper": {
    title: "Vesper",
    image: "/work/vesper-furniture-website.webp",
    href: "https://portfolio-fournitures.vercel.app/",
  },
  "jouci": {
    title: "Jouci",
    image: "/work/jouci-juice-landing-page.webp",
    href: "https://portfolio-juice.vercel.app/",
  },
  "mindcare": {
    title: "MindCare",
    image: "/work/mindcare-appointment-booking.webp",
    href: "https://portfolio-healthcare.vercel.app/",
  },
};

export const footer = {
  socials: [
    { label: "GitHub", href: studio.github },
    { label: "LinkedIn", href: studio.linkedin },
  ],
};
