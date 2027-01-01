import Link from "next/link";
import Image from "next/image";
import { footer, studio, whatsappLink } from "@/lib/content";
import { home, contact, sections, type Paths } from "@/lib/navigation";
import HeroMenu, { LanguageLink } from "./HeroMenu";
import SectionReveal from "./SectionReveal";
import { FooterEmail } from "./Contact";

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


export function Navigation({ fr, paths }: Props & { paths: Paths }) {
  return <HeroMenu fr={fr} paths={paths}>
    <a className="brand" href={fr ? home.fr : home.en} aria-label={fr ? "Accueil" : "Home"}><Mark /></a>
  </HeroMenu>;
}

export function Invitation({ fr }: Props) {
  return <div className="invitation-link"><Link href={fr ? contact.fr : contact.en}>
    {fr ? "Lancer un projet" : "Begin a project"} <Arrow />
  </Link></div>;
}

export function Interior({ fr, paths, children }: Props & { paths: Paths; children: React.ReactNode }) {
  return <>
    <SectionReveal />
    <header className="mast" id="top"><Navigation fr={fr} paths={paths} /></header>
    <div className="page-in">{children}</div>
    <Footer fr={fr} paths={paths} />
  </>;
}

export function Footer({ fr, paths }: Props & { paths: Paths }) {
  return (
    <footer className="colophon">
      <div className="footer-info">
        <div>
          <p>{studio.name}</p>
          {fr ? <>Studio indépendant de design et de développement web.<br />Basé au Maroc. Projets à l’international.</> :
            <>Independent web design and development studio.<br />Based in Morocco. Working worldwide.</>}
        </div>
        <nav aria-label={fr ? "Pied de page" : "Footer"}>
          {sections.map(link => <Link prefetch={false} href={fr ? link.fr : link.en} key={link.en}>
            {fr ? link.french : link.label}
          </Link>)}
        </nav>
        <div className="footer-links">
          <FooterEmail fr={fr} />
          {footer.socials.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
          <a href={whatsappLink(fr)}>WhatsApp</a>
          <a className="return-home" href={paths.en === "/" ? "#home" : "#top"}>{fr ? "Haut de page" : "Back to top"} <Arrow /></a>
        </div>
      </div>
      <div className="closing-mark reveal">
        <Image unoptimized src="/honor.svg" width={568} height={110} alt="HONOR" />
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <div lang={fr ? "fr" : "en"}>
          {fr ? <LanguageLink fr href={paths.en} short /> : "EN"} / {fr ? "FR" : <LanguageLink fr={false} href={paths.fr} short />}
        </div>
      </div>
    </footer>
  );
}
