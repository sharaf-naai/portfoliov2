import { PaintSurface } from "../PaintTrail";
import { services, whatWeDo } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";
import SplitLines from "../ui/SplitLines";

export default function WhatWeDo() {
  return (
    <section id="services" data-trail="accent" data-nav="cream" className="bg-ink px-4 pb-16 pt-20 text-cream md:px-8 md:pb-24">
      <PaintSurface />
      <div className="flex justify-between gap-6">
        <MonoLabel className="shrink-0">{whatWeDo.label}</MonoLabel>
        <MonoLabel className="text-right">{whatWeDo.meta}</MonoLabel>
      </div>
      <div className="mt-16 flex flex-col gap-12 md:mt-28 md:flex-row md:items-end md:justify-between">
        <SplitLines
          text={whatWeDo.heading}
          className="font-display text-[clamp(64px,13vw,220px)] leading-[0.85] tracking-[-0.04em]"
        />
        <nav aria-label="Services index">
          <ol className="min-w-56 border-t border-cream/15">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-cream/15">
                <a href={`#${s.id}`} className="group flex items-center justify-between gap-6 py-2.5 transition-colors hover:text-accent">
                  <span className="text-lg">{s.title}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] opacity-50">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
