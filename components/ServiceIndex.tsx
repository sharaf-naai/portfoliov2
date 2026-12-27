"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { disciplines } from "@/lib/disciplines";
import ChapterHeading from "./ChapterHeading";
import { mountSculpture } from "./sculptureMotion";
import "./expertise.css";

const numbers = ["I", "II", "III", "IV"];

export default function ServiceIndex({ fr, services }: { fr: boolean; services: ReturnType<typeof disciplines> }) {
  const root = useRef<HTMLElement>(null);
  const viewer = useRef<ReturnType<typeof mountSculpture> | null>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  function select(index: number) {
    setExpanded(false);
    setActive(index);
  }
  useEffect(() => {
    const controller = mountSculpture(root.current!, select);
    viewer.current = controller;
    return () => controller.dispose();
  }, []);

  return (
    <section id="services" ref={root} data-discipline={active} aria-labelledby="services-title"
      style={{ "--index": active } as CSSProperties}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const next = { ArrowLeft: (active + 3) % 4, ArrowRight: (active + 1) % 4, Home: 0, End: 3 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        viewer.current?.choose(next);
        const button = root.current?.querySelectorAll<HTMLButtonElement>(".discipline-nav button")[next];
        if (button?.offsetWidth) button.focus({ preventScroll: true });
        else root.current?.querySelector<HTMLButtonElement>(".service-controls button")?.focus({ preventScroll: true });
      }}>
      <svg className="signature-thread" aria-hidden="true"><path pathLength="1" /><path pathLength="1" /></svg>
      <ChapterHeading index={2} fr={fr} />
      <div className="sculpture-room">
        <div className="sculpture" aria-hidden="true">
          <div className="sculpture-face"><img src="/brand/honor-standard.svg" alt="" /></div>
        </div>
        {services.map(({ title, description, work }, i) => {
          const split = title.lastIndexOf(" ");
          return (
            <article id={"discipline-" + i} key={title} aria-hidden={active !== i}>
              <div className="discipline-copy">
                <span className="studio-label">Discipline &nbsp; {numbers[i]}</span>
                <h3>{split < 0 ? title : <>{title.slice(0, split)} <i>{title.slice(split + 1)}</i></>}</h3>
                <p className="studio-body">{description}</p>
              </div>
              <div className="discipline-work">
                <h4 className="studio-label">{fr ? "Prestations" : "Deliverables"}</h4>
                <button className="deliverables" aria-expanded={expanded && i === active} aria-controls={`work-${i}`} onClick={() => setExpanded(!expanded)}>
                  {fr ? "Voir les prestations" : "View deliverables"} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                </button>
                <ul id={`work-${i}`} className="studio-body">{work.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </article>
          );
        })}
      </div>
      <div className="service-controls">
        <button type="button" aria-label={fr ? "Discipline précédente" : "Previous discipline"} onClick={() => viewer.current?.choose((active + 3) % 4)}>←</button>
        <span aria-live="polite"><span className="sr-only">{services[active].title}</span>0{active + 1} / 04</span>
        <button type="button" aria-label={fr ? "Discipline suivante" : "Next discipline"} onClick={() => viewer.current?.choose((active + 1) % 4)}>→</button>
      </div>
      <div className="discipline-nav" role="group" aria-labelledby="services-title">
        {services.map(({ title }, i) => (
          <button type="button" key={title} aria-pressed={i === active} aria-controls={"discipline-" + i}
            onClick={() => viewer.current?.choose(i)}>
            <span>{numbers[i]}</span> {title}
          </button>
        ))}
      </div>
    </section>
  );
}
