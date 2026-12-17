"use client";
import { PaintSurface } from "../PaintTrail";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { me, hero } from "@/lib/content";
import MonoLabel from "../ui/MonoLabel";
import Pill, { Arrow } from "../ui/Pill";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    // Script swashes spill far outside the text box, so size and place the signature by its real ink
    // (canvas measureText), not its layout box: as wide as the hero, at most ~half the screen tall, centered.
    const el = word.current!;
    const ink = el.firstElementChild as HTMLElement;
    const ctx = document.createElement("canvas").getContext("2d")!;
    let lastW = -1, lastH = -1;
    const fit = () => {
      lastW = el.clientWidth;
      lastH = el.clientHeight;
      ctx.font = `100px ${getComputedStyle(ink).fontFamily}`;
      const m = ctx.measureText(me.signature);
      const inkW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const inkH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const size = Math.min((99 * lastW) / inkW, (100 * innerHeight * 0.68) / inkH);
      const k = size / 100;
      el.style.fontSize = `${size}px`;
      // line box = font ascent + descent, so the baseline sits at fontAscent; shift the ink's top-left to the box corner
      ink.style.lineHeight = `${m.fontBoundingBoxAscent + m.fontBoundingBoxDescent}%`; // measured at 100px, so px == %
      // centered on the free middle of the hero; it may overlap the bottom copy, which sits above it
      ink.style.top = `${(lastH - inkH * k) / 2 + (m.actualBoundingBoxAscent - m.fontBoundingBoxAscent) * k}px`;
      ink.style.paddingLeft = `${m.actualBoundingBoxLeft * k}px`;
      ink.style.marginLeft = `${(lastW - inkW * k) / 2}px`;
    };
    fit();
    const ro = new ResizeObserver(() => { if (el.clientWidth !== lastW || el.clientHeight !== lastH) fit(); });
    ro.observe(el);
    addEventListener("resize", fit); // height cap depends on the viewport height
    document.fonts?.addEventListener("loadingdone", fit);

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // "signing": wipe the ink in left to right (negative insets keep the swashes outside the box visible)
      gsap.timeline({ delay: 0.2 })
        .fromTo(ink, { clipPath: "inset(-60% 100% -60% -20%)" }, { clipPath: "inset(-60% -20% -60% -20%)", duration: 1.8, ease: "power2.inOut" })
        .from("[data-fade]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, "-=0.9");
    }
    return () => {
      ro.disconnect();
      removeEventListener("resize", fit);
      document.fonts?.removeEventListener("loadingdone", fit);
    };
  }, { scope: root });

  return (
    <section
      ref={root}
      id="top"
      data-trail="ink"
      data-nav="cream"
      className="relative flex h-svh min-h-[620px] flex-col justify-between overflow-hidden bg-accent px-4 pb-6 pt-20 text-cream md:px-8 md:pb-8"
    >
      <PaintSurface />
      <div className="flex items-start justify-between gap-4" data-fade>
        <MonoLabel>{hero.label}</MonoLabel>
        <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 paint:flex md:text-[11px]">
          <svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3">
            <path d="M2 1v9l2.6-2.4L6.4 11l1.6-.7-1.8-3.4H9.5z" fill="currentColor" />
          </svg>
          {hero.hint}
        </span>
      </div>

      <h1 ref={word} aria-label={me.name} className="relative min-h-0 flex-1 whitespace-nowrap font-name font-normal">
        <span aria-hidden className="absolute left-0 block w-max">{me.signature}</span>
      </h1>

      <div className="grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-[clamp(28px,3.6vw,56px)] leading-[0.95] text-ink" data-fade>
            <span className="block font-display tracking-[-0.04em]">{hero.line1}</span>
            <span className="block font-serif italic">{hero.line2}</span>
          </p>
          <MonoLabel className="mt-4 block" >
            <span data-fade className="inline-block">{hero.disciplines}</span>
          </MonoLabel>
        </div>
        <div className="md:justify-self-end md:max-w-sm" data-fade>
          <p className="text-[15px] leading-relaxed">{hero.body}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Pill href={hero.cta.href}>{hero.cta.label}</Pill>
            <a href={hero.link.href} className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">
              {hero.link.label} <Arrow />
            </a>
          </div>
        </div>
      </div>
      <span data-fade className="absolute bottom-2 right-4 hidden font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 md:right-8 md:block">
        {hero.scroll} ↓
      </span>
    </section>
  );
}
