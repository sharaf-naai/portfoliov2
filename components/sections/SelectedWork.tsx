"use client";
import { PaintSurface } from "../PaintTrail";
import Image from "next/image";
import { work } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";
import SplitLines from "../ui/SplitLines";

const layout = ["", "md:mt-40"];

export default function SelectedWork() {
  return (
    <section id="work" data-trail="accent" data-nav="ink" className="bg-cream px-4 pb-20 pt-20 text-ink md:px-8 md:pb-28">
      <PaintSurface />
      <div className="flex justify-between gap-6">
        <MonoLabel className="shrink-0">{work.label}</MonoLabel>
        <MonoLabel className="text-right">{work.meta}</MonoLabel>
      </div>

      <div className="mt-16 flex flex-col justify-between gap-6 md:mt-24 md:flex-row md:items-end">
        <SplitLines text={work.heading} className="font-display text-[clamp(56px,8vw,128px)] leading-[0.85] tracking-[-0.04em]" accentClassName="font-serif italic font-normal tracking-normal text-accent" />
        <p className="max-w-xs text-[15px] leading-relaxed opacity-70">{work.intro}</p>
      </div>

      <ul className="mt-14 grid items-start gap-14 md:mt-20 md:grid-cols-[1.7fr_1fr] md:gap-10">
        {work.projects.map((p, i) => (
          <li key={p.title} className={`${layout[i % layout.length]} ${i % 2 ? "mx-auto w-full max-w-sm md:max-w-none" : ""}`}>
            <header className="mb-4 flex items-end justify-between gap-4 border-b border-ink/15 pb-3">
              <div className="min-w-0">
                <span className="font-mono text-[11px] opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl leading-none tracking-[-0.02em] md:text-3xl">{p.title}</h3>
                <p className="mt-1 text-[14px] opacity-70">{p.purpose}</p>
              </div>
              <span className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                {p.category} · {p.year}
              </span>
            </header>
            <Image src={p.image} alt={p.purpose} width={1600} height={923} className="w-full rounded-2xl" />
          </li>
        ))}
      </ul>
    </section>
  );
}
