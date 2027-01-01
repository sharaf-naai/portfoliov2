export type Paths = { en: string; fr: string };
export const home = { en: "/", fr: "/fr" };
export const works = { en: "/works", fr: "/fr/projets" };
export const studioPaths = { en: "/#studio", fr: "/fr#studio" };
export const contact = { en: "/#contact", fr: "/fr#contact" };

export const sections = [
  { ...home, label: "Home", french: "Accueil" },
  { ...works, label: "Works", french: "Projets" },
  { ...studioPaths, label: "The Studio", french: "Le Studio" },
  { ...contact, label: "Contact", french: "Contact" },
];
