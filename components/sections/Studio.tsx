"use client";
import { PaintSurface } from "../PaintTrail";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { studio } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WEIGHTS: Record<number, string> = { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold", 800: "Extrabold", 900: "Black" };
const clamp01 = gsap.utils.clamp(0, 1);
const ease = gsap.parseEase("power2.inOut");

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-t border-ink/10 py-2.5">
      <span className="opacity-50">{label}</span>
      {children}
    </div>
  );
}

function CursorTag({ label, tone, className }: { label: string; tone: "accent" | "ink"; className: string }) {
  return (
    <div data-tag className={`pointer-events-none absolute flex items-start gap-1 ${className}`} aria-hidden>
      <svg viewBox="0 0 12 12" className={`h-3.5 w-3.5 ${tone === "accent" ? "text-accent" : "text-ink"}`}>
        <path d="M1 1l10 4-4.2 1.6L5 11z" fill="currentColor" />
      </svg>
      <span className={`mt-2 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-cream ${tone === "accent" ? "bg-accent" : "bg-ink"}`}>
        {label}
      </span>
    </div>
  );
}

export default function Studio() {
  const root = useRef<HTMLElement>(null);
  const q = (s: string) => root.current!.querySelector<HTMLElement>(`[data-s="${s}"]`)!;

  useGSAP(() => {
    const txt = q("text"), line2 = q("line2"), skel = q("skel");
    const out = { weight: q("weight"), size: q("size"), lead: q("lead"), track: q("track"), fill: q("fill"), swatch: q("swatch"), toggle: q("toggle") };

    const render = (p: number) => {
      const e = ease(p);
      const endSize = Math.min(128, innerWidth * (innerWidth < 768 ? 0.1 : 0.068));
      const size = 26 + (endSize - 26) * e;
      const weight = 300 + 600 * e;
      const lead = 1.3 - 0.42 * e;
      const track = -4 * e;
      const fill = 50 + 50 * e;
      txt.style.fontSize = `${size}px`;
      txt.style.fontWeight = `${weight}`;
      txt.style.lineHeight = `${lead}`;
      txt.style.letterSpacing = `${track / 100}em`;
      txt.style.color = `rgb(11 11 15 / ${fill}%)`;
      const reveal = clamp01((p - 0.4) / 0.35);
      line2.style.opacity = `${reveal}`;
      line2.style.transform = `translateY(${(1 - reveal) * 0.4}em)`;
      skel.style.opacity = `${1 - clamp01(p / 0.35)}`;
      const w = Math.round(weight / 100) * 100;
      out.weight.textContent = `${w} ${WEIGHTS[w]}`;
      out.size.textContent = `${Math.round(size)}`;
      out.lead.textContent = lead.toFixed(2);
      out.track.textContent = `${track.toFixed(1)}%`;
      out.fill.textContent = `${Math.round(fill)}%`;
      out.swatch.style.opacity = `${fill / 100}`;
      out.toggle.dataset.on = p > 0.6 ? "true" : "false";
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      render(0);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });
      // collaborators wandering around the artboard
      gsap.to("[data-tag]", {
        x: "random(-60, 60)",
        y: "random(-40, 40)",
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        repeatRefresh: true,
        stagger: 0.6,
      });
    });
    mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
      render(1);
      const r = () => render(1);
      addEventListener("resize", r);
      return () => removeEventListener("resize", r);
    });
  }, { scope: root });

  return (
    <section
      ref={root}
      id="studio"
      data-trail="accent"
      data-nav="ink"
      aria-label="Studio"
      className="relative bg-cream text-ink md:motion-safe:h-[300vh]"
    >
      <PaintSurface />
      <div className="flex min-h-svh flex-col px-4 pb-8 pt-20 md:top-0 md:h-svh md:px-8 md:motion-safe:sticky">
        <div className="flex items-start justify-between">
          <MonoLabel>{studio.label}</MonoLabel>
          <span className="flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1">
            <span className="flex gap-1" aria-hidden>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink/30" />
            </span>
            <MonoLabel className="opacity-100">{studio.badge}</MonoLabel>
          </span>
        </div>

        <div className="grid flex-1 items-center gap-10 py-10 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px]">
          {/* artboard */}
          <div className="relative">
            <div className="relative inline-block max-w-full outline outline-1 outline-accent/60">
              {(["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"] as const).map((pos) => (
                <span key={pos} aria-hidden className={`absolute h-2 w-2 border border-accent bg-cream ${pos}`} />
              ))}
              <h2 data-s="text" className="p-3 font-sans">
                <span className="block">{studio.start}</span>
                <span data-s="line2" className="block">
                  {studio.end.split("*")[0]}
                  <em className="font-serif font-normal text-accent">{studio.end.split("*")[1]}</em>
                </span>
              </h2>
            </div>
            <div data-s="skel" className="mt-6 space-y-3" aria-hidden>
              <div className="h-2.5 w-64 max-w-full rounded-full bg-ink/10" />
              <div className="h-2.5 w-44 rounded-full bg-ink/10" />
              <span className="mt-3 inline-block rounded-full border border-ink/40 px-4 py-1.5 text-sm">{studio.learnMore}</span>
            </div>
            <CursorTag label={studio.collaborators[0]} tone="accent" className="-top-10 left-[55%]" />
            <CursorTag label={studio.collaborators[1]} tone="ink" className="-bottom-6 left-[20%]" />
          </div>

          {/* inspector */}
          <aside aria-label="Inspector" className="rounded-xl bg-ink/[0.06] p-4 font-mono text-[11px] uppercase tracking-[0.08em]">
            <div className="mb-2 flex justify-between">
              <span>Text</span>
              <span className="opacity-50">Inspector</span>
            </div>
            <Row label="Font"><span>Inter</span></Row>
            <Row label="Weight"><span data-s="weight">300 Light</span></Row>
            <Row label="Size"><span><span data-s="size">26</span> px</span></Row>
            <Row label="Leading"><span data-s="lead">1.30</span></Row>
            <Row label="Tracking"><span data-s="track">0.0%</span></Row>
            <Row label="Fill">
              <span className="flex items-center gap-2">
                <span data-s="swatch" className="h-3.5 w-3.5 rounded-sm bg-ink" />
                0B0B0F <span data-s="fill">50%</span>
              </span>
            </Row>
            <Row label="Auto width">
              <span
                data-s="toggle"
                data-on="false"
                className="relative h-4 w-7 rounded-full bg-ink/20 transition-colors data-[on=true]:bg-accent [&[data-on=true]>span]:translate-x-3"
              >
                <span className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-cream transition-transform" />
              </span>
            </Row>
          </aside>
        </div>
      </div>
    </section>
  );
}
