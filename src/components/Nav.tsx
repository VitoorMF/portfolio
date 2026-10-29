"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/content";
import { htmlLang, localePath, sectionIds, type SectionId } from "@/content/site";
import { LiveClock } from "./ui/LiveClock";

const ease = [0.16, 1, 0.3, 1] as const;

export function Nav({ dict, locale }: { dict: Dictionary["nav"]; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const top = document.getElementById("top");
    const clearOnTop = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
      rootMargin: "-45% 0px -50% 0px",
    });
    if (top) clearOnTop.observe(top);
    return () => {
      observer.disconnect();
      clearOnTop.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = sectionIds.map((id, i) => ({ id, label: dict[id], index: `0${i + 1}` }));

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded bg-orange px-3 py-2 font-mono text-xs text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {dict.skip}
      </a>
      <ScrollProgress />
      <header
        style={{ animationDelay: "0.15s", "--rise": "-24px" } as React.CSSProperties}
        className={`animate-rise fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? "border-line bg-ink-950/70 backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <nav className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className="font-mono text-sm tracking-tight text-fg">
            vitor<span className="text-orange">.</span>mf
            <span className="animate-blink text-orange">_</span>
          </a>

          <ul className="hidden items-center md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative block px-3 py-2 font-mono text-[11.5px] tracking-[0.14em] uppercase transition-colors ${
                    active === l.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <span className="mr-1.5 text-dim">{l.index}</span>
                  {l.label}
                  {active === l.id ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-[1px] h-px bg-orange"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden items-center gap-2 font-mono text-[11px] tracking-wider text-muted lg:inline-flex">
              <span className="size-1.5 animate-pulse rounded-full bg-orange" />
              {dict.rio} <LiveClock className="text-fg" />
            </span>
            <LangSwitch locale={locale} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {dict.menu}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur-xl md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="wrap flex h-16 items-center justify-between">
              <span className="font-mono text-sm">
                vitor<span className="text-orange">.</span>mf
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase"
              >
                {dict.close}
              </button>
            </div>
            <ul className="wrap mt-10 flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-4 text-5xl font-semibold tracking-tight"
                  >
                    <span className="font-mono text-xs text-orange">{l.index}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="wrap mt-auto pb-8 font-mono text-xs text-muted">
              {dict.rio} <LiveClock className="text-fg" /> · UTC−3
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function LangSwitch({ locale }: { locale: Locale }) {
  const locales: Locale[] = ["en", "pt-br"];
  return (
    <div className="flex rounded-full border border-line-strong p-0.5 font-mono text-[11px] tracking-wider">
      {locales.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={localePath[l]}
            hrefLang={htmlLang[l]}
            lang={htmlLang[l]}
            aria-current={current ? "page" : undefined}
            onClick={(e) => {
              // Keep the reader on the same section when switching language.
              if (current || !window.location.hash) return;
              e.preventDefault();
              window.location.assign(localePath[l] + window.location.hash);
            }}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              current ? "bg-fg text-ink-950" : "text-muted hover:text-fg"
            }`}
          >
            {l === "en" ? "EN" : "PT"}
          </a>
        );
      })}
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-orange via-orange to-blue"
    />
  );
}
