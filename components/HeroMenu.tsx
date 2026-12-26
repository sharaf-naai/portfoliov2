"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/content";

const chapters = nav.links;

export default function HeroMenu({ fr, children }: { fr: boolean; children: React.ReactNode }) {
  const menu = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = ["#home", ...chapters.map(link => link.href)].map(href => document.querySelector(href));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id === "home" ? "" : "#" + entry.target.id);
      }
    }, { rootMargin: "-49% 0px -49% 0px" });
    for (const section of sections) if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const links = chapters.map(link => (
    <a key={link.href} className="chapter" href={link.href}
      aria-current={active === link.href ? "location" : undefined}
      onClick={() => menu.current?.hidePopover()}>
      <span aria-hidden="true">{link.numeral}</span>
      <span>{fr ? link.fr : link.label}</span>
    </a>
  ));
  const alternate = <LanguageLink fr={fr} href={fr ? "/" : "/fr"} short />;
  const current = <span aria-current="true" lang={fr ? "fr" : "en"}>{fr ? "FR" : "EN"}</span>;
  return (
    <>
      <nav className="hero-top" aria-label={fr ? "Menu principal" : "Main"}>
        <div>{links.slice(0, 3)}</div>
        {children}
        <div>
          {links.slice(3)}
          <div className="languages">
            {fr ? alternate : current}
            <span aria-hidden="true">/</span>
            {fr ? current : alternate}
          </div>
        </div>
        <button className="menu-toggle" popoverTarget="hero-menu" aria-label={fr ? "Ouvrir le menu" : "Open navigation"}>
          <svg width="38" height="20" viewBox="0 0 38 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1 3h18M1 10h36M19 17h18" />
          </svg>
        </button>
      </nav>
      <nav id="hero-menu" aria-label={fr ? "Menu principal" : "Main"} popover="auto" ref={menu}>
        {links}
      </nav>
    </>
  );
}

export function LanguageLink({ fr, href, short }: { fr: boolean; href: string; short?: boolean }) {
  const language = fr ? "en" : "fr";
  const label = fr ? "English" : "Français";
  return (
    <a
      className="language"
      href={href}
      hrefLang={language}
      lang={language}
      aria-label={short ? label : undefined}
      onClick={() => {
        document.cookie = `language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`;
      }}
    >
      {short ? language.toUpperCase() : label}
    </a>
  );
}
