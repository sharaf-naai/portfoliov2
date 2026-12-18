import type { Metadata } from "next";
import { me } from "./content";

export const origin = "https://www.sharafnaai.dev";
export const pages = { en: origin + "/", fr: origin + "/fr" };
export const languages = { ...pages, "x-default": pages.en };
export const portrait = "/editorial/sharaf-naai-web-developer.webp";

export function portfolioMetadata(lang: keyof typeof pages): Metadata {
  const fr = lang === "fr";
  const title = fr
    ? "Développeur web freelance au Maroc | Sharaf Naai"
    : "Freelance Web Developer in Morocco | Sharaf Naai";
  const description = fr
    ? "Création de sites vitrines, de portfolios et d’applications web sur mesure au Maroc. Découvrez mes réalisations et parlons de votre projet."
    : "I’m Sharaf Naai, a freelance web developer in Morocco. Explore my custom business websites, photography portfolios and booking apps, or get in touch.";
  const images = [{ url: origin + portrait, alt: me.signature }];
  return {
    title, description,
    alternates: { canonical: pages[lang], languages },
    openGraph: {
      type: "website", siteName: me.signature, url: pages[lang],
      locale: fr ? "fr_MA" : "en_MA", title, description, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
