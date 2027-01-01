import Link from "next/link";
import type { Paths } from "@/lib/navigation";
import { absolute, organization, pages, pageMetadata, type Language } from "@/lib/seo";
import { studio } from "@/lib/content";
import { StructuredData } from "./StructuredData";
import { Interior } from "./Shell";

export type Entry = {
  paths: Paths; title: string; description: string; seoTitle?: string;
  parent?: { paths: Paths; title: string }; entity?: object;
};

export function metadataFor(lang: Language, entry: Entry) {
  return pageMetadata(lang, absolute(entry.paths), (entry.seoTitle ?? entry.title) + " | " + (entry.paths.en === "/contact" ? studio.name : "HONOR"), entry.description);
}

export function Editorial({ lang, entry, children, customHeading }: {
  lang: Language; entry: Entry; children: React.ReactNode; customHeading?: boolean;
}) {
  const { paths, title, description, parent, entity } = entry;
  const url = absolute(paths)[lang];
  const trail = [{ name: studio.name, item: pages[lang] }];
  if (parent) trail.push({ name: parent.title, item: absolute(parent.paths)[lang] });
  trail.push({ name: title, item: url });
  return <Interior fr={lang === "fr"} paths={paths}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "WebPage", name: title, url, description,
      inLanguage: lang, publisher: organization, isPartOf: { "@id": pages.en + "#website" },
      mainEntity: entity, breadcrumb: { "@type": "BreadcrumbList", itemListElement: trail.map((part, i) =>
        ({ "@type": "ListItem", position: i+1, ...part })) },
    }} />
    <main>
      {!customHeading && <header className="folio">
        {parent && <Link className="studio-label" href={parent.paths[lang]}>← {parent.title}</Link>}
        <h1>{title}</h1>
      </header>}
      {children}
    </main>
  </Interior>;
}
