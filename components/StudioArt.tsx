import MobileSource from "./MobileSource";
import { useEffect, useRef } from "react";

// Exact path from public/brand/honor-standard.svg, inline for the outline trace.
const standard = "M2 6H48L41 16V42L60 50L79 42V16L72 6H118L111 16V102L79 115V64L68 69V83L60 92L52 83V69L41 64V115L9 102V16ZM19 44L52 49V56L24 53ZM101 44L68 49V56L96 53Z";
const signatureSrc = ""; // Set to the founder’s signed SVG when supplied.

function Drawing({ detailed = false }: { detailed?: boolean }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={detailed ? .32 : .75}>
      <path className="axis" pathLength="1" d="M60 -29V149" />
      <g className="guides">
        {[2,9,41,79,111,118].map(x => <path key={x} pathLength="1" d={`M${x} -18V138`} />)}
        {[6,16,42,50,64,92,102,115].map(y => <path key={y} pathLength="1" d={`M-25 ${y}H145`} />)}
        <path pathLength="1" d="M-16 18L136 82M-16 82L136 18M-7 95.5L57 121.5M127 95.5L63 121.5" />
      </g>
      {detailed && (
        <g className="dimensions">
          <path d="M2 -10H118M9 127H111M130 6V115M118 6H136M79 115H136" />
          {[2,118].map(x => <path key={x} d={`M${x-2} -8l4 -4`} />)}
          {[9,41,79,111].map(x => <path key={x} d={`M${x-2} 129l4 -4`} />)}
          <path d="M128 8l4 -4M128 117l4 -4" />
          <g stroke="none" fill="currentColor" textAnchor="middle" fontSize="5.2" fontFamily="Geist,sans-serif">
            <text x="60" y="-14">116</text>
            <text transform="translate(137 60.5) rotate(-90)">109</text>
            <text x="25" y="135">32</text><text x="60" y="135">38</text><text x="95" y="135">32</text>
          </g>
        </g>
      )}
      <path className="standard" d={standard} fillRule="evenodd" pathLength="1" />
    </g>
  );
}

export function Workspace() {
  return (
    <div className="workspace" aria-hidden="true">
      <div className="workspace-photo">
        <picture>
          <MobileSource src="/studio/atelier.webp" sizes="120vw" />
          <img src="/studio/atelier.webp" width="2200" height="1467" alt="" loading="lazy" />
        </picture>
        <svg className="monitor" viewBox="0 0 2200 1467">
          <defs>
            <clipPath id="display">
              <path d="M855 703Q1110 698 1365 704L1363 922Q1109 913 857 921Z" />
            </clipPath>
            <radialGradient id="backlight">
              <stop stopColor="#bfab8c" stopOpacity=".18" />
              <stop offset="1" stopColor="#8a7b67" stopOpacity=".055" />
            </radialGradient>
          </defs>
          <g clipPath="url(#display)">
            <rect x="854" y="698" width="512" height="226" fill="url(#backlight)" />
            <g transform="matrix(.91 .002 .001 .91 1055 755)"><Drawing /></g>
          </g>
        </svg>
      </div>
    </div>
  );
}

export function Identity() {
  return (
    <div className="moodboard">
      <div className="specimen">
        <img src="/honor.svg" alt="" />
        <span>WEB STUDIOS</span>
        <b>Aa<i>Rr</i></b>
        <small>ABCDEFGHIJKLM<br/>NOPQRSTUVWXYZ<br/>0123456789</small>
      </div>
      <div className="proof"><img src="/editorial/honor-armored.webp" loading="lazy" alt="" /></div>
      <div className="architecture"><img src="/studio/arch.webp" loading="lazy" alt="" /></div>
      <div className="swatches"><span /><span /><span /></div>
      <div className="calling-card"><img src="/brand/honor-standard.svg" alt="" /></div>
    </div>
  );
}

export function Precision() {
  return (
    <div className="draft">
      <svg viewBox="-36 -36 192 192">
        <defs>
          <pattern id="unit-grid" patternUnits="userSpaceOnUse" width="6" height="6">
            <path d="M6 0H0V6" fill="none" stroke="currentColor" strokeWidth=".2" />
          </pattern>
        </defs>
        <rect width="120" height="120" fill="url(#unit-grid)" opacity=".36" />
        <Drawing detailed />
      </svg>
    </div>
  );
}

export function Signature() {
  const mark = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("signed");
      observer.disconnect();
    });
    observer.observe(mark.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <svg ref={mark} className="signature" viewBox="0 0 144 48" aria-hidden="true">
      <mask id="signature-ink">
        <path d="M-1 24H145" stroke="white" pathLength="1" strokeWidth="50" />
      </mask>
      <g mask="url(#signature-ink)">
        {signatureSrc ? <image href={signatureSrc} width="144" height="48" /> :
          <text x="2" y="35" fill="currentColor">Sharaf</text>}
      </g>
    </svg>
  );
}
