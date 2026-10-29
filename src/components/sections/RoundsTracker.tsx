"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";

const ROUNDS = 9;

/** Glass strip over the Startup Creation screenshot that cycles through the game's 9 rounds. */
export function RoundsTracker({ dict }: { dict: Dictionary["rounds"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [round, setRound] = useState(4);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setRound((r) => (r % ROUNDS) + 1), 1100);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div
      ref={ref}
      className="absolute inset-x-3 bottom-3 rounded-lg border border-line-strong bg-ink-950/80 p-3 backdrop-blur-md md:inset-x-4 md:bottom-4 md:p-4"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase">
        <span className="text-fg">
          {dict.label} <span className="text-orange tabular-nums">{String(round).padStart(2, "0")}</span>
          <span className="text-dim"> / {String(ROUNDS).padStart(2, "0")}</span>
        </span>
        <span className="hidden text-dim sm:inline">{dict.note}</span>
      </div>
      <div className="mt-3 grid grid-cols-9 gap-1.5" aria-hidden>
        {Array.from({ length: ROUNDS }, (_, i) => {
          const n = i + 1;
          const state = n < round ? "bg-orange/70" : n === round ? "bg-orange-soft animate-pulse" : "bg-ink-700";
          return <span key={n} className={`h-1.5 rounded-full transition-colors duration-500 ${state}`} />;
        })}
      </div>
    </div>
  );
}
