"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";

type Team = "orange" | "blue";
type Phase = "idle" | "playing" | "done";

const ROUND_SECONDS = 10;
const TEAMS: Team[] = ["orange", "blue"];

const teamStyle: Record<Team, { text: string; button: string; pop: string }> = {
  orange: {
    text: "text-orange",
    button: "border-orange/50 text-orange-soft group-enabled:group-hover:bg-orange group-enabled:group-hover:text-black",
    pop: "text-orange",
  },
  blue: {
    text: "text-blue",
    button: "border-blue/50 text-blue-soft group-enabled:group-hover:bg-blue group-enabled:group-hover:text-black",
    pop: "text-blue",
  },
};

/**
 * A local, single-player take on King of the Server: you click for one team,
 * a bot clicks for the other, and the bar shows who holds the server.
 */
export function KotsDemo({ dict }: { dict: Dictionary["kots"] }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [you, setYou] = useState<Team | null>(null);
  const [score, setScore] = useState<Record<Team, number>>({ orange: 0, blue: 0 });
  const [left, setLeft] = useState(ROUND_SECONDS);
  const [pops, setPops] = useState<{ id: number; team: Team; x: number; y: number }[]>([]);
  const nextPop = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "playing" || !you) return;
    const bot: Team = you === "orange" ? "blue" : "orange";
    const startedAt = performance.now();
    let botTimer: ReturnType<typeof setTimeout>;
    const botClick = () => {
      setScore((s) => ({ ...s, [bot]: s[bot] + 1 }));
      botTimer = setTimeout(botClick, 115 + Math.random() * 125);
    };
    botTimer = setTimeout(botClick, 450);
    const clock = setInterval(() => {
      const remaining = Math.max(0, ROUND_SECONDS - (performance.now() - startedAt) / 1000);
      setLeft(remaining);
      if (remaining === 0) setPhase("done");
    }, 50);
    return () => {
      clearTimeout(botTimer);
      clearInterval(clock);
    };
  }, [phase, you]);

  function hit(team: Team, e: React.MouseEvent<HTMLButtonElement>) {
    if (phase === "done") return;
    if (phase === "idle") {
      setYou(team);
      setScore({ orange: 0, blue: 0 });
      setLeft(ROUND_SECONDS);
      setPhase("playing");
    }
    setScore((s) => ({ ...s, [team]: s[team] + 1 }));

    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    // Keyboard "clicks" have no pointer position: pop from the button's center.
    const btn = e.currentTarget.getBoundingClientRect();
    const x = (e.detail === 0 ? btn.left + btn.width / 2 : e.clientX) - rect.left;
    const y = (e.detail === 0 ? btn.top + btn.height / 2 : e.clientY) - rect.top;
    const id = nextPop.current++;
    setPops((p) => [...p.slice(-16), { id, team, x, y }]);
  }

  function reset() {
    setPhase("idle");
    setYou(null);
    setScore({ orange: 0, blue: 0 });
    setLeft(ROUND_SECONDS);
    setPops([]);
  }

  const total = score.orange + score.blue;
  const share = total ? score.orange / total : 0.5;
  const winner: Team | null = score.orange === score.blue ? null : score.orange > score.blue ? "orange" : "blue";

  return (
    <div>
      <div
        ref={box}
        className="relative flex h-[380px] w-full flex-col overflow-hidden rounded-xl border border-line bg-ink-850 select-none lg:aspect-[16/10] lg:h-auto"
      >
        <motion.div
          aria-hidden
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange/25 to-orange/5"
          animate={{ width: `${share * 100}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
        />
        <motion.div
          aria-hidden
          className="absolute inset-y-0 right-0 bg-gradient-to-l from-blue/25 to-blue/5"
          animate={{ width: `${(1 - share) * 100}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
        />
        <motion.div
          aria-hidden
          className="absolute inset-y-0 w-px bg-fg/40"
          animate={{ left: `${share * 100}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 26 }}
        />

        <div className="relative flex items-center justify-between border-b border-line bg-ink-950/40 px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] text-dim uppercase backdrop-blur">
          <span>{dict.title}</span>
          <span className={`tabular-nums ${phase === "playing" ? "text-fg" : ""}`} aria-live="off">
            {left.toFixed(1)}
            {dict.seconds}
          </span>
        </div>

        <div className="relative grid flex-1 grid-cols-2">
          {TEAMS.map((team) => {
            const s = teamStyle[team];
            const role = you ? (you === team ? dict.you : dict.bot) : null;
            return (
              <button
                key={team}
                type="button"
                onClick={(e) => hit(team, e)}
                disabled={phase === "done" || (phase === "playing" && you !== team)}
                className="group flex cursor-pointer flex-col items-center justify-center gap-3 px-2 transition-opacity outline-none focus-visible:bg-fg/5 disabled:cursor-default"
              >
                <span className={`font-mono text-[11px] tracking-[0.2em] uppercase ${s.text}`}>
                  {dict[team]}
                  {role ? <span className="text-dim"> · {role}</span> : null}
                </span>
                <motion.span
                  key={score[team]}
                  initial={{ scale: score[team] ? 1.18 : 1 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="text-6xl font-semibold tracking-[-0.04em] tabular-nums md:text-7xl"
                >
                  {score[team]}
                </motion.span>
                <span
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-150 group-active:scale-95 group-disabled:opacity-30 ${s.button}`}
                >
                  {dict.clickFor} {dict[team]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative border-t border-line bg-ink-950/40 px-4 py-3 font-mono text-[11px] text-muted backdrop-blur">
          {phase === "idle" ? dict.pick : phase === "playing" ? `${score.orange} · ${score.blue}` : null}
          {phase === "done" ? (winner ? dict.wins.replace("{team}", dict[winner]) : dict.tie) : null}
        </div>

        {pops.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden
            className={`pointer-events-none absolute font-mono text-sm font-semibold ${teamStyle[p.team].pop}`}
            style={{ left: p.x, top: p.y }}
            initial={{ opacity: 1, y: -8, x: "-50%" }}
            animate={{ opacity: 0, y: -64 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            +1
          </motion.span>
        ))}

        <AnimatePresence>
          {phase === "done" ? (
            <motion.div
              className="absolute inset-0 grid place-items-center bg-ink-950/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ y: 20, scale: 0.96 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="text-center"
              >
                <p className={`text-3xl font-semibold tracking-tight md:text-4xl ${winner ? teamStyle[winner].text : "text-fg"}`}>
                  {winner ? dict.wins.replace("{team}", dict[winner]) : dict.tie}
                </p>
                <p className="mt-2 font-mono text-sm text-muted tabular-nums">
                  {score.orange} — {score.blue}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 rounded-full bg-fg px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-950 uppercase transition hover:bg-orange"
                >
                  {dict.again}
                </button>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-dim">{dict.note}</p>
    </div>
  );
}
