"use client";
import { PaintSurface } from "../PaintTrail";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services, type Service } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const THEME = {
  cream: { bg: "bg-cream text-ink", num: "text-accent", trail: "accent", nav: "ink" },
  accent: { bg: "bg-accent text-cream", num: "text-ink", trail: "ink", nav: "cream" },
  ink: { bg: "bg-ink text-cream", num: "text-accent", trail: "accent", nav: "cream" },
} as const;

function Panel({ s, i }: { s: Service; i: number }) {
  const theme = THEME[s.bg];
  return (
    <>
      {/* in-flow anchor: sticky panels report their stuck position, this one stays put */}
      <div id={s.id} data-anchor={i} aria-hidden className="h-0" />
      <article
        data-panel={i}
        data-trail={theme.trail}
        data-nav={theme.nav}
        aria-labelledby={`${s.id}-title`}
        className={`relative top-0 flex h-svh min-h-[560px] flex-col overflow-hidden px-4 pb-8 pt-20 md:px-8 motion-safe:sticky ${theme.bg}`}
      >
      <PaintSurface />
        <div className="flex justify-between gap-6">
          <MonoLabel className="shrink-0">0{i + 1} / 0{services.length}</MonoLabel>
          <MonoLabel className="text-right">{s.meta}</MonoLabel>
        </div>
        <div className="grid flex-1 items-center gap-6 md:grid-cols-[1.1fr_1fr]">
          <div className="order-2 md:order-1">
            <h3 id={`${s.id}-title`} className="overflow-hidden pb-[0.06em] font-display text-[clamp(34px,12vw,140px)] md:text-[clamp(48px,6.6vw,140px)] leading-[0.85] tracking-[-0.04em]">
              <span data-title className="inline-block">{s.title}</span>
            </h3>
            <p data-fade className="mt-6 max-w-md text-[15px] leading-relaxed opacity-80">{s.description}</p>
            <p data-fade className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 md:text-[11px]">
              {s.tags.join(" · ")}
            </p>
          </div>
          <div className="relative order-1 flex items-center justify-center md:order-2">
            <span data-num aria-hidden className={`font-display text-[clamp(150px,24vw,400px)] leading-[0.8] tracking-[-0.06em] ${theme.num}`}>
              0{i + 1}
            </span>
          </div>
        </div>
      </article>
    </>
  );
}

export default function ServicePanels() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    services.forEach((_, i) => {
      const panel = root.current!.querySelector(`[data-panel="${i}"]`)!;
      gsap.timeline({
        scrollTrigger: { trigger: `[data-anchor="${i}"]`, start: "top 60%" },
      })
        .from(panel.querySelector("[data-title]"), { yPercent: 110, duration: 1, ease: "power4.out" })
        .from(panel.querySelector("[data-num]"), { scale: 0.5, autoAlpha: 0, duration: 1, ease: "expo.out" }, 0)
        .from(panel.querySelectorAll("[data-fade]"), { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.25);
    });
  }, { scope: root });

  return (
    <div ref={root}>
      {services.map((s, i) => (
        <Panel key={s.id} s={s} i={i} />
      ))}
    </div>
  );
}
