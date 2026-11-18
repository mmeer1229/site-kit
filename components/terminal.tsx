import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const sample = [
  "> TERMINAL",
  "> secure uplink .......... OK",
  "> decrypting transmission...",
  "> SIGNAL DETECTED",
  "> drop_01 ................ CLASSIFIED",
  '> "say something short and memorable here."',
];

// Fake boot sequence: lines type in one by one when scrolled into view.
export function Terminal({ lines = sample }: { lines?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setShown(lines.length);
    const id = setInterval(() => setShown((n) => (n >= lines.length ? n : n + 1)), 650);
    return () => clearInterval(id);
  }, [inView, reduce, lines.length]);

  return (
    <section id="terminal" className="scanlines bg-ash-900 px-4 py-20 sm:px-6 sm:py-28">
      <div
        ref={ref}
        className="mx-auto min-h-72 max-w-3xl border border-mist-300/30 p-6 font-mono text-sm text-mist-300 shadow-[0_0_60px_color-mix(in_srgb,var(--color-brand)_18%,transparent)] sm:p-8 sm:text-base"
      >
        <p className="mb-5 flex items-center gap-2 text-xs tracking-widest text-ash-500 uppercase">
          <span className="size-2 rounded-full bg-brand" /> uplink active
        </p>
        {/* full text is always in the DOM for screen readers; lines reveal visually */}
        {lines.map((line, i) => (
          <p key={line} className={i < shown ? "mb-2" : "mb-2 invisible"}>
            {line}
          </p>
        ))}
        <span className="cursor text-brand" aria-hidden="true">█</span>
      </div>
    </section>
  );
}
