"use client";
import { PaintSurface } from "../PaintTrail";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { marquee } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Marquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // track holds two identical copies, so -50% loops seamlessly
    const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
    loop.totalTime(loop.duration() * 1000); // headroom so scrolling up can reverse it
    const skewTo = gsap.quickTo(track.current, "skewX", { duration: 0.4, ease: "power3" });
    let boost = 0, dir = 1;
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity();
        dir = self.direction;
        boost = Math.min(Math.abs(v) / 250, 6);
        skewTo(gsap.utils.clamp(-8, 8, -v / 300));
      },
    });
    const tick = () => {
      boost *= 0.92;
      loop.timeScale(dir * (1 + boost));
      if (boost < 0.05) skewTo(0);
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  }, { scope: root });

  const words = [...marquee, ...marquee];
  return (
    <section ref={root} data-trail="accent" data-nav="cream" aria-label="What I work on" className="overflow-hidden bg-ink py-10 text-cream md:py-14">
      <PaintSurface />
      <div ref={track} className="flex w-max items-center will-change-transform" aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`whitespace-nowrap px-6 font-display text-[clamp(56px,11vw,180px)] leading-[0.9] tracking-[-0.04em] md:px-10 ${i % 2 ? "text-outline" : ""}`}>
              {w}
            </span>
            <span className="h-3 w-3 shrink-0 rounded-full bg-accent md:h-4 md:w-4" />
          </span>
        ))}
      </div>
      <p className="sr-only">{marquee.join(", ")}</p>
    </section>
  );
}
