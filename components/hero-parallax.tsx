import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Logo } from "./logo";
import { Placeholder } from "./placeholder";
import { Scramble } from "./fx";
import { site } from "../config/site";

type HeroProps = {
  eyebrow?: string;
  title?: string;
  tagline?: string;
  /** Looping background clip (see the video-prep skill). Omit for a plain dark hero. */
  videoSrc?: string;
  /** Still frame: shown while the video loads and for reduced-motion users. */
  posterSrc?: string;
  /** Optional photo for the mid parallax layer; a placeholder box if omitted. */
  layerImage?: string;
};

// Parallax: each layer drifts down by a different amount as the hero scrolls
// away (70/55/40/10 %), so the far layers lag behind the foreground.
export function Hero({
  eyebrow = "// Signal detected",
  title = site.name,
  tagline = site.tagline,
  videoSrc,
  posterSrc,
  layerImage,
}: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const depth = (pct: number) => (reduce ? "0%" : `${pct}%`);
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", depth(70)]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", depth(55)]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", depth(40)]);
  const y4 = useTransform(scrollYProgress, [0, 1], ["0%", depth(10)]);
  const media = "absolute inset-0 size-full object-cover opacity-60 grayscale";

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate h-svh min-h-[640px] overflow-hidden bg-linear-to-b from-ash-900 via-[#141a22] to-ash-900"
    >
      {/* footage: desaturated, tinted brand colour, dimmed. Reduced-motion users get the still frame. */}
      {videoSrc && (
        <>
          {reduce ? (
            posterSrc && <img src={posterSrc} alt="" className={media} />
          ) : (
            <video src={videoSrc} poster={posterSrc} autoPlay muted loop playsInline aria-hidden="true" className={media} />
          )}
          <div className="absolute inset-0 bg-brand opacity-70 mix-blend-color" />
          <div className="absolute inset-0 bg-ash-900/55" />
        </>
      )}
      <div className="grid-bg absolute inset-0" />

      {/* layer 1: far, oversized mark */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 flex items-center justify-center">
        <Logo className="size-[85vmin] text-brand/25" />
      </motion.div>

      {/* layer 2: mid, image boxes */}
      <motion.div style={{ y: y2 }} className="absolute inset-0">
        {layerImage ? (
          <div className="absolute top-[18%] left-[6%] w-[34vw] max-w-72 -rotate-3 overflow-hidden bg-brand">
            <img src={layerImage} alt="" className="aspect-[3/4] w-full object-cover mix-blend-luminosity contrast-125 grayscale" />
            <div className="absolute inset-0 bg-brand mix-blend-screen opacity-40" />
          </div>
        ) : (
          <Placeholder dark label="IMG_01" className="absolute top-[18%] left-[6%] aspect-[3/4] w-[34vw] max-w-72 -rotate-3" />
        )}
        <Placeholder dark label="IMG_02" className="absolute top-[22%] right-[7%] aspect-[4/5] w-[28vw] max-w-60 rotate-2" />
      </motion.div>

      {/* layer 3: title */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <p className="mb-3 font-mono text-xs tracking-[0.4em] text-mist-300 uppercase sm:text-sm">
          <Scramble text={eyebrow} />
        </p>
        <h1 className="title-glitch text-[clamp(3rem,15.5vw,15rem)] leading-none font-bold tracking-tighter text-mist-50">
          {title}
        </h1>
        <p className="mt-4 font-mono text-xs tracking-widest text-ash-300 uppercase sm:text-sm">{tagline}</p>
      </motion.div>

      {/* layer 4: near, foreground boxes */}
      <motion.div style={{ y: y4 }} className="absolute inset-0">
        <Placeholder dark label="IMG_03" className="absolute bottom-[8%] left-[12%] aspect-square w-[22vw] max-w-44" />
        <Placeholder dark label="IMG_04" className="absolute right-[14%] bottom-[10%] aspect-[3/4] w-[20vw] max-w-40 -rotate-2" />
      </motion.div>

      <div className="scanlines pointer-events-none absolute inset-0" />
      <a
        href="#collection"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-[0.4em] text-ash-300 uppercase hover:text-mist-50"
      >
        Scroll ↓
      </a>
    </section>
  );
}
