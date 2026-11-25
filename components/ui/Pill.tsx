export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className={`h-[0.7em] w-[0.7em] ${className}`}>
      <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Pill({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full bg-cream py-1.5 pl-5 pr-1.5 font-sans text-sm font-medium text-ink transition-transform hover:scale-[1.03] ${className}`}
    >
      {children}
      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-cream transition-transform group-hover:rotate-45">
        <Arrow />
      </span>
    </a>
  );
}
