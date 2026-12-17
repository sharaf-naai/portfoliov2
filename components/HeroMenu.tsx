"use client";

import { useRef } from "react";
import { nav } from "@/lib/content";

export default function HeroMenu() {
  const menu = useRef<HTMLElement>(null);
  return (
    <>
      <button className="menu-toggle" popoverTarget="hero-menu" aria-label="Open navigation">
        <svg width="38" height="20" viewBox="0 0 38 20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M1 3h18M1 10h36M19 17h18" />
        </svg>
      </button>
      <nav id="hero-menu" aria-label="Main" popover="auto" ref={menu}>
        {nav.links.map(link => (
          <a key={link.href} href={link.href} onClick={() => menu.current?.hidePopover()}>
            {link.label}<span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </>
  );
}
