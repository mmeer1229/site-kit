// Replace with the brand mark (SVG, drawn with currentColor so it can be re-tinted).
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" role="img" aria-label="Logo">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="12" />
      <circle cx="50" cy="50" r="12" />
    </svg>
  );
}
