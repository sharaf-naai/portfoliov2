import type { Metadata } from "next";
import { me } from "./content";

export const origin = "https://www.sharafnaai.dev";
export const pages = { en: origin + "/", fr: origin + "/fr" };
export const servicePaths = { en: "/web-development-morocco", fr: "/fr/creation-site-web-maroc" };
export const servicePages = { en: origin + servicePaths.en, fr: origin + servicePaths.fr };
export const portrait = "/editorial/sharaf-naai-web-developer.webp";
export const personId = pages.en + "#sharaf-naai";
export type Language = keyof typeof pages;

export function casePages(slug: string) {
  return { en: `${origin}/projects/${slug}`, fr: `${origin}/fr/projets/${slug}` };
}

export function alternates(urls: typeof pages) {
  return { ...urls, "x-default": urls.en };
}

export function pageMetadata(
  lang: Language, urls: typeof pages, title: string, description: string,
  project?: { image: string; purpose: string },
): Metadata {
  const images = [{ url: origin + (project?.image ?? portrait), alt: project?.purpose ?? me.signature }];
  return {
    title, description,
    authors: [{ name: me.signature, url: pages[lang] }],
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    alternates: { canonical: urls[lang], languages: alternates(urls) },
    openGraph: {
      type: project ? "article" : "website", siteName: me.signature, url: urls[lang],
      locale: lang === "fr" ? "fr_MA" : "en_MA", title, description, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function portfolioMetadata(lang: Language) {
  return lang === "fr"
    ? pageMetadata(lang, pages, "Développeur web freelance au Maroc | Sharaf Naai",
        "Sharaf Naai, développeur web freelance au Maroc. Sites vitrines, portfolios et applications web sur mesure. Découvrez mes projets et demandez un devis.")
    : pageMetadata(lang, pages, "Freelance Web Developer in Morocco | Sharaf Naai",
        "I’m Sharaf Naai, a freelance web developer in Morocco. Explore my business websites, portfolios and custom web apps, or request a project quote.");
}
