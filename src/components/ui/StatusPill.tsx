import type { StatusTone } from "@/content/types";

const tones: Record<StatusTone, { dot: string; text: string; ring: string; pulse: boolean }> = {
  live: { dot: "bg-orange", text: "text-orange-soft", ring: "border-orange/30", pulse: true },
  running: { dot: "bg-blue", text: "text-blue-soft", ring: "border-blue/30", pulse: true },
  archived: { dot: "bg-dim", text: "text-muted", ring: "border-line-strong", pulse: false },
  neutral: { dot: "bg-fg", text: "text-fg", ring: "border-line-strong", pulse: false },
};

export function StatusPill({ label, tone }: { label: string; tone: StatusTone }) {
  const t = tones[tone];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border ${t.ring} px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase ${t.text}`}
    >
      <span className="relative flex size-1.5">
        {t.pulse ? <span className={`animate-ping-slow absolute inset-0 rounded-full ${t.dot}`} /> : null}
        <span className={`relative size-1.5 rounded-full ${t.dot}`} />
      </span>
      {label}
    </span>
  );
}
