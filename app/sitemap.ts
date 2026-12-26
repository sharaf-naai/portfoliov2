import type { MetadataRoute } from "next";
import { alternates, origin, pages, portrait, servicePages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [pages, servicePages].flatMap(urls =>
    Object.values(urls).map(url => ({
      url, images: [origin + portrait], alternates: { languages: alternates(urls) },
    }))
  );
}
