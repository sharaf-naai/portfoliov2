import type { MetadataRoute } from "next";
import { languages, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(url => ({ url, alternates: { languages } }));
}
