import Image from "next/image";
import { notFound } from "next/navigation";
import { cases } from "@/lib/cases";
import { me, work } from "@/lib/content";
import { frenchProjects } from "@/lib/french";
import { casePages, origin, pageMetadata, personId, servicePaths, type Language } from "@/lib/seo";
import { Arrow, Mark } from "./Portfolio";
import { LanguageLink } from "./HeroMenu";

import { breadcrumb, StructuredData } from "./StructuredData";

export type CaseProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.projects.map(({ slug }) => ({ slug }));
}

function study(slug: string, lang: Language) {
  const project = (lang === "fr" ? frenchProjects : work.projects).find(item => item.slug === slug);
  if (!project) notFound();
  const details = cases[project.slug];
  return { project, copy: details[lang], stack: details.stack };
}

export function caseMetadata(slug: string, lang: Language) {
  const { project, copy } = study(slug, lang);
  const urls = casePages(slug);
  const title = `${project.title} — ${copy.title} | ${me.signature}`;
  return pageMetadata(lang, urls, title, copy.intro, project);
}

export default function CaseStudy({ slug, lang }: { slug: string; lang: Language }) {
  const fr = lang === "fr";
  const { project, copy, stack } = study(slug, lang);
  const url = casePages(slug)[lang];
  const home = fr ? "/fr" : "/";
  return (
    <main className="wrap study">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        url, inLanguage: lang, name: project.title, description: copy.intro,
        author: { "@type": "Person", "@id": personId, name: me.signature },
        image: origin + project.image,
        breadcrumb: breadcrumb(lang, project.title, url),
      }} />
      <nav aria-label={fr ? "Navigation du projet" : "Project navigation"}>
        <a href={`${home}#work`}><Mark />{fr ? "Tous les projets" : "All projects"}</a>
        <LanguageLink fr={fr} href={fr ? `/projects/${slug}` : `/fr/projets/${slug}`} />
      </nav>
      <header>
        <p className="label">{me.signature} &nbsp; / &nbsp; {copy.title}</p>
        <h1>{project.title}</h1>
        <div className="study-intro">
          <p>{copy.intro}</p>
          <a href={project.href} target="_blank" rel="noreferrer">{fr ? "Voir la démo" : "Live demo"} <Arrow /></a>
        </div>
      </header>
      <Image unoptimized loading="eager" fetchPriority="high" src={project.image} width={1600} height={923} alt={project.purpose} />
      <p className="meta">{stack}</p>
      {copy.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <div className="study-end">
        <a href={servicePaths[lang]}>{fr ? "Création de sites web au Maroc" : "Web development in Morocco"}</a>
        <a href={`mailto:${me.email}?subject=${encodeURIComponent(project.title)}`}>{fr ? "Contacter Sharaf" : "Contact Sharaf"} <Arrow /></a>
      </div>
    </main>
  );
}
