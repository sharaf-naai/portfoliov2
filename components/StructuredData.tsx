import { studio } from "@/lib/content";
import { pages, type Language } from "@/lib/seo";

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumb(lang: Language, name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: studio.name, item: pages[lang] },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}
