import { preload } from "react-dom";
import Image from "next/image";
import HelmetPortrait from "./HelmetPortrait";
import ImperialGallery from "./ImperialGallery";
import Studio from "./Studio";
import ServiceIndex from "@/components/ServiceIndex";
import HeroMenu, { LanguageLink } from "@/components/HeroMenu";
import SectionReveal from "@/components/SectionReveal";
import { footer, nav, studio, whatsappLink } from "@/lib/content";

import { disciplines } from "@/lib/disciplines";
import Approach from "./Approach";
import { StructuredData } from "./StructuredData";
import { organization, pages } from "@/lib/seo";

import Contact, { FooterEmail } from "./Contact";
import "./contact.css";
import "./mobile.css";

type Props = { fr: boolean };

export function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}

export function Mark() {
  return <Image className="mark" src="/brand/honor-standard.svg" width={120} height={120} unoptimized loading="eager" alt="" />;
}

function Hero({ fr }: Props) {
  for (const font of ["geist-medium", "eb-garamond-medium", "eb-garamond-medium-italic"]) {
    preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <header id="home">
      <div className="hero-layer">
        <HelmetPortrait fr={fr} />
        <HeroMenu fr={fr}>
          <a className="brand" href="#home" aria-label={fr ? `Accueil — ${studio.name}` : `${studio.name} home`}>
            <Mark />
          </a>
        </HeroMenu>
        <div className="hero-notes">
          <p>
            {fr ? "Studio indépendant" : "Independent web studio"}
            <span>{fr ? "Création de sites web" : "Design & development"}</span>
          </p>
          <p>
            {fr ? "Basé au Maroc" : "Based in Morocco"}
            <span>{fr ? "Projets à l’international" : "Projects worldwide"}</span>
          </p>
        </div>
        <div className="hero-center">
          <h1 className="wordmark" aria-label={studio.name}>
            <Image unoptimized src="/honor.svg" width={568} height={110} alt="HONOR" />
            <span>Web Studios</span>
          </h1>
          <p className="mobile-intro">{fr ? "Studio indépendant de design et de développement web." : "Independent web design & development studio."}</p>
          <div className="hero-links">
            <a className="scroll" href="#work" aria-label={fr ? nav.links[0].fr : nav.links[0].label}><span>{fr ? nav.links[0].fr : nav.links[0].label}</span> <Arrow /></a>
            <a href="#contact">{fr ? "Lancer un projet" : "Begin a project"} <Arrow /></a>
            <a href={whatsappLink(fr)}>WhatsApp <Arrow /></a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer({ fr }: Props) {
  return (
    <footer className="colophon">
      <div className="footer-info">
        <div>
          <p>{studio.name}</p>
          {fr ? <>Studio indépendant de design et de développement web.<br />Basé au Maroc. Projets à l’international.</> :
            <>Independent web design and development studio.<br />Based in Morocco. Working worldwide.</>}
        </div>
        <nav aria-label={fr ? "Pied de page" : "Footer"}>
          {nav.links.map(link => <a href={link.href} key={link.href}>
            <span>{link.numeral}</span> {fr ? link.fr : link.label}
          </a>)}
        </nav>
        <div className="footer-links">
          <FooterEmail fr={fr} />
          {footer.socials.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
          <a href={whatsappLink(fr)}>WhatsApp</a>
          <a className="return-home" href="#home">{fr ? "Haut de page" : "Back to top"} <Arrow /></a>
        </div>
      </div>
      <div className="closing-mark reveal">
        <Image unoptimized src="/honor.svg" width={568} height={110} alt="HONOR" />
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <div lang={fr ? "fr" : "en"}>
          {fr ? <LanguageLink fr href="/" short /> : "EN"} / {fr ? "FR" : <LanguageLink fr={false} href="/fr" short />}
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio({ lang }: { lang: keyof typeof pages }) {
  const fr = lang === "fr";
  const offerings = disciplines(fr);
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": pages.en + "#website",
    url: pages.en,
    name: studio.name,
    inLanguage: ["en", "fr"],
    publisher: organization,
    mainEntity: {
      "@type": "Service",
      serviceType: offerings.map(service => service.title),
      areaServed: "Worldwide",
      provider: { "@id": organization["@id"] },
    },
  };
  return (
    <>
      <StructuredData data={website} />
      <SectionReveal />
      <Hero fr={fr} />
      <main>
        <ImperialGallery fr={fr} />
        <Studio fr={fr} />
        <ServiceIndex fr={fr} services={offerings} />
        <Approach fr={fr} />
        <Contact fr={fr} arrow={<Arrow />} mark={<Mark />} />
      </main>
      <Footer fr={fr} />
    </>
  );
}
