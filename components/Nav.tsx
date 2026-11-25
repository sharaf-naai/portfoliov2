"use client";
import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/content";
import Pill from "./ui/Pill";

/** Fixed nav. Text color follows the section under it (`data-nav`), active link follows the section in view. */
export default function Nav() {
  const [tone, setTone] = useState<"ink" | "cream">("ink");
  const [active, setActive] = useState("");
  const [onCream, setOnCream] = useState(false);

  useEffect(() => {
    const update = () => {
      const under = document.elementsFromPoint(innerWidth / 2, 30).map((el) => el.closest<HTMLElement>("[data-nav]")).find(Boolean);
      setTone(under?.dataset.nav === "cream" ? "cream" : "ink");
      // cream backgrounds are the only ones with ink nav text and red paint; a cream hover would vanish there
      setOnCream(under?.dataset.nav === "ink" && under.dataset.trail === "red");
      let current = "";
      for (const { href } of nav.links) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top < innerHeight / 2) current = href;
      }
      setActive(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  const hover = onCream ? "hover:text-red focus-visible:text-red" : "hover:text-cream focus-visible:text-cream";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 transition-colors duration-300 md:px-8 ${
        tone === "cream" ? "text-cream" : "text-ink"
      }`}
    >
      <a href="#top" className={`font-logo text-lg uppercase tracking-[0.08em] transition-colors duration-200 ${hover}`}>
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
      <Pill href={nav.cta.href} className={tone === "cream" ? "" : "bg-ink! text-cream! [&>span]:bg-cream! [&>span]:text-ink!"}>
        {nav.cta.label}
      </Pill>
    </header>
  );
}
