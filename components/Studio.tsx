"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "./motion";
import { studio } from "@/lib/content";
import ChapterHeading from "./ChapterHeading";
import { Identity, Precision, Signature, Workspace } from "./StudioArt";
import "./studio.css";

const studies = [<Identity key="identity" />, <Precision key="precision" />,
  <div key="permanence" className="bronze">
    <img src="/studio/bronze.webp" loading="lazy" alt="" />
    <img src="/studio/bronze-lit.webp" loading="lazy" alt="" />
  </div>];
const numerals = ["I", "II", "III"];

function Principles({ fr }: { fr: boolean }) {
  const items = fr ? [
    ["Identité", "Avant de tracer la première ligne, nous cherchons ce qui rend une marque reconnaissable entre toutes."],
    ["Précision", "L’espace entre deux lettres. Le rythme d’une transition. Ces détails que l’on ressent avant de les remarquer."],
    ["Pérennité", "Nous concevons des identités et des sites qui gardent leur caractère au fil des années."],
  ] : [
    ["Identity", "Before we draw a single line, we look for what makes a brand unmistakable."],
    ["Precision", "The space between letters. The pace of a transition. Details you feel before you notice them."],
    ["Permanence", "We design identities and websites that keep their character long after fashions change."],
  ];
  const [[active, previous], setStudy] = useState([0, -1]);
  const [collapsed, setCollapsed] = useState(false);
  function choose(i: number) {
    if (collapsed) setCollapsed(false);
    if (i !== active) setStudy([i, active]);
  }
  return (
    <div className="principles">
      <div className="studies reveal" aria-hidden="true"
        onPointerMove={event => {
          if (active !== 2 || event.pointerType !== "mouse") return;
          const el = event.currentTarget;
          el.style.setProperty("--light", String(event.nativeEvent.offsetX / el.clientWidth * .48));
        }}
        onPointerLeave={event => event.currentTarget.style.removeProperty("--light")}>
        {studies.map((study, i) => (
          <div key={study.key} className={active === i ? "current" : previous === i ? "previous" : ""}>
            {study}
          </div>
        ))}
      </div>
      <div className="principle-list" role="group" aria-labelledby="principles-title">
        <h3 id="principles-title" className="studio-label">{fr ? "Nos principes" : "Our principles"}</h3>
        {items.map(([name, text], i) => (
          <button key={name} aria-pressed={i === active} aria-expanded={i === active && !collapsed} aria-controls={`principle-${i}`}
            onFocus={() => { if (!matchMedia(motion.compact).matches) choose(i); }}
            onClick={() => {
              if (i === active && matchMedia(motion.compact).matches) setCollapsed(!collapsed);
              else choose(i);
            }}
            onPointerMove={event => { if (event.pointerType === "mouse" && !matchMedia(motion.compact).matches) choose(i); }}>
            <span>{numerals[i]}</span>
            <strong>{name}</strong>
            <span id={`principle-${i}`} className="studio-body">{text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Studio({ fr }: { fr: boolean }) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .9) return;
      section.current?.classList.add("illuminated");
      observer.disconnect();
    }, { threshold: .9 });
    observer.observe(section.current!.querySelector(".arrival-marker")!);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={section} id="studio" aria-labelledby="studio-title">
      <div className="arrival-marker" aria-hidden="true" />
      <div className="studio-track">
        <div className="atelier">
          <Workspace />
          <ChapterHeading index={1} fr={fr} />
          <div className="philosophy">
            <p className="studio-statement">{fr ? "Chaque marque a son caractère." : "Every brand has a character."}
              <i>{fr ? "Notre travail commence par le comprendre." : "Our work begins with understanding it."}</i>
            </p>
            <p className="studio-body">{fr
              ? "HONOR est un studio web indépendant basé au Maroc. Nous accompagnons des marques du monde entier en direction artistique, design numérique et développement."
              : "HONOR is an independent web studio based in Morocco, working internationally across art direction, digital design and development."}</p>
            <p className="studio-body">{fr
              ? "Nous travaillons en direct avec celles et ceux qui font vivre chaque marque pour créer un site qui leur ressemble."
              : "We work closely with the people behind each brand to create a website that feels unmistakably their own."}</p>
          </div>
        </div>
      </div>
      <Principles fr={fr} />
      <div className="studio-founder">
        <div className="founder-copy">
          <h3 className="studio-label">{fr ? "Fondateur et directeur de création" : "Founder & creative director"}</h3>
          <p className="studio-statement">{studio.founder}</p>
          <p className="founder-quote">{fr
            ? "« J’ai fondé HONOR avec la conviction que l’expérience d’une marque doit être aussi singulière que les personnes qui lui donnent vie. »"
            : "“I founded HONOR because I believe the way a brand is experienced should be as distinctive as the people behind it.”"}</p>
          <p className="studio-body">{fr
            ? "Je travaille directement avec chaque client et assure la direction artistique, le design et le développement, du premier échange jusqu’à la mise en ligne."
            : "I work directly with every client, leading the creative direction, design and development from the first conversation to launch."}</p>
          <Signature />
        </div>
        <div className="founder-photo reveal">
          <img src="/editorial/sharaf-naai-web-developer.webp" alt={studio.founder} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
