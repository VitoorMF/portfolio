import type { Dictionary } from "@/content";
import { ArrowUpRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { RichText } from "../ui/RichText";
import { SectionHeading } from "../ui/SectionHeading";
import { Spotlight } from "../ui/Spotlight";
import { StatusPill } from "../ui/StatusPill";

export function Community({ dict }: { dict: Dictionary["community"] }) {
  return (
    <section id="community" className="wrap py-28 md:py-40">
      <SectionHeading heading={dict.heading} />

      <div className="mt-16 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Spotlight className="h-full rounded-[1.25rem] border border-line bg-ink-900 p-6 md:p-9">
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill label={dict.role} tone="live" />
              <span className="font-mono text-[11px] tracking-[0.16em] text-dim uppercase">{dict.term}</span>
            </div>
            <h3 className="mt-7 text-3xl font-semibold tracking-[-0.035em] text-balance md:text-[2.6rem] md:leading-[1.05]">
              {dict.org}
            </h3>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
              <RichText text={dict.body} />
            </p>
            <ul className="mt-9 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {dict.pillars.map((pillar, i) => (
                <li key={pillar.title} className="group bg-ink-900 p-5 transition-colors duration-300 hover:bg-ink-850">
                  <span className="font-mono text-[11px] text-orange">0{i + 1}</span>
                  <p className="mt-3 font-medium tracking-tight transition-colors group-hover:text-orange-soft">{pillar.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{pillar.body}</p>
                </li>
              ))}
            </ul>
          </Spotlight>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="rounded-[1.25rem] border border-line bg-ink-900 p-3 md:p-4">
              <HubDiagram hub={dict.hub} />
            </div>
          </Reveal>
          <Reveal delay={0.2} className="flex-1">
            <div className="flex h-full flex-col gap-4 rounded-[1.25rem] border border-line bg-ink-900 p-5 md:p-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-dim uppercase">{dict.builtFor}</p>
              <div className="flex flex-1 flex-col justify-center gap-3">
                {dict.builtForItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#project-${item.id}`}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-line px-5 py-4 transition-colors duration-300 hover:border-orange/60 hover:bg-ink-850"
                  >
                    <span>
                      <span className="block font-medium tracking-tight">{item.name}</span>
                      <span className="text-sm text-muted">{item.body}</span>
                    </span>
                    <ArrowUpRight className="shrink-0 -rotate-45 text-dim transition duration-300 group-hover:-translate-y-0.5 group-hover:text-orange" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const CENTER = { x: 210, y: 150 };
const NODES = [
  { x: 74, y: 56 },
  { x: 346, y: 56 },
  { x: 74, y: 244 },
  { x: 346, y: 244 },
];

/** The group as a hub: packets flow between the community and what it runs. */
function HubDiagram({ hub }: { hub: Dictionary["community"]["hub"] }) {
  const paths = NODES.map((n) => `M${CENTER.x} ${CENTER.y} Q ${(CENTER.x + n.x) / 2} ${n.y} ${n.x} ${n.y}`);
  return (
    <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label={`${hub.center}: ${hub.nodes.join(", ")}`}>
      <defs>
        <pattern id="hub-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.04)" />
        </pattern>
      </defs>
      <rect width="420" height="300" rx="12" fill="url(#hub-grid)" />

      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 5" />
          <circle r="2.6" fill={i === 3 ? "#ff7a1a" : "#9db5ff"} className="motion-reduce:hidden">
            <animateMotion
              dur={`${2.4 + i * 0.35}s`}
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
              path={d}
              keyPoints={i % 2 ? "1;0" : "0;1"}
              keyTimes="0;1"
              calcMode="linear"
            />
          </circle>
        </g>
      ))}

      <circle cx={CENTER.x} cy={CENTER.y} r="36" fill="none" stroke="#ff7a1a" strokeOpacity="0.35" className="motion-reduce:hidden">
        <animate attributeName="r" values="36;54" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.35;0" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <circle cx={CENTER.x} cy={CENTER.y} r="36" fill="#0f1215" stroke="#ff7a1a" strokeWidth="1.2" />
      <text
        x={CENTER.x}
        y={CENTER.y + 4}
        textAnchor="middle"
        className="fill-fg font-mono text-[10.5px] tracking-wider uppercase"
      >
        {hub.center}
      </text>

      {NODES.map((n, i) => (
        <g key={i}>
          <rect
            x={n.x - 52}
            y={n.y - 15}
            width="104"
            height="30"
            rx="15"
            fill="#0b0d10"
            stroke={i === 3 ? "#ff7a1a" : "rgba(255,255,255,0.18)"}
            strokeOpacity={i === 3 ? 0.7 : 1}
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            className={`font-mono text-[10.5px] tracking-wider uppercase ${i === 3 ? "fill-orange-soft" : "fill-muted"}`}
          >
            {hub.nodes[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
