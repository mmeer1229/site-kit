import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

// 1. Fade up + a short horizontal glitch before settling, once, on scroll-in.
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: [0, 0.9, 0.5, 1], x: [-10, 6, -3, 0], y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </M>
  );
}

// 2. Text decodes left to right from noise: on scroll-in and on hover.
// Use on monospace text only; proportional fonts would jitter in width.
const GLYPHS = "█▓▒░/<>_-+=#%";

export function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const raf = useRef(0);
  const [out, setOut] = useState(text);

  const run = useCallback(() => {
    if (reduce) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 700, 1);
      const done = Math.floor(p * text.length);
      setOut(
        [...text].map((c, i) => (c === " " || i < done ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""),
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [text, reduce]);

  useEffect(() => {
    if (inView) run();
    return () => cancelAnimationFrame(raf.current);
  }, [inView, run]);

  return (
    <span ref={ref} onMouseEnter={run} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

// 3. Image unmasks top to bottom behind a glowing blue scanline.
export function ImageReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div>{children}</div>;
  const transition = { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const };
  const viewport = { once: true, amount: 0.3 };
  return (
    <div className="relative overflow-hidden">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={viewport}
        transition={transition}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-0.5 bg-brand shadow-[0_0_12px_2px_rgb(47_109_184/0.6)]"
        initial={{ top: "0%", opacity: 1 }}
        whileInView={{ top: "100%", opacity: [1, 1, 0] }}
        viewport={viewport}
        transition={transition}
      />
    </div>
  );
}
