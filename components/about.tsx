import type { ReactNode } from "react";
import { Reveal, Scramble } from "./fx";

type AboutProps = {
  eyebrow?: string;
  headline?: ReactNode;
  paragraphs?: string[];
  values?: readonly (readonly [string, string, string])[];
};

// Defaults are sample copy: replace with the real brand voice.
export function About({
  eyebrow = "// About",
  headline = (
    <>
      Made quiet.
      <br />
      <span className="text-brand">Worn loud</span>
      <br />
      enough.
    </>
  ),
  paragraphs = [
    "Say who the brand is for and the moments it belongs in. No hype, no countdown clocks.",
    "Say how it's made and what it won't do. Keep it short and honest.",
  ],
  values = [
    ["01", "Low volume", "No loud logos. If you know, you know."],
    ["02", "Built to last", "Heavy fabrics, plain cuts, made to be lived in."],
    ["03", "Worn in", "Every piece looks better the longer you've had it."],
  ],
}: AboutProps) {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="font-mono text-xs tracking-[0.4em] text-brand uppercase">
        <Scramble text={eyebrow} />
      </p>
      <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="text-5xl leading-[0.95] font-bold tracking-tighter sm:text-7xl">{headline}</h2>
        </Reveal>
        <Reveal delay={0.15} className="space-y-6 text-lg text-ash-700">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-px border border-ash-300 bg-ash-300 sm:grid-cols-3">
        {values.map(([n, title, body], i) => (
          <Reveal as="li" key={n} delay={i * 0.12} className="bg-mist-50 p-6">
            <p className="font-mono text-xs tracking-widest text-brand">{n}</p>
            <h3 className="mt-3 text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-ash-700">{body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
