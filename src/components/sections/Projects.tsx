"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import type { Project } from "@/content/types";
import { ArrowUpRight } from "../ui/Icons";
import { Placeholder } from "../ui/Placeholder";
import { SectionHeading } from "../ui/SectionHeading";
import { Spotlight } from "../ui/Spotlight";
import { StatusPill } from "../ui/StatusPill";
import { KotsDemo } from "./KotsDemo";
import { RoundsTracker } from "./RoundsTracker";

// Keep in sync with the `stack` custom variant in globals.css.
const STACK_QUERY = "(min-width: 1024px) and (min-height: 760px)";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function Projects({
  dict,
  kots,
  rounds,
}: {
  dict: Dictionary["projects"];
  kots: Dictionary["kots"];
  rounds: Dictionary["rounds"];
}) {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start start", "end end"] });
  const stacked = useMediaQuery(STACK_QUERY);
  const total = dict.items.length;

  return (
    <section id="projects" className="py-28 md:py-40">
      <div className="wrap">
        <SectionHeading heading={dict.heading} aside={<p className="text-pretty">{dict.intro}</p>} />
      </div>

      <div ref={list} className="wrap mt-16 flex flex-col gap-8 stack:gap-[16vh]">
        {dict.items.map((project, i) => (
          <StackItem key={project.id} index={i} total={total} progress={scrollYProgress} stacked={stacked}>
            <ProjectCard project={project} index={i} labels={dict.labels} kots={kots} rounds={rounds} />
          </StackItem>
        ))}
      </div>
    </section>
  );
}

/** Sticky wrapper: each card pins below the previous one, which shrinks and dims as it gets covered. */
function StackItem({
  index,
  total,
  progress,
  stacked,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
  children: React.ReactNode;
}) {
  const behind = total - 1 - index;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - behind * 0.035]);
  const shade = useTransform(progress, [index / total, 1], [0, behind * 0.16]);

  return (
    <div className="stack:sticky" style={{ top: `calc(5.5rem + ${index * 22}px)` }}>
      <motion.div className="relative origin-top" style={stacked ? { scale } : undefined}>
        {children}
        {stacked ? (
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 rounded-[1.25rem] bg-ink-950"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

function ProjectCard({
  project: p,
  index,
  labels,
  kots,
  rounds,
}: {
  project: Project;
  index: number;
  labels: Dictionary["projects"]["labels"];
  kots: Dictionary["kots"];
  rounds: Dictionary["rounds"];
}) {
  return (
    <Spotlight
      id={`project-${p.id}`}
      className="scroll-mt-28 overflow-hidden rounded-[1.25rem] border border-line bg-ink-900 shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 font-mono text-[11px] tracking-[0.16em] text-dim uppercase md:px-7">
        <span className="flex items-center gap-3">
          <span className="text-orange">P/{String(index + 1).padStart(2, "0")}</span>
          <span className="hidden normal-case sm:inline">{p.domain}</span>
        </span>
        <StatusPill {...p.status} />
      </div>

      <div className="grid gap-8 p-5 md:p-7 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col lg:col-span-5">
          <h3 className="text-4xl font-semibold tracking-[-0.045em] md:text-5xl">{p.name}</h3>
          <p className="mt-3 font-serif text-xl leading-snug text-pretty text-muted italic md:text-[1.4rem]">{p.tagline}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-pretty text-muted">{p.description}</p>

          {p.note ? (
            <div className="mt-5 rounded-xl border border-dashed border-orange/35 bg-orange/[0.04] p-4">
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-orange uppercase">{p.note.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-fg/85">{p.note.body}</p>
            </div>
          ) : null}

          <div className="mt-5">
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-dim uppercase">{labels.highlights}</p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-fg/85">
                  <span className="font-mono text-orange">+</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
            {p.stack.length ? (
              <ul className="flex flex-wrap gap-1.5" aria-label={labels.stack}>
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-ink-850 px-2 py-1 font-mono text-[11px] text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            ) : (
              <span />
            )}
            {p.links.length ? (
              <div className="flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-orange hover:text-orange"
                  >
                    {l.label}
                    <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-7">
          {p.visual === "kots" ? (
            <KotsDemo dict={kots} />
          ) : (
            <Placeholder
              label={p.imageLabel}
              src={p.image}
              alt={`${p.name} — ${p.domain}`}
              stamp={p.stamp}
              className="aspect-[16/10] w-full"
            >
              {p.visual === "rounds" ? <RoundsTracker dict={rounds} /> : null}
            </Placeholder>
          )}
        </div>
      </div>
    </Spotlight>
  );
}
