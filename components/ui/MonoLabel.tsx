export default function MonoLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 md:text-[11px] ${className}`}>
      {children}
    </span>
  );
}
