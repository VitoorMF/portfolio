"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content";
import { external, localePath, repos, site, type SectionId } from "@/content/site";

type Kind = "cmd" | "out" | "err" | "hint";
type Line = { id: number; kind: Kind; text: string };

const COMMANDS = ["help", "whoami", "about", "stack", "projects", "contact", "ls", "cd", "open", "lang", "date", "clear", "echo", "sudo", "exit"];

const SECTIONS: Record<string, SectionId> = {
  about: "about",
  sobre: "about",
  projects: "projects",
  projetos: "projects",
  community: "community",
  comunidade: "community",
  contact: "contact",
  contato: "contact",
};

const OPEN_TARGETS: Record<string, string> = {
  github: site.github,
  linkedin: site.linkedin,
  postou: external.postou,
  studio: external.studio,
  repo: repos.startupCreation,
  mevis: repos.mevis,
};

const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export function Terminal({ dict, locale }: { dict: Dictionary["terminal"]; locale: Locale }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState("");
  const nextId = useRef(0);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const fastForward = useRef(false);
  const wantsFocus = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const push = useCallback((kind: Kind, text: string | string[]) => {
    const list = Array.isArray(text) ? text : [text];
    setLines((prev) => [...prev, ...list.map((t) => ({ id: nextId.current++, kind, text: t }))]);
  }, []);

  // Boot sequence: type the first command, then print its output line by line.
  useEffect(() => {
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sleep = (ms: number) =>
      new Promise((r) => setTimeout(r, fastForward.current || reduce ? 0 : ms));

    (async () => {
      await sleep(1200);
      if (cancelled) return;
      // Start clean: effects re-run under Strict Mode and Fast Refresh.
      setLines([]);
      setReady(false);
      const cmd = dict.bootCommand;
      for (let i = 1; i <= cmd.length && !reduce; i++) {
        if (cancelled) return;
        setTyping(cmd.slice(0, i));
        await sleep(26 + Math.random() * 46);
      }
      await sleep(280);
      if (cancelled) return;
      setTyping("");
      push("cmd", cmd);
      for (const line of dict.bootOutput) {
        await sleep(55);
        if (cancelled) return;
        push("out", line);
      }
      await sleep(240);
      if (cancelled) return;
      push("hint", dict.hint);
      setReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [dict, push]);

  useEffect(() => {
    if (ready && wantsFocus.current) input.current?.focus({ preventScroll: true });
  }, [ready]);

  // Keep the newest line visible without scrolling the page.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  function run(raw: string) {
    const line = raw.trim();
    push("cmd", line);
    if (!line) return;
    history.current.push(line);
    historyIndex.current = history.current.length;

    const [name, ...args] = line.split(/\s+/);
    const cmd = name.toLowerCase();
    const arg = args.join(" ").toLowerCase().replace(/^\.?\/|\/$/g, "");

    switch (cmd) {
      case "help":
        push("out", dict.help);
        break;
      case "whoami":
      case "about":
      case "stack":
      case "projects":
      case "contact":
      case "ls":
        push("out", dict.outputs[cmd]);
        break;
      case "clear":
        setLines([]);
        break;
      case "cd": {
        if (!arg || arg === "~" || arg === "..") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          push("out", dict.cdOk.replace("{s}", ""));
          break;
        }
        const target = SECTIONS[arg];
        if (target) {
          document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
          push("out", dict.cdOk.replace("{s}", arg));
        } else {
          push("err", dict.cdFail.replace("{s}", arg));
        }
        break;
      }
      case "open": {
        const url = OPEN_TARGETS[arg];
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
          push("out", dict.openOk.replace("{url}", prettyUrl(url)));
        } else {
          push("err", dict.openFail);
        }
        break;
      }
      case "lang":
        push("out", dict.langSwitch);
        setTimeout(() => window.location.assign(localePath[locale === "en" ? "pt-br" : "en"]), 450);
        break;
      case "date":
        push(
          "out",
          `${new Intl.DateTimeFormat(locale === "en" ? "en-US" : "pt-BR", {
            dateStyle: "full",
            timeStyle: "medium",
            timeZone: site.timeZone,
          }).format(new Date())} · Rio`,
        );
        break;
      case "echo":
        push("out", args.join(" "));
        break;
      case "sudo":
        push("err", dict.sudo);
        break;
      case "exit":
        push("out", dict.exit);
        break;
      default:
        push("err", dict.notFound.replace("{cmd}", name));
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const h = history.current;
      if (!h.length) return;
      historyIndex.current = Math.max(0, Math.min(h.length, historyIndex.current + (e.key === "ArrowUp" ? -1 : 1)));
      setValue(h[historyIndex.current] ?? "");
    } else if (e.key === "Tab" && value.trim()) {
      const [head, ...rest] = value.split(" ");
      const pool = rest.length ? (head === "open" ? Object.keys(OPEN_TARGETS) : head === "cd" ? Object.keys(SECTIONS) : []) : COMMANDS;
      const prefix = rest.length ? rest.join(" ") : head;
      const match = pool.filter((c) => c.startsWith(prefix.toLowerCase()));
      if (match.length === 1) {
        e.preventDefault();
        setValue(rest.length ? `${head} ${match[0]}` : `${match[0]} `);
      }
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  function focusTerminal() {
    fastForward.current = true;
    wantsFocus.current = true;
    input.current?.focus({ preventScroll: true });
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line-strong bg-ink-900/95 shadow-[0_40px_120px_-40px_rgba(255,122,26,0.35)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-dim">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-ink-700" />
            <span className="size-2.5 rounded-full bg-ink-700" />
            <span className="size-2.5 rounded-full bg-ink-700" />
          </span>
          <span>{dict.title}</span>
        </div>
        <span className="flex items-center gap-1.5 text-orange-soft">
          <span className="size-1.5 animate-pulse rounded-full bg-orange" />
          ssh
        </span>
      </div>

      <div
        ref={scroller}
        onClick={focusTerminal}
        className="h-[300px] cursor-text overflow-y-auto px-4 py-3 font-mono text-[12px] leading-[1.7] [scrollbar-color:var(--color-ink-700)_transparent] [scrollbar-width:thin] sm:text-[12.5px]"
        aria-live="polite"
      >
        {lines.map((l) => (
          <TerminalLine key={l.id} line={l} />
        ))}

        {!ready ? (
          <div className="whitespace-pre-wrap">
            <Prompt />
            {typing}
            <Caret />
          </div>
        ) : (
          <form
            className="flex items-center"
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
              setValue("");
            }}
          >
            <Prompt />
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label={dict.inputLabel}
              placeholder={dict.placeholder}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="min-w-0 flex-1 bg-transparent text-fg caret-orange outline-none placeholder:text-dim"
            />
          </form>
        )}
      </div>
    </div>
  );
}

function Prompt() {
  return (
    <span className="mr-2 select-none">
      <span className="text-blue-soft">~</span> <span className="text-orange">$</span>
    </span>
  );
}

function Caret() {
  return <span className="ml-px inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-blink bg-orange" />;
}

const JSON_LINE = /^(\s*)"([^"]+)":\s(.*)$/;

function TerminalLine({ line }: { line: Line }) {
  if (line.kind === "cmd") {
    return (
      <div className="whitespace-pre-wrap text-fg">
        <Prompt />
        {line.text}
      </div>
    );
  }
  if (line.kind === "err") return <div className="whitespace-pre-wrap text-orange">{line.text}</div>;
  if (line.kind === "hint") {
    return (
      <div className="mt-1 whitespace-pre-wrap text-dim">
        {line.text.split("`").map((part, i) =>
          i % 2 ? (
            <span key={i} className="rounded bg-ink-700 px-1 text-fg">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </div>
    );
  }
  const json = JSON_LINE.exec(line.text);
  if (json) {
    return (
      <div className="whitespace-pre-wrap">
        {json[1]}
        <span className="text-blue-soft">&quot;{json[2]}&quot;</span>
        <span className="text-dim">: </span>
        <span className="text-orange-soft">{json[3]}</span>
      </div>
    );
  }
  return <div className="whitespace-pre-wrap text-fg/75">{line.text}</div>;
}
