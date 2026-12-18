"use client";

import type { Service } from "@/lib/content";

const number = (index: number) => String(index).padStart(2, "0");

export default function ServiceIndex({ fr, services, href }: { fr: boolean; services: Service[]; href: string }) {
  return (
    <section id="services">
      <div className="index-heading">
        <h2>{fr ? <>Services <em>web</em></> : <>My <em>services</em></>}</h2>
        <span aria-hidden="true">01 — {number(services.length)}</span>
      </div>
      {services.map((service, index) => (
        <details className="offering" key={service.id} name="services">
          <summary onPointerMove={event => {
            if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const row = event.currentTarget;
            const bounds = row.getBoundingClientRect();
            row.style.setProperty("--spot-x", (event.clientX - bounds.left) + "px");
            row.style.setProperty("--spot-y", (event.clientY - bounds.top) + "px");
          }}>
            <span className="ordinal" aria-hidden="true">{number(index + 1)}</span>
            <span className="offering-title">{service.title}</span>
            <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
              <path d="M4 20 20 4M4 4h16v16" />
            </svg>
          </summary>
          <p className="offering-copy">{service.description}</p>
        </details>
      ))}
      <a className="service-guide" href={href}>
        {fr ? "Création de sites web au Maroc et demande de devis" : "Web development in Morocco and project quotes"} <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
