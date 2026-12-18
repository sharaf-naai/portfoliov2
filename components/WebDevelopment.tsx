import { me } from "@/lib/content";
import { pageMetadata, pages, personId, servicePages, servicePaths, type Language } from "@/lib/seo";
import { LanguageLink } from "./HeroMenu";
import { Arrow, Mark } from "./Portfolio";
import { breadcrumb, StructuredData } from "./StructuredData";

const copy = {
  en: {
    title: "Web development in Morocco",
    intro: "I’m Sharaf Naai, a freelance web developer based in Morocco. I design business websites and build custom applications for teams that manage clients or bookings.",
    description: "Compare business websites, product catalogues and custom web apps. See examples and request a quote from Sharaf Naai, a web developer in Morocco.",
    quote: "Request a quote",
    brief: "Hi Sharaf, I’d like a quote for a web project.\nMy business and audience: \nWhat visitors should be able to do: \nLanguages: \nTarget date and budget in MAD: ",
  },
  fr: {
    title: "Création de sites web au Maroc",
    intro: "Je suis Sharaf Naai, développeur web freelance au Maroc. Je conçois des sites vitrines et des applications sur mesure pour gérer vos clients ou vos réservations.",
    description: "Site vitrine, catalogue ou application web sur mesure au Maroc ? Comparez les options et demandez un devis à Sharaf Naai, développeur web freelance.",
    quote: "Demander un devis",
    brief: "Bonjour Sharaf, je souhaite un devis pour un projet web.\nMon activité et ma clientèle : \nCe que mes visiteurs doivent pouvoir faire : \nLangues : \nDate souhaitée et budget en DH : ",
  },
};

export function serviceMetadata(lang: Language) {
  const { title, description } = copy[lang];
  return pageMetadata(lang, servicePages, `${title} | ${me.signature}`, description);
}

export default function WebDevelopment({ lang }: { lang: Language }) {
  const fr = lang === "fr";
  const { title, intro, quote, brief } = copy[lang];
  const url = servicePages[lang];
  const home = fr ? "/fr" : "/";
  const message = encodeURIComponent(brief);
  return (
    <main className="wrap study guide">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title, url, inLanguage: lang,
        breadcrumb: breadcrumb(lang, title, url),
        mainEntity: {
          "@type": "Service", name: title, url, description: intro,
          areaServed: { "@type": "Country", name: me.location },
          provider: { "@type": "Person", "@id": personId, name: me.signature, url: pages[lang] },
        },
      }} />
      <nav aria-label="Navigation">
        <a href={home}><Mark />{me.signature}</a>
        <LanguageLink fr={fr} href={servicePaths[fr ? "en" : "fr"]} />
      </nav>
      <header>
        <h1>{title}</h1>
        <div className="study-intro">
          <p>{intro}</p>
          <a href={`mailto:${me.email}?subject=${encodeURIComponent(quote)}&body=${message}`}>{quote} <Arrow /></a>
        </div>
      </header>
      <section>
        <h2>{fr ? "Site vitrine ou catalogue ?" : "Business website or catalogue?"}</h2>
        {fr ? <p>Pour recevoir des demandes de devis, commencez par vos prestations, des exemples et un moyen de contact. Le portfolio <a href="/fr/projets/studio-vale">Studio Vale</a> aide les visiteurs à choisir une séance. Si vos clients comparent des produits avant de vous écrire sur WhatsApp, un catalogue comme <a href="/fr/projets/vesper">Vesper</a> leur permet de partager la fiche exacte du produit.</p>
          : <p>To attract enquiries, start with services, examples and a clear way to contact you. The <a href="/projects/studio-vale">Studio Vale portfolio</a> helps visitors choose a shoot. If customers compare products before contacting you on WhatsApp, a catalogue like <a href="/projects/vesper">Vesper</a> lets them share a link to the exact item.</p>}
      </section>
      <section>
        <h2>{fr ? "Quand créer une application web ?" : "When do you need a web app?"}</h2>
        {fr ? <p>Un formulaire suffit si vous confirmez chaque demande par téléphone. Pour laisser vos clients choisir un créneau libre, il faut tenir compte des horaires et des rendez-vous existants. Le prototype <a href="/fr/projets/mindcare">MindCare</a> illustre ce calcul. Pour le suivi commercial, <a href="/fr/projets/clientos">le CRM ClientOS</a> montre comment transformer un prospect en client sans ressaisir ses coordonnées.</p>
          : <p>A form can be enough if you confirm each request by phone. Letting customers pick an open slot requires checking working hours and existing appointments. The <a href="/projects/mindcare">MindCare prototype</a> shows how that works. For sales teams, <a href="/projects/clientos">the ClientOS CRM</a> shows how a lead becomes a client without entering the same information twice.</p>}
      </section>
      <section>
        <h2>{fr ? "Freelance ou agence de développement web ?" : "Freelancer or web development agency?"}</h2>
        <p>{fr
          ? "Avec moi, vous échangez directement avec la personne qui prépare les maquettes, développe le site et le met en ligne. Si votre lancement exige aussi une identité visuelle complète, un tournage et des campagnes publicitaires en parallèle, une agence qui réunit ces métiers peut mieux vous convenir."
          : "You work directly with me from the first prototype through development and launch. If you also need a new brand identity, a video shoot and paid campaigns running in parallel, a web development agency with those specialists may be a better fit."}</p>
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
          ? "Décrivez votre activité, les langues souhaitées, la date de lancement et une action que vos visiteurs doivent pouvoir réaliser. « Un client choisit une maison sur le plan et demande une visite » me permet de préciser les écrans et les fonctionnalités à prévoir."
          : "Send me your business type, languages, deadline and one action a visitor should complete. “A buyer picks a home on a map and requests a visit” tells me which screens and features to include."}
          {" "}<a href={fr ? "/fr/projets/thornfield-woods" : "/projects/thornfield-woods"}>{fr ? "Voir le plan interactif de Thornfield Woods" : "Explore the Thornfield Woods site map"}</a>.</p>
      </section>
      <div className="study-end">
        <a href={`${home}#work`}>{fr ? "Tous les projets" : "All projects"}</a>
        <a href={`${me.whatsapp}?text=${message}`}>WhatsApp <Arrow /></a>
      </div>
    </main>
  );
}
