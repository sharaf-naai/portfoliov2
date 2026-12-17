"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PaintSurface } from "../PaintTrail";
import { processSteps } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";
import SplitLines from "../ui/SplitLines";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // the timeline line fills as the steps scroll through, and each step rises in as it arrives
    gsap.from("[data-line]", {
      scaleX: 0,
      ease: "none",
      scrollTrigger: { trigger: "[data-steps]", start: "top 80%", end: "bottom 60%", scrub: true },
    });
    gsap.from("[data-step]", {
      y: 48,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-steps]", start: "top 80%" },
    });
  }, { scope: root });

  return (
    <section ref={root} id="process" data-trail="ink" data-nav="cream" className="bg-accent px-4 pb-20 pt-20 text-cream md:px-8 md:pb-28">
      <PaintSurface />
      <div className="flex justify-between gap-6">
        <MonoLabel className="shrink-0">{processSteps.label}</MonoLabel>
        <MonoLabel className="text-right">{processSteps.meta}</MonoLabel>
      </div>

      <div className="mt-16 flex flex-col gap-6 md:mt-24 md:flex-row md:items-end md:justify-between">
        <SplitLines
          text={processSteps.heading}
          className="font-display text-[clamp(56px,10vw,180px)] leading-[0.85] tracking-[-0.04em]"
          accentClassName="font-serif italic font-normal tracking-normal text-ink"
        />
        <p className="max-w-xs text-[15px] leading-relaxed opacity-80">{processSteps.intro}</p>
      </div>

      <div data-steps className="relative mt-16 md:mt-24">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-cream/20" />
        <div aria-hidden data-line className="absolute inset-x-0 top-0 h-0.5 origin-left bg-ink" />
        <ol className="grid gap-12 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.steps.map((s, i) => (
            <li key={s.title} data-step className="flex flex-col">
              <span aria-hidden className="font-display text-[clamp(64px,7vw,120px)] leading-[0.85] tracking-[-0.04em] text-ink">
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed opacity-80">{s.description}</p>
              <MonoLabel className="mt-6">{s.duration}</MonoLabel>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
