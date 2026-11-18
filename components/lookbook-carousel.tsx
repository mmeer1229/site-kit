import useEmblaCarousel from "embla-carousel-react";
import { Placeholder } from "./placeholder";
import { ImageReveal, Reveal, Scramble } from "./fx";

type LookbookProps = {
  eyebrow?: string;
  title?: string;
  /** Labels for placeholder slides; replace with real images as they exist. */
  slides?: string[];
  /** Optional first slide with a real image, shown grey + brand-tinted. */
  featured?: { src: string; alt: string; caption: string };
};

export function Lookbook({
  eyebrow = "// Collection 01",
  title = "Current transmissions",
  slides = ["LOOK_01", "LOOK_02", "LOOK_03", "LOOK_04", "LOOK_05"],
  featured,
}: LookbookProps) {
  const [viewport, embla] = useEmblaCarousel({ align: "start", loop: true });
  const slide = "min-w-0 shrink-0 basis-[72%] pl-4 sm:basis-[42%] lg:basis-[30%]";
  const caption = "mt-2 font-mono text-xs tracking-widest text-ash-700 uppercase";
  const arrow =
    "size-10 border border-ash-500 text-ash-700 transition-colors hover:border-brand hover:bg-brand hover:text-mist-50";

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.4em] text-brand uppercase">
            <Scramble text={eyebrow} />
          </p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        </div>
        <div className="flex gap-2 font-mono">
          <button onClick={() => embla?.scrollPrev()} aria-label="Previous look" className={arrow}>
            ←
          </button>
          <button onClick={() => embla?.scrollNext()} aria-label="Next look" className={arrow}>
            →
          </button>
        </div>
      </Reveal>

      <div ref={viewport} className="overflow-hidden">
        <div className="-ml-4 flex">
          {featured && (
            <figure className={slide}>
              <ImageReveal>
                <div className="relative aspect-[3/4] overflow-hidden bg-brand">
                  <img
                    src={featured.src}
                    alt={featured.alt}
                    className="size-full object-cover mix-blend-luminosity contrast-125 grayscale"
                  />
                  <div className="absolute inset-0 bg-brand mix-blend-screen opacity-40" />
                </div>
              </ImageReveal>
              <figcaption className={caption}>{featured.caption}</figcaption>
            </figure>
          )}
          {slides.map((label) => (
            <figure key={label} className={slide}>
              <ImageReveal>
                <Placeholder label={label} className="aspect-[3/4]" />
              </ImageReveal>
              <figcaption className={caption}>{label} // placeholder</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
