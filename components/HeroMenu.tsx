"use client";

import { useRef } from "react";
import { nav } from "@/lib/content";

export default function HeroMenu({ fr }: { fr: boolean }) {
  const menu = useRef<HTMLElement>(null);
  return (
    <>
      <LanguageLink fr={fr} href={fr ? "/" : "/fr"} />
      <button className="menu-toggle" popoverTarget="hero-menu" aria-label={fr ? "Ouvrir le menu" : "Open navigation"}>
        <svg width="38" height="20" viewBox="0 0 38 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M1 3h18M1 10h36M19 17h18" />
        </svg>
      </button>
      <nav id="hero-menu" aria-label={fr ? "Menu principal" : "Main"} popover="auto" ref={menu}>
        {nav.links.map((link, index) => (
          <a key={link.href} href={link.href} onClick={() => menu.current?.hidePopover()}>
            {fr ? ["Projets", "Services", "Méthode", "Contact"][index] : link.label}<span aria-hidden="true">↗︎</span>
          </a>
        ))}
      </nav>
    </>
  );
}

export function LanguageLink({ fr, href }: { fr: boolean; href: string }) {
  const language = fr ? "en" : "fr";
  return (
    <a
      className="language"
      href={href}
      hrefLang={language}
      lang={language}
      onClick={() => {
        document.cookie = `language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
      }}
    >
      {fr ? "English" : "Français"}
    </a>
  );
}
