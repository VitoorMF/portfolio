import type { Heading } from "@/content/types";
import { RevealWords } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export function SectionHeading({ heading, aside }: { heading: Heading; aside?: React.ReactNode }) {
  return (
    <header className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-orange uppercase">
          <span className="inline-block size-1.5 bg-orange" />
          <ScrambleText text={`${heading.index} / ${heading.label}`} />
        </p>
        <h2 className="mt-6 text-[clamp(2.4rem,6.5vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance">
          <RevealWords text={heading.a} />{" "}
          <RevealWords
            text={heading.b}
            delay={0.15}
            className="font-serif font-normal tracking-[-0.02em] text-muted italic"
          />
        </h2>
      </div>
      {aside ? <div className="text-muted lg:col-span-4 lg:pb-2">{aside}</div> : null}
    </header>
  );
}
