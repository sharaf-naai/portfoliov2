import { PaintSurface } from "../PaintTrail";
import { process, services } from "@/lib/content";
import Pill, { Arrow } from "../ui/Pill";

export default function ProcessStrip() {
  return (
    <section aria-label="Services overview">
      <div data-trail="accent" data-nav="ink" className="flex flex-wrap items-center justify-between gap-4 bg-cream px-4 py-4 text-ink md:px-8">
      <PaintSurface />
        <ul className="flex flex-wrap gap-2">
          {services.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-1.5 text-sm transition-colors hover:bg-ink hover:text-cream">
                <span className="font-mono text-[10px] opacity-50">0{i + 1}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
        <a href={process.link.href} className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">
          {process.link.label} <Arrow />
        </a>
      </div>
      <div data-trail="accent" data-nav="cream" className="flex flex-wrap items-center justify-between gap-4 bg-ink px-4 py-5 text-cream md:px-8">
      <PaintSurface />
        <p className="font-mono text-[11px] uppercase tracking-[0.2em]">{process.band}</p>
        <Pill href={process.bandCta.href}>{process.bandCta.label}</Pill>
      </div>
    </section>
  );
}
