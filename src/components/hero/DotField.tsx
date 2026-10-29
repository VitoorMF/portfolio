"use client";

import { useEffect, useRef } from "react";

const GAP = 26;
const CURSOR_RADIUS = 170;
const RIPPLE_SPEED = 260; // px per second
const RIPPLE_BAND = 46;
const RIPPLE_LIFE = 2.6; // seconds

type Ripple = { x: number; y: number; t: number; strength: number };

/**
 * A grid of "LEDs" behind the hero: dots light up orange around the cursor
 * and blue rings sweep across like requests hitting a fleet. Clicking
 * fires a ring from the cursor. Pauses off-screen and respects reduced motion.
 */
export function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dots: Float32Array = new Float32Array();
    // Per-dot vignette (0..1), baked in here instead of a CSS mask on a canvas that repaints every frame.
    let fade: Float32Array = new Float32Array();
    // The static grid is drawn once per resize and blitted each frame.
    const base = document.createElement("canvas");
    const baseCtx = base.getContext("2d")!;
    let ripples: Ripple[] = [];
    let raf = 0;
    let running = false;
    let lastSpawn = 0;
    const mouse = { x: -1e4, y: -1e4, inside: false };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      for (const [c, cx] of [[canvas!, ctx!], [base, baseCtx]] as const) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const cols = Math.ceil(width / GAP);
      const rows = Math.ceil(height / GAP);
      const offX = (width - (cols - 1) * GAP) / 2;
      const offY = (height - (rows - 1) * GAP) / 2;
      dots = new Float32Array(cols * rows * 2);
      fade = new Float32Array(cols * rows);
      baseCtx.fillStyle = "#fff";
      let k = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offX + c * GAP;
          const y = offY + r * GAP;
          // Ellipse centered at (50%, 40%), radii 85% x 75%: solid until 35%, gone at 100%.
          const e = Math.hypot((x - width * 0.5) / (width * 0.85), (y - height * 0.4) / (height * 0.75));
          const f = Math.max(0, Math.min(1, (1 - e) / 0.65));
          fade[k / 2] = f;
          dots[k++] = x;
          dots[k++] = y;
          if (f > 0) {
            baseCtx.globalAlpha = 0.075 * f;
            baseCtx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
      baseCtx.globalAlpha = 1;
      draw(performance.now());
    }

    function draw(now: number) {
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      ctx!.drawImage(base, 0, 0);
      const dpr = canvas!.width / (width || 1);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) return;
      const t = now / 1000;

      if (now - lastSpawn > 1700) {
        lastSpawn = now;
        ripples.push({ x: Math.random() * width, y: Math.random() * height * 0.8, t, strength: 0.7 });
      }
      ripples = ripples.filter((r) => t - r.t < RIPPLE_LIFE);

      let color = "";
      for (let i = 0, j = 0; i < dots.length; i += 2, j++) {
        const f = fade[j];
        if (f === 0) continue;
        let x = dots[i];
        let y = dots[i + 1];

        let heat = 0;
        if (mouse.inside) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < CURSOR_RADIUS) {
            heat = (1 - d / CURSOR_RADIUS) ** 2;
            const push = heat * 10;
            x += (dx / (d || 1)) * push;
            y += (dy / (d || 1)) * push;
          }
        }

        let wave = 0;
        if (heat <= 0.02) {
          for (const r of ripples) {
            const age = t - r.t;
            const d = Math.hypot(x - r.x, y - r.y);
            const band = 1 - Math.abs(d - age * RIPPLE_SPEED) / RIPPLE_BAND;
            if (band > 0) wave = Math.max(wave, band * (1 - age / RIPPLE_LIFE) * r.strength);
          }
        }

        if (heat > 0.02) {
          if (color !== "o") ctx!.fillStyle = "#ff7a1a";
          color = "o";
          ctx!.globalAlpha = Math.min(1, heat * 1.1) * Math.max(f, 0.4);
          const s = 1.5 + heat * 2.2;
          ctx!.fillRect(x - s / 2, y - s / 2, s, s);
        } else if (wave > 0.03) {
          if (color !== "b") ctx!.fillStyle = "#4f7dff";
          color = "b";
          ctx!.globalAlpha = wave * 0.85 * f;
          const s = 1.5 + wave * 1.2;
          ctx!.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      ctx!.globalAlpha = 1;
    }

    function loop(now: number) {
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onPointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.inside = mouse.y >= 0 && mouse.y <= rect.height && e.pointerType === "mouse";
    }

    function onPointerDown(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 0 || y > rect.height) return;
      ripples.push({ x, y, t: performance.now() / 1000, strength: 1 });
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    const onLeave = () => (mouse.inside = false);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
