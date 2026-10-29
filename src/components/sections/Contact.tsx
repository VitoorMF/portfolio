"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import { ArrowUpRight, GitHub, LinkedIn, Mail } from "../ui/Icons";
import { LiveClock } from "../ui/LiveClock";
import { Reveal } from "../ui/Reveal";
import { RichText } from "../ui/RichText";
import { ScrambleText } from "../ui/ScrambleText";
import { Signature } from "../ui/Signature";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  const headline = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // The headline's gradient is centered on the cursor.
  function onMove(e: React.PointerEvent) {
    const el = headline.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--hy", `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  const rows = [
    { label: "LinkedIn", value: "in/vitor-freire-140604246", href: site.linkedin, icon: <LinkedIn width={18} height={18} /> },
    { label: "GitHub", value: "VitoorMF", href: site.github, icon: <GitHub width={18} height={18} /> },
    ...(site.email
      ? [{ label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <Mail width={18} height={18} /> }]
      : []),
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line pt-28 pb-20 md:pt-40 md:pb-28" onPointerMove={onMove}>
      <div aria-hidden className="pointer-events-none absolute -bottom-72 left-1/2 -z-10 h-[640px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,122,26,0.12),transparent)]" />

      <div className="wrap">
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-orange uppercase">
          <span className="inline-block size-1.5 bg-orange" />
          <ScrambleText text={`${dict.heading.index} / ${dict.heading.label}`} />
        </p>

        {/* No per-word transforms in here: they would break background-clip: text. */}
        <Reveal y={40}>
          <div
            ref={headline}
            className="mt-8 bg-[radial-gradient(circle_at_var(--hx,30%)_var(--hy,50%),var(--color-orange)_0%,var(--color-blue)_22%,var(--color-fg)_48%)] bg-clip-text pb-[0.08em] text-transparent"
          >
            <h2 className="text-[clamp(3rem,10.5vw,10rem)] leading-[0.92] font-semibold tracking-[-0.055em] text-balance">
              {dict.heading.a}
              <br />
              <span className="pr-[0.06em] font-serif font-normal tracking-[-0.025em] italic">{dict.heading.b}</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xl leading-relaxed text-pretty text-muted">
              <RichText text={dict.body} />
            </p>
            <div className="mt-8 flex flex-col gap-2 font-mono text-[11px] tracking-[0.16em] text-dim uppercase">
              <span className="inline-flex items-center gap-2 text-orange-soft">
                <span className="relative flex size-1.5">
                  <span className="animate-ping-slow absolute inset-0 rounded-full bg-orange" />
                  <span className="relative size-1.5 rounded-full bg-orange" />
                </span>
                {dict.status}
              </span>
              <span>{dict.location}</span>
              <span>
                RIO <LiveClock className="text-muted" />
              </span>
            </div>
          </Reveal>

          <ul className="border-t border-line lg:col-span-7 lg:row-span-2">
            {rows.map((row, i) => (
              <Reveal as="li" key={row.label} delay={i * 0.08} className="border-b border-line">
                <div className="group relative flex items-center">
                  <a
                    href={row.href}
                    target={row.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="relative flex flex-1 items-center gap-5 overflow-hidden py-6 pr-2 md:py-7"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-orange/15 to-transparent transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                    />
                    <span className="relative grid size-11 place-items-center rounded-full border border-line-strong text-muted transition-colors duration-300 group-hover:border-orange group-hover:text-orange">
                      {row.icon}
                    </span>
                    <span className="relative flex flex-1 flex-col gap-0.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="text-2xl font-semibold tracking-tight md:text-3xl">{row.label}</span>
                      <span className="truncate font-mono text-xs text-muted md:text-sm">{row.value}</span>
                    </span>
                    <ArrowUpRight
                      width={22}
                      height={22}
                      className="relative mr-2 text-dim transition duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-orange"
                    />
                  </a>
                  {row.href.startsWith("mailto:") ? (
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard.writeText(site.email);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1600);
                      }}
                      className="ml-2 rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted uppercase transition hover:border-fg hover:text-fg"
                    >
                      {copied ? dict.copied : dict.copy}
                    </button>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ul>

          {/* Last in the DOM so it closes the page on mobile; on desktop it fills the space under the intro. */}
          <div className="flex items-end gap-5 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
            <Signature label={site.handle} className="h-40 w-auto text-orange md:h-48" />
            <span className="pb-3 font-mono text-[11px] tracking-[0.2em] text-dim uppercase">— {site.handle}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
