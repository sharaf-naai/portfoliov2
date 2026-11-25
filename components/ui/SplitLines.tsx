"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Renders `text` word by word (*asterisks* = serif italic accent) and reveals it line by line on scroll. */
export default function SplitLines({
  text,
  as: Tag = "h2",
  className = "",
  accentClassName = "font-serif italic font-normal tracking-normal",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accentClassName?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    const words = gsap.utils.toArray<HTMLElement>("[data-word]", ref.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // group words into visual lines by their offsetTop, then stagger per line
    const tops = [...new Set(words.map((w) => w.offsetTop))];
    gsap.from(words, {
      yPercent: 110,
      duration: 1,
      ease: "power4.out",
      delay: (i) => tops.indexOf(words[i].offsetTop) * 0.1,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  }, { scope: ref });

  const parts = text.split(/(\*[^*]+\*)/).filter(Boolean);
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {parts.flatMap((part, pi) => {
        const accent = part.startsWith("*");
        return part
          .replace(/\*/g, "")
          .split(/\s+/)
          .filter(Boolean)
          .flatMap((word, wi) => [
            <span key={`${pi}-${wi}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] pr-[0.04em] align-bottom">
              <span data-word className={`inline-block ${accent ? accentClassName : ""}`}>
                {word}
              </span>
            </span>,
            " ",
          ]);
      })}
    </Tag>
  );
}
