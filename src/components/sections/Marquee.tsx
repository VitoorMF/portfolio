export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          <span className="text-[clamp(1.4rem,3vw,2.4rem)] font-medium tracking-tight text-fg/80 transition-colors hover:text-orange">
            {item}
          </span>
          <span className="font-mono text-sm text-orange">/</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group relative overflow-hidden border-y border-line bg-ink-900/60 py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
