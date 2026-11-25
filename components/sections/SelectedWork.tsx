"use client";
import { PaintSurface } from "../PaintTrail";
import { useState } from "react";
import { work } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";
import SplitLines from "../ui/SplitLines";

export default function SelectedWork() {
  const [active, setActive] = useState(0);

  return (
    <section id="work" data-trail="red" data-nav="ink" className="bg-cream px-4 pb-20 pt-20 text-ink md:px-8 md:pb-28">
      <PaintSurface />
      <div className="flex justify-between gap-6">
        <MonoLabel className="shrink-0">{work.label}</MonoLabel>
        <MonoLabel className="text-right">{work.meta}</MonoLabel>
      </div>

      <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-[1fr_1.3fr_0.8fr] lg:gap-10">
        <div>
          <SplitLines text={work.heading} className="font-display text-[clamp(56px,8vw,128px)] leading-[0.85] tracking-[-0.04em]" accentClassName="font-serif italic font-normal tracking-normal text-red" />
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed opacity-70">{work.intro}</p>
        </div>

        <ol className="self-start border-t border-ink/15">
          {work.projects.map((p, i) => (
            <li key={p.title} className="border-b border-ink/15">
              <a
                href="#work"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-4 transition-[color,padding] duration-300 sm:grid-cols-[2.5rem_1fr_8rem_3rem] ${
                  active === i ? "pl-2 text-red" : ""
                }`}
              >
                <span className="font-mono text-[11px] opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium md:text-xl">{p.title}</span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 sm:block">{p.category}</span>
                <span className="font-mono text-[11px] opacity-60">{p.year}</span>
              </a>
            </li>
          ))}
        </ol>

        {/* preview: all cards stacked, active one crossfades in */}
        <div aria-hidden className="relative hidden aspect-[3/4] overflow-hidden rounded-2xl lg:block">
          {work.projects.map((p, i) => (
            <div
              key={p.title}
              className={`absolute inset-0 flex flex-col justify-between p-6 transition-[opacity,transform] duration-500 ease-out ${
                i % 2 ? "bg-ink text-cream" : "bg-red text-ink"
              } ${active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                {p.category} — {p.year}
              </span>
              <span className="font-serif text-5xl italic leading-none">{p.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
