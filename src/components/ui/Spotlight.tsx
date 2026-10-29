"use client";

import { useRef } from "react";

/** Container whose border and background glow follow the cursor (see `spotlight` in globals.css). */
export function Spotlight({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.style.setProperty("--spot", "1");
  }

  return (
    <div
      ref={ref}
      id={id}
      className={`spotlight ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current?.style.setProperty("--spot", "0")}
    >
      {children}
    </div>
  );
}
