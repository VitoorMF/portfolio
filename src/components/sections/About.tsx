import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import { CountUp } from "../ui/CountUp";
import { LiveClock } from "../ui/LiveClock";
import { Placeholder } from "../ui/Placeholder";
import { Reveal } from "../ui/Reveal";
import { RichText } from "../ui/RichText";
import { SectionHeading } from "../ui/SectionHeading";

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="wrap py-28 md:py-40">
      <SectionHeading heading={dict.heading} />

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <Placeholder label={dict.photoLabel} src={site.portrait || undefined} alt={dict.photoAlt} className="aspect-[4/5]" />
          <p className="mt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-dim uppercase">
            <span>{dict.photoCaption}</span>
            <span>
              <LiveClock className="text-muted" /> · UTC−3
            </span>
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          <div className="space-y-7">
            {dict.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-xl leading-[1.5] tracking-[-0.01em] text-pretty text-muted md:text-[1.65rem]">
                  <RichText text={p} />
                </p>
              </Reveal>
            ))}
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {dict.facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className="flex flex-col-reverse justify-end gap-3 bg-ink-950 p-5 md:p-6">
                <dt className="text-[13px] leading-snug text-muted">{f.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                  {f.numeric !== undefined ? <CountUp value={f.numeric} decimals={f.decimals} /> : f.value}
                  {f.suffix ? <span className="ml-0.5 text-lg font-normal tracking-normal text-dim">{f.suffix}</span> : null}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>

      <StackLayers dict={dict} />
    </section>
  );
}

/** The stack drawn as an architecture: languages on top, then layers from AI down to cloud. */
function StackLayers({ dict }: { dict: Dictionary["about"] }) {
  const n = dict.layers.length;
  return (
    <div className="mt-28">
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
          {dict.stackTitle}{" "}
          <span className="font-serif font-normal tracking-normal text-muted italic">{dict.stackKicker}</span>
        </h3>
      </Reveal>

      <div className="overflow-hidden rounded-2xl border border-line bg-ink-900">
        <Reveal y={16} className={`${ROW} border-b border-line bg-ink-850/60 lg:grid-cols-[220px_1fr]`}>
          <span className="font-mono text-[11px] tracking-[0.18em] text-orange-soft uppercase">{dict.languages.name}</span>
          <Chips items={dict.languages.items} />
        </Reveal>

        <ol className="divide-y divide-line">
          {dict.layers.map((layer, i) => (
            <Reveal
              as="li"
              key={layer.name}
              delay={(n - i) * 0.08}
              y={16}
              className={`${ROW} transition-colors duration-300 hover:bg-ink-850 lg:grid-cols-[220px_1fr_auto]`}
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-dim uppercase transition-colors group-hover:text-orange">
                L{n - i} · {layer.name}
              </span>
              <Chips items={layer.items} />
              <span className="hidden font-mono text-[11px] text-dim lg:inline">
                <span className="text-orange">●</span> ok
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}

const ROW = "group grid items-center gap-x-6 gap-y-3 px-5 py-5 sm:grid-cols-[180px_1fr] md:px-8 md:py-6";

function Chips({ items }: { items: string[] }) {
  return (
    <span className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg/90 transition-colors duration-300 group-hover:border-orange/50 md:text-base"
        >
          {item}
        </span>
      ))}
    </span>
  );
}
