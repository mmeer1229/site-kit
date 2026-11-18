// Empty box standing in for photography until real shots exist.
export function Placeholder({
  label,
  className = "",
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder image ${label}`}
      className={`relative border border-dashed ${dark ? "border-mist-300/30 bg-ash-700/30" : "border-brand/50 bg-mist-100/70"} ${className}`}
    >
      <svg
        className={`absolute inset-0 size-full ${dark ? "text-mist-300/20" : "text-brand/25"}`}
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <path d="M0 0L100 100M100 0L0 100" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        className={`absolute bottom-2 left-2 px-1.5 py-0.5 font-mono text-[10px] tracking-widest uppercase ${dark ? "bg-ash-900 text-mist-300" : "bg-mist-50 text-brand-deep"}`}
      >
        {label}
      </span>
    </div>
  );
}
