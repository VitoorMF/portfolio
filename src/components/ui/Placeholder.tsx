import Image from "next/image";
import { ImageIcon } from "./Icons";

/**
 * Screenshot slot. With `src` it renders the image; without it, a labeled
 * placeholder so the layout is final before the real prints exist.
 */
export function Placeholder({
  label,
  src,
  alt = "",
  className = "aspect-[16/10]",
  stamp,
  children,
}: {
  label: string;
  src?: string;
  alt?: string;
  className?: string;
  stamp?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-line bg-ink-850 ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out-expo hover:scale-[1.03]"
        />
      ) : (
        <>
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
          <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-orange/[0.07] to-transparent" />
          {(["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "left-3 bottom-3 border-l border-b", "right-3 bottom-3 border-r border-b"] as const).map(
            (pos) => (
              <span key={pos} className={`absolute size-3 border-orange/60 ${pos}`} />
            ),
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-dim">
            <ImageIcon width={22} height={22} />
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase">{label}</span>
          </div>
          {stamp ? (
            <span className="absolute top-6 right-5 rotate-[8deg] rounded border-2 border-orange/70 px-3 py-1 font-mono text-xs font-semibold tracking-[0.25em] text-orange/80 uppercase">
              {stamp}
            </span>
          ) : null}
        </>
      )}
      {children}
    </div>
  );
}
