"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content";
import { site } from "@/content/site";
import { ArrowDown, GitHub, LinkedIn } from "../ui/Icons";
import { Magnetic } from "../ui/Magnetic";
import { RichText } from "../ui/RichText";
import { DotField } from "./DotField";
import { Terminal } from "./Terminal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Delay (and optional rise distance) for the CSS `animate-rise` / `animate-pop` entrances. */
const enter = (delay: number, rise?: string) =>
  ({ animationDelay: `${delay}s`, ...(rise ? { "--rise": rise } : {}) }) as React.CSSProperties;

export function Hero({
  dict,
  terminal,
  locale,
}: {
  dict: Dictionary["hero"];
  terminal: Dictionary["terminal"];
  locale: Locale;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);
  const termY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-12">
      <DotField className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="pointer-events-none absolute -top-[28rem] -left-[26rem] -z-10 size-[1000px] bg-[radial-gradient(closest-side,rgba(255,122,26,0.14),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -right-[24rem] -bottom-[22rem] -z-10 size-[900px] bg-[radial-gradient(closest-side,rgba(79,125,255,0.14),transparent)]" />

      <div className="wrap flex flex-1 flex-col justify-center">
        <div
          style={enter(0.05, "12px")}
          className="animate-rise flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-[11px] tracking-[0.16em] uppercase"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-3 py-1 text-orange-soft">
            <span className="relative flex size-1.5">
              <span className="animate-ping-slow absolute inset-0 rounded-full bg-orange" />
              <span className="relative size-1.5 rounded-full bg-orange" />
            </span>
            {dict.status}
          </span>
          <span className="text-muted">{dict.eyebrow}</span>
        </div>

        <motion.h1 style={{ y: nameY, opacity: nameOpacity }} className="mt-8 select-none">
          <span className="sr-only">{site.name}</span>
          <span
            aria-hidden
            className="block text-[clamp(3.2rem,11vw,10rem)] leading-[0.86] font-semibold tracking-[-0.055em]"
          >
            <Letters text="Vitor Freire" delay={0.1} />
          </span>
          <span
            aria-hidden
            className="block font-serif text-[clamp(3.2rem,11vw,10rem)] leading-[0.98] tracking-[-0.025em] text-muted italic"
          >
            <Letters text="Machado" delay={0.35} />
            <span className="animate-pop inline-block text-orange" style={enter(0.8)}>
              .
            </span>
          </span>
        </motion.h1>

        <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p
              style={enter(0.55)}
              className="animate-rise max-w-xl text-lg leading-relaxed text-pretty text-muted md:text-xl"
            >
              <RichText text={dict.lead} />
            </p>

            <p style={enter(0.7)} className="animate-rise mt-6 flex items-center gap-2 font-mono text-sm text-muted">
              <span className="text-orange">→</span>
              {dict.buildPrefix}
              <RotatingWord words={dict.buildWords} />
            </p>

            <div style={enter(0.8)} className="animate-rise mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-orange-soft"
                >
                  {dict.ctaPrimary}
                  <ArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-950/60 px-6 py-3.5 text-sm transition-colors hover:border-fg"
                >
                  {dict.ctaSecondary}
                </a>
              </Magnetic>
              <span className="ml-1 flex items-center gap-1">
                <IconLink href={site.github} label="GitHub">
                  <GitHub width={18} height={18} />
                </IconLink>
                <IconLink href={site.linkedin} label="LinkedIn">
                  <LinkedIn width={18} height={18} />
                </IconLink>
              </span>
            </div>
          </div>

          <motion.div style={{ y: termY }} className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <div style={enter(0.45, "40px")} className="animate-rise">
              <Terminal dict={terminal} locale={locale} />
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}

/** Letters rise in one after another (CSS, so it starts before hydration); each one reacts on hover. */
function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="animate-rise inline-block" style={enter(delay + i * 0.035, "0.3em")}>
          {ch === " " ? (
            " "
          ) : (
            <span className="inline-block transition-[transform,color] duration-300 ease-out hover:-translate-y-[0.08em] hover:text-orange">
              {ch}
            </span>
          )}
        </span>
      ))}
    </>
  );
}

function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-flex h-[1.5em] items-center overflow-hidden text-orange-soft">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="inline-block whitespace-nowrap"
          aria-hidden
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-ink-800 hover:text-fg"
    >
      {children}
    </a>
  );
}
