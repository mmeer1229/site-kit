// Lambda-in-a-ring mark. Colour comes from `currentColor`.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 436" className={className} fill="currentColor" role="img" aria-label="Paramour">
      <circle cx="224" cy="218" r="187" fill="none" stroke="currentColor" strokeWidth="46" />
      <path d="M162 100H237L300 290L330 279L345 308L273 333L228 222L160 322H115L211 165L205 138H162Z" />
    </svg>
  );
}
