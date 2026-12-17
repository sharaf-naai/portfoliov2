"use client";
import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/content";
import Pill from "./ui/Pill";

/**
 * Fixed nav. Text color follows the section under it (`data-nav`), active link follows the section in view.
 * Below md the links and the pill move into a full-screen menu.
 */
export default function Nav() {
  const [tone, setTone] = useState<"ink" | "cream">("ink");
  const [active, setActive] = useState("");
  const [onAccent, setOnAccent] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden"; // no page scroll behind the menu
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onWide = () => { if (innerWidth >= 768) setOpen(false); };
    addEventListener("keydown", onKey);
    addEventListener("resize", onWide);
    return () => {
      root.style.overflow = "";
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onWide);
    };
  }, [open]);

  useEffect(() => {
    const update = () => {
      const under = document.elementsFromPoint(innerWidth / 2, 30).map((el) => el.closest<HTMLElement>("[data-nav]")).find(Boolean);
      setTone(under?.dataset.nav === "cream" ? "cream" : "ink");
      // accent sections are the only ones with ink paint; an accent hover would vanish there, so they hover ink
      setOnAccent(under?.dataset.trail === "ink");
      // active = the section whose top passed mid-screen most recently (nearest above it);
      // by position, not by link order, since the links aren't in page order (Work comes last on the page)
      let current = "", best = -Infinity;
      for (const { href } of nav.links) {
        const top = document.querySelector(href)?.getBoundingClientRect().top;
        if (top !== undefined && top < innerHeight / 2 && top > best) { best = top; current = href; }
      }
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  // the open menu is an ink overlay, so the bar reads as if it sat on an ink section
  const cream = open || tone === "cream";
  // same rule as section links: ink on accent sections, accent on cream and ink ones (the open menu is ink)
  const hover = onAccent && !open ? "hover:text-ink focus-visible:text-ink" : "hover:text-accent focus-visible:text-accent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 transition-colors duration-300 md:px-8 ${
        cream ? "text-cream" : "text-ink"
      }`}
    >
      <a href="#top" onClick={() => setOpen(false)} className={`font-logo text-lg uppercase tracking-[0.08em] transition-colors duration-200 ${hover}`}>
        {brand}
      </a>
      <nav aria-label="Primary" className="hidden md:block">
        <ul className="flex gap-8 font-sans text-sm">
          {nav.links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={`flex items-center gap-2 transition-colors duration-200 ${hover}`} aria-current={active === href ? "true" : undefined}>
                <span className={`h-1.5 w-1.5 rounded-full bg-current transition-opacity ${active === href ? "opacity-100" : "opacity-0"}`} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="hidden md:block">
        <Pill href={nav.cta.href} className={cream ? "" : "bg-ink! text-cream! [&>span]:bg-cream! [&>span]:text-ink!"}>
          {nav.cta.label}
        </Pill>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] md:hidden ${hover}`}
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden className="relative block h-2.5 w-5">
          <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
        </span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 -z-10 flex flex-col justify-between bg-ink px-4 pb-8 pt-28 text-cream md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="border-t border-cream/15">
            {nav.links.map(({ label, href }, i) => (
              <li key={href} className="border-b border-cream/15">
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active === href ? "true" : undefined}
                  className="flex items-baseline justify-between py-4 font-display text-[clamp(40px,12vw,64px)] leading-none tracking-[-0.04em] transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {label}
                  <span className="font-mono text-[10px] tracking-[0.2em] opacity-50">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div onClick={() => setOpen(false)}>
          <Pill href={nav.cta.href}>{nav.cta.label}</Pill>
        </div>
      </div>
    </header>
  );
}
