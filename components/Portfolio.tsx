import Image from "next/image";
import ServiceIndex from "@/components/ServiceIndex";
import HeroMenu from "@/components/HeroMenu";
import SectionReveal from "@/components/SectionReveal";
import { footer, me, processSteps, services, work } from "@/lib/content";

import { frenchProjects, frenchSteps, frenchServices } from "@/lib/french";
import { origin, pages, portrait } from "@/lib/seo";

type Props = { fr: boolean };

function Arrow() {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}

function Mark() {
  return (
    <svg className="mark" role="img" aria-label="sharaf" viewBox="0 0 222 84" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M52 31C85 6 66 9 36 25S10 43 31 42C100 38 8 74 5 65C3 57 82 39 107 12C127 -10 71 27 52 57C78 32 69 48 69 50S78 48 88 40"/>
      <path d="M95 40C96 32 71 50 80 50C85 50 100 33 96 39C84 58 110 36 112 32C114 27 102 40 115 36C123 33 101 51 124 39M138 33C138 26 111 47 124 43L140 31C121 55 170 19 179 8C192 -8 135 42 131 69C128 86 163 26 139 48"/>
      <path strokeWidth="1.5" d="M97 35Q178 17 216 22M28 75C64 60 178 37 197 39L149 51"/>
    </svg>
  );
}

function Hero({ fr }: Props) {
  const opener = encodeURIComponent(fr ? "Bonjour Sharaf, j’ai un projet en tête…" : "Hey Sharaf, I have a project in mind…");
  return (
    <header id="home">
      <div className="portrait">
        <Image fill unoptimized preload src={portrait} alt={me.signature} />
      </div>
      <a className="brand" href="#home" aria-label={fr ? "Sharaf — Accueil" : "Sharaf — Home"}><Mark /></a>
      <HeroMenu fr={fr} />
      <h1 className="hero-role">{fr ? "Développeur web au Maroc" : "Web developer in Morocco"}</h1>
      <div className="wordmark">
        {/* Custom lowercase lettering, cropped at the grid's center line. */}
        <svg viewBox="0 0 638 120" fill="none" stroke="currentColor" strokeWidth="22" aria-hidden="true">
          <path d="M91 76C86 45 15 44 15 78C15 110 91 89 91 127C91 161 18 161 12 127" />
          <path d="M124 6V166M124 101a46 46 0 0 1 92 0v65" />
          <circle cx="298" cy="105" r="50" />
          <path d="M348 45v120M385 45v121M385 104q0-50 52-50" />
          <circle cx="501" cy="105" r="50" />
          <path d="M551 45v120M596 165V60q0-48 42-48M574 64h64" />
        </svg>
      </div>
      <a className="hero-link start" href={`mailto:${me.email}?subject=${fr ? "Projet%20web" : "Project%20idea"}&body=${opener}`}>
        <span>{fr ? <>Lancer un<br />projet</> : <>Start a<br />project</>}</span>
        <small>{fr ? "Par e-mail" : "Tell me your idea"} <Arrow /></small>
      </a>
      <a className="hero-link expertise" href="#services">
        <span>{fr ? <>Design et<br />développement</> : <>Design &amp;<br />development</>}</span>
        <small>Services <Arrow /></small>
      </a>
      <a className="hero-link method" href="#process">
        <span>{fr ? <>Ma<br />méthode</> : <>How I<br />work</>}</span>
        <small>{fr ? "Étapes" : "Process"} <Arrow /></small>
      </a>
      <a className="hero-link message" href={`${me.whatsapp}?text=${opener}`}>
        <span>{fr ? <>Envoyer un<br />message</> : <>Send a<br />message</>}</span>
        <small>WhatsApp <Arrow /></small>
      </a>
      <span className="edition">© {new Date().getFullYear()}</span>
      <a className="scroll" href="#work" aria-label={fr ? "Voir mes projets" : "Scroll to selected work"}><Arrow /></a>
    </header>
  );
}

function Projects({ fr }: Props) {
  return (
    <section id="work">
      <div className="section-head">
        <h2>{fr ? <>Mes <em>projets</em></> : <>Selected <em>work</em></>}</h2>
        <p>{fr
          ? "Je suis Sharaf Naai, développeur web freelance au Maroc. Je crée des sites vitrines et des applications sur mesure, du portfolio photo à la plateforme de réservation."
          : "I’m Sharaf Naai, a freelance web developer based in Morocco. I design and build websites and web apps, from photography portfolios to appointment booking platforms."}</p>
      </div>
      <div className="gallery">
        {(fr ? frenchProjects : work.projects).map(project => (
          <figure className="project" key={project.title}>
            <a className="screen" href={project.href} target="_blank" rel="noreferrer" aria-label={`${fr ? "Voir le site" : "Visit site"} — ${project.title}`}>
              <Image fill unoptimized src={project.image} alt={project.purpose} />
              <span className="screen-visit">{fr ? "Voir le site" : "Visit site"} <Arrow /></span>
            </a>
            <figcaption>
              <span className="caption">{project.title}</span>
              <span className="meta">{project.category} · {project.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Process({ fr }: Props) {
  return (
    <section id="process">
      <h2>{fr ? <>Ma <em>méthode</em></> : <>How I <em>work</em></>}</h2>
      <ol>
        {(fr ? frenchSteps : processSteps.steps).map(step => (
          <li key={step.title}>
            <span className="label">{step.duration}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact({ fr }: Props) {
  return (
    <footer id="contact">
      <div className="wrap">
        <a className="email" href={`mailto:${me.email}`}>
          <span>{fr ? <>Parlons<em>-en.</em></> : <>Let’s <em>talk.</em></>} <Arrow /></span>
          {me.email}
        </a>
        <div className="footer-row">
          <span><Mark />© {new Date().getFullYear()} {me.signature}</span>
          <div className="socials">
            {footer.socials.map(link => <a key={link.label} href={link.href}>{link.label} <Arrow /></a>)}
          </div>
          <a href="#home">{fr ? "Haut de page" : "Back to top"} <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio({ lang }: { lang: keyof typeof pages }) {
  const fr = lang === "fr";
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pages[lang],
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      "@id": pages.en + "#sharaf-naai",
      name: me.signature,
      alternateName: "Charaf Naai",
      jobTitle: fr ? "Développeur web freelance" : "Freelance web developer",
      homeLocation: { "@type": "Country", name: me.location },
      image: origin + portrait,
      sameAs: [me.github, me.linkedin],
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
      <SectionReveal />
      <Hero fr={fr} />
      <main className="wrap">
        <Projects fr={fr} />
        <ServiceIndex fr={fr} services={fr ? frenchServices : services} />
        <Process fr={fr} />
      </main>
      <Contact fr={fr} />
    </>
  );
}
