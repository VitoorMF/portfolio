"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

const EASE = [0.65, 0, 0.35, 1] as const;

// Traced from the handwritten "MF": one continuous stroke for the M and the F stem, then the two crossbars.
// `draw` is the timing when writing, `erase` the timing when un-writing (reverse order: last stroke goes first).
const STROKES = [
  {
    d: "M72 242 C120 180 170 110 198 100 C215 95 218 120 214 145 C195 260 160 380 142 452 C138 470 150 468 158 452 C200 360 260 230 296 172 C305 158 312 165 310 180 C295 300 275 420 266 478 C263 495 275 495 284 482 C340 400 410 280 448 222 C458 208 462 222 460 235 C440 400 400 560 390 690 C386 730 410 745 437 732",
    draw: { delay: 0, duration: 1.5 },
    erase: { delay: 0.4, duration: 0.8 },
  },
  {
    d: "M360 468 C420 455 500 435 565 418",
    draw: { delay: 1.55, duration: 0.35 },
    erase: { delay: 0.2, duration: 0.2 },
  },
  {
    d: "M330 550 C390 535 450 520 510 495",
    draw: { delay: 1.9, duration: 0.35 },
    erase: { delay: 0, duration: 0.2 },
  },
];

/**
 * "Vitor MF" signature. It writes itself the first time it scrolls into view;
 * hovering un-writes it in reverse, and leaving writes it again.
 */
export function Signature({ className, label }: { className?: string; label: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const state = reduce || (inView && !hovered) ? "drawn" : "hidden";

  return (
    <motion.svg
      ref={ref}
      viewBox="50 80 540 680"
      className={className}
      role="img"
      aria-label={label}
      initial={reduce ? "drawn" : "hidden"}
      animate={state}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {STROKES.map((s) => (
        <motion.path
          key={s.d}
          d={s.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            drawn: {
              pathLength: 1,
              opacity: 1,
              transition: {
                pathLength: { ...s.draw, ease: EASE },
                opacity: { delay: s.draw.delay, duration: 0.01 },
              },
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
              transition: {
                pathLength: { ...s.erase, ease: EASE },
                // Hide the round cap left behind at length 0.
                opacity: { delay: s.erase.delay + s.erase.duration, duration: 0.01 },
              },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}
