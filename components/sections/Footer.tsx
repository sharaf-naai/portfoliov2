"use client";
import { footer } from "@/lib/content";
import { CLEAR_EVENT, PaintSurface } from "../PaintTrail";
import { Arrow } from "../ui/Pill";
import SplitLines from "../ui/SplitLines";

export default function Footer() {
  return (
    <footer id="contact" data-trail="accent" data-nav="cream" className="bg-ink px-4 pb-8 pt-28 text-cream md:px-8">
      <PaintSurface />
      <SplitLines
        text={footer.heading}
        className="font-display text-[clamp(72px,17vw,300px)] leading-[0.85] tracking-[-0.04em]"
        accentClassName="font-serif italic font-normal tracking-normal text-accent"
      />
      <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="max-w-sm text-[15px] opacity-70">{footer.intro}</p>
          <a href={`mailto:${footer.email}`} className="mt-4 inline-flex max-w-full items-center gap-2 text-[clamp(18px,5.4vw,36px)] underline-offset-8 [overflow-wrap:anywhere] hover:underline">
            {footer.email} <Arrow />
          </a>
        </div>
        <ul className="flex flex-wrap gap-6 text-sm">
          {footer.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="opacity-70 transition-[opacity,color] hover:opacity-100">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">{footer.copyright}</p>
        <button
          type="button"
          onClick={() => dispatchEvent(new Event(CLEAR_EVENT))}
          className="hidden rounded-full border border-cream/30 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-cream hover:text-ink paint:inline-block"
        >
          {footer.clear}
        </button>
      </div>
    </footer>
  );
}
