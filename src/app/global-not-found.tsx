import "./globals.css";
import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import { en } from "@/content/en";
import { ptBR } from "@/content/pt-br";
import { localePath } from "@/content/site";

export const metadata: Metadata = {
  title: "404 — Vitor Freire Machado",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="wrap flex min-h-svh flex-col justify-center py-24">
          <p className="font-mono text-xs tracking-widest text-orange uppercase">GET /??? → 404</p>
          <h1 className="mt-6 text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-semibold tracking-[-0.04em]">
            {en.notFound.title.split(" — ")[0]}
            <span className="block font-serif font-normal italic text-muted">
              {en.notFound.title.split(" — ")[1]}.
            </span>
          </h1>
          <p className="mt-8 max-w-md text-muted">{en.notFound.body}</p>
          <p className="mt-1 max-w-md text-dim">{ptBR.notFound.body}</p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
            <a
              href={localePath.en}
              className="rounded-full bg-orange px-5 py-2.5 text-black transition hover:bg-orange-soft"
            >
              ← {en.notFound.home}
            </a>
            <a
              href={localePath["pt-br"]}
              className="rounded-full border border-line-strong px-5 py-2.5 transition hover:border-fg"
            >
              ← {ptBR.notFound.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
