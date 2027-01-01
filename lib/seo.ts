import type { Metadata } from "next";
import { studio } from "./content";

export const origin = "https://www.sharafnaai.dev";
export const pages = { en: origin + "/", fr: origin + "/fr" };
export const servicePaths = { en: "/web-development-morocco", fr: "/fr/creation-site-web-maroc" };
export const servicePages = { en: origin + servicePaths.en, fr: origin + servicePaths.fr };
export const portrait = "/editorial/sharaf-naai-web-developer.webp";
export const organization = {
  "@type": "Organization",
  "@id": pages.en + "#studio",
  name: studio.name,
  alternateName: "HONOR",
  url: pages.en,
  logo: origin + "/brand/honor-standard.svg",
  email: studio.email,
  location: { "@type": "Country", name: studio.location },
  areaServed: "Worldwide",
  founder: {
    "@type": "Person",
    "@id": pages.en + "#sharaf-naai",
    name: studio.founder,
    alternateName: "Charaf Naai",
    image: origin + portrait,
    sameAs: [studio.github, studio.linkedin],
  },
};
export type Language = keyof typeof pages;

export function alternates(urls: typeof pages) {
  return { ...urls, "x-default": urls.en };
}

export function pageMetadata(
  lang: Language, urls: typeof pages, title: string, description: string,
): Metadata {
  const images = [{ url: origin + "/honor-social.png", width: 1200, height: 630, alt: studio.name }];
  return {
    title, description, applicationName: studio.name, publisher: studio.name,
    authors: [{ name: studio.name, url: pages[lang] }],
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    alternates: { canonical: urls[lang], languages: alternates(urls) },
    openGraph: {
      type: "website", siteName: studio.name, url: urls[lang],
      locale: lang === "fr" ? "fr_MA" : "en_MA", title, description, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function portfolioMetadata(lang: Language) {
  return lang === "fr"
    ? pageMetadata(lang, pages, "HONOR Web Studios | Design et développement web au Maroc",
        "Studio indépendant basé au Maroc. Nous concevons des sites et des applications web sur mesure pour des marques au Maroc et à l’international.")
    : pageMetadata(lang, pages, "HONOR Web Studios | Independent Web Design & Development",
        "Independent web design and development studio based in Morocco. We design and build custom websites and web applications for brands worldwide.");
}

export function absolute(paths: typeof pages) {
  return { en: origin + paths.en, fr: origin + paths.fr };
}
