import Image from "next/image";
import SectionReveal from "./SectionReveal";
import { studio, projects, whatsappLink } from "@/lib/content";
import { organization, pageMetadata, servicePages, servicePaths, type Language } from "@/lib/seo";
import { LanguageLink } from "./HeroMenu";
import { Arrow, Mark } from "./Portfolio";
import { breadcrumb, StructuredData } from "./StructuredData";

const copy = {
  en: {
    title: "Web development in Morocco",
    intro: "HONOR Web Studios is an independent design and development studio based in Morocco. We build websites, product catalogues and custom web applications for brands worldwide.",
    description: "Compare business websites, product catalogues and custom web apps. Explore our work and request a quote from HONOR Web Studios in Morocco.",
    quote: "Request a quote",
  },
  fr: {
    title: "Création de sites web au Maroc",
    intro: "HONOR Web Studios est un studio indépendant de design et de développement web basé au Maroc. Nous créons des sites vitrines, des catalogues et des applications sur mesure pour des marques du monde entier.",
    description: "Site vitrine, catalogue ou application web sur mesure au Maroc ? Comparez les options et demandez un devis à HONOR Web Studios.",
    quote: "Demander un devis",
  },
};

export function serviceMetadata(lang: Language) {
  const { title, description } = copy[lang];
  return pageMetadata(lang, servicePages, `${title} | ${studio.name}`, description);
}

export default function WebDevelopment({ lang }: { lang: Language }) {
  const fr = lang === "fr";
  const { title, intro, quote } = copy[lang];
  const url = servicePages[lang];
  const home = fr ? "/fr" : "/";
  return (
    <main className="wrap study guide">
      <SectionReveal />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title, url, inLanguage: lang,
        breadcrumb: breadcrumb(lang, title, url),
        mainEntity: {
          "@type": "Service", name: title, url, description: intro,
          areaServed: "Worldwide",
          provider: organization,
        },
      }} />
      <nav aria-label="Navigation">
        <a href={home} aria-label={fr ? `Accueil — ${studio.name}` : `${studio.name} home`}><Mark />{studio.name}</a>
        <LanguageLink fr={fr} href={servicePaths[fr ? "en" : "fr"]} />
      </nav>
      <header>
        <div className="spread">
          <div className="study-art reveal">
            <Image fill unoptimized loading="eager" src="/editorial/studio.webp" alt="" />
          </div>
          <h1>{title}</h1>
        </div>
        <div className="study-intro">
          <p>{intro}</p>
          <a href={`${home}#contact`}>{quote} <Arrow /></a>
        </div>
      </header>
      <section>
        <h2>{fr ? "Site vitrine ou catalogue ?" : "Business website or catalogue?"}</h2>
        {fr ? <p>Pour recevoir des demandes de devis, commencez par vos prestations, des exemples et un moyen de contact. Le portfolio <a href={projects["studio-vale"].href} target="_blank" rel="noreferrer">Studio Vale</a> aide les visiteurs à choisir une séance. Si vos clients comparent des produits avant de vous écrire sur WhatsApp, un catalogue comme <a href={projects["vesper"].href} target="_blank" rel="noreferrer">Vesper</a> leur permet de partager la fiche exacte du produit.</p>
          : <p>To attract enquiries, start with services, examples and a clear way to contact you. The <a href={projects["studio-vale"].href} target="_blank" rel="noreferrer">Studio Vale portfolio</a> helps visitors choose a shoot. If customers compare products before contacting you on WhatsApp, a catalogue like <a href={projects["vesper"].href} target="_blank" rel="noreferrer">Vesper</a> lets them share a link to the exact item.</p>}
      </section>
      <section>
        <h2>{fr ? "Quand créer une application web ?" : "When do you need a web app?"}</h2>
        {fr ? <p>Un formulaire suffit si vous confirmez chaque demande par téléphone. Pour laisser vos clients choisir un créneau libre, il faut tenir compte des horaires et des rendez-vous existants. Le prototype <a href={projects["mindcare"].href} target="_blank" rel="noreferrer">MindCare</a> illustre ce calcul. Pour le suivi commercial, <a href={projects["clientos"].href} target="_blank" rel="noreferrer">le CRM ClientOS</a> montre comment transformer un prospect en client sans ressaisir ses coordonnées.</p>
          : <p>A form can be enough if you confirm each request by phone. Letting customers pick an open slot requires checking working hours and existing appointments. The <a href={projects["mindcare"].href} target="_blank" rel="noreferrer">MindCare prototype</a> shows how that works. For sales teams, <a href={projects["clientos"].href} target="_blank" rel="noreferrer">the ClientOS CRM</a> shows how a lead becomes a client without entering the same information twice.</p>}
      </section>
      <section>
        <h2>{fr ? "Comment travaille le studio ?" : "How does the studio work?"}</h2>
        <p>{fr
          ? "Vous travaillez directement avec Sharaf Naai, fondateur du studio. Nous définissons le périmètre et le calendrier avec vous. Vous validez ensuite les maquettes et testez le site avant sa mise en ligne."
          : "You work directly with our founder, Sharaf Naai. Together we agree on the scope and timeline. You review the prototype and test the working site before launch."}</p>
      </section>
      <section>
        <h2>{fr ? "Quel budget prévoir au Maroc ?" : "What affects a website quote in Morocco?"}</h2>
        <p>{fr
          ? "Pour comparer deux devis en dirhams, vérifiez qui fournit les textes, les photos et les traductions. Pour un site en français et en anglais, prévoyez une adresse par version, un sélecteur de langue et des tests sur mobile. Distinguez le coût de création des frais récurrents de domaine, d’hébergement et de maintenance."
          : "When comparing quotes in Moroccan dirhams, check who supplies the text, images and translations. A French and English site also needs separate page addresses, language switching and mobile checks in both languages. Separate the build price from recurring domain, hosting and maintenance fees."}</p>
      </section>
      <section>
        <h2>{fr ? "Préparer votre demande" : "Getting a project estimate"}</h2>
        <p>{fr
          ? "Décrivez votre activité, les langues souhaitées, la date de lancement et une action que vos visiteurs doivent pouvoir réaliser. « Un client choisit une maison sur le plan et demande une visite » nous permet de préciser les écrans et les fonctionnalités à prévoir."
          : "Tell us what you do, which languages you need, your deadline and one action a visitor should complete. “A buyer picks a home on a map and requests a visit” tells us which screens and features to include."}
          {" "}<a href={projects["thornfield-woods"].href} target="_blank" rel="noreferrer">{fr ? "Voir le plan interactif de Thornfield Woods" : "Explore the Thornfield Woods site map"}</a>.</p>
      </section>
      <div className="study-end">
        <a href={`${home}#work`}>{fr ? "Tous les projets" : "All projects"}</a>
        <a href={whatsappLink(fr)}>WhatsApp <Arrow /></a>
      </div>
    </main>
  );
}
