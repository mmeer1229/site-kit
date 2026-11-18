// Text is duplicated so the -50% translate loops seamlessly.
export function Marquee({ text = "LOW VOLUME // HIGH SIGNAL // NOTHING TO PROVE // WEAR IT IN // " }: { text?: string }) {
  return (
    <div className="overflow-hidden border-y border-brand-deep bg-brand py-3 text-mist-50" aria-hidden="true">
      <div className="marquee flex w-max whitespace-nowrap font-mono text-sm tracking-[0.3em]">
        <span>{text.repeat(4)}</span>
        <span>{text.repeat(4)}</span>
      </div>
    </div>
  );
}
