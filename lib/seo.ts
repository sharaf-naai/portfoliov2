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
    ? "Sharaf Naai, développeur web freelance au Maroc. Découvrez mes sites vitrines et applications sur mesure, du CRM à la prise de rendez-vous en ligne."
    : "Sharaf Naai, freelance web developer in Morocco. Explore my business websites and custom web apps, including an agency CRM and a booking platform.";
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
