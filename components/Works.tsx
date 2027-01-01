import { catalogue } from "@/lib/catalogue";
import type { Language } from "@/lib/seo";
import { WorkPiece } from "./WorkPiece";
import "./contact.css";
import "./mobile.css";
import "@/app/editorial.css";
import "./works.css";

export function Works({ lang }: { lang: Language }) {
  const fr = lang === "fr";
  const items = catalogue(fr);
  const collections = [
    { id: "selected-works", title: fr ? "Projets choisis" : "Selected Works", works: items.filter(p => p.featured) },
    { id: "further-works", title: fr ? "Autres projets" : "Further Works", works: items.filter(p => !p.featured) },
  ];
  return <div className="exhibition">
    <header>
      <h1>{fr ? "Nos" : "Our"} <em>{fr ? "projets" : "Work"}</em></h1>
      <p>{fr ? "Une sélection d’expériences numériques, des concepts indépendants aux sites web complets."
        : "A selection of digital experiences, from independent concepts to complete websites."}</p>
      <nav aria-label={fr ? "Collections de projets" : "Project collections"}>
        {collections.map(({ id, title, works }) => <a key={id} href={"#" + id}>
          {title} <span>({String(works.length).padStart(2, "0")})</span>
        </a>)}
      </nav>
    </header>
    {collections.map(({ id, title, works }) => <section key={id} id={id} aria-labelledby={id + "-title"} tabIndex={-1}>
      <h2 id={id + "-title"}>{id === "further-works"
        ? <>{fr ? "Autres" : "Further"} <em>{fr ? "projets" : "Works"}</em></>
        : title}</h2>
      {works.map(item => <WorkPiece key={item.slug} item={item} fr={fr} />)}
    </section>)}
  </div>;
}
