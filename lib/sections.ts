import { works } from "./navigation";
import type { Language } from "./seo";

const paths = { works };
const copy = {
  en: {
    works: ["Our Work", "Web Design & Creative Development Portfolio", "Browse concept projects and interactive prototypes across fragrance, architecture, retail and software. Explore HONOR’s approach to art direction, interface design and creative development."],
  },
  fr: {
    works: ["Nos projets", "Portfolio de design web et développement créatif", "Des concepts et prototypes pour la parfumerie, l’architecture et l’horlogerie illustrent notre travail de direction artistique, de design et de développement créatif."],
  },
};

export function section(lang: Language, index: keyof typeof paths) {
  const [title, seoTitle, description] = copy[lang][index];
  return { paths: paths[index], title, seoTitle, description };
}
