import type { MetadataRoute } from "next";
import { work } from "@/lib/content";
import { alternates, casePages, origin, pages, portrait, servicePages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    { urls: pages, image: portrait },
    { urls: servicePages, image: portrait },
    ...work.projects.map(project => ({ urls: casePages(project.slug), image: project.image })),
  ];
  return entries.flatMap(({ urls, image }) =>
    Object.values(urls).map(url => ({
      url, images: [origin + image], alternates: { languages: alternates(urls) },
    }))
  );
}
