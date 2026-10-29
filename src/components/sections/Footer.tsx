import type { Dictionary, Locale } from "@/content";
import { ArrowUp } from "../ui/Icons";
import { LangSwitch } from "../Nav";

// Evaluated once, at `next build`.
const builtAt = new Date().toISOString().slice(0, 10);

export function Footer({ dict, locale }: { dict: Dictionary["footer"]; locale: Locale }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm text-muted">{dict.built}</p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
            © {builtAt.slice(0, 4)} · {dict.lastBuild} {builtAt}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <LangSwitch locale={locale} />
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-orange hover:text-orange"
          >
            {dict.top}
            <ArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
