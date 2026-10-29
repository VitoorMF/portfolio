import type { Locale } from "./types";

export const site = {
  name: "Vitor Freire Machado",
  fullName: "Vitor Magalhães Freire Machado",
  handle: "Vitor MF",
  /** Set NEXT_PUBLIC_SITE_URL at build time once the domain exists. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  github: "https://github.com/VitoorMF",
  linkedin: "https://www.linkedin.com/in/vitor-freire-140604246",
  /** Leave empty to hide the email row in Contact. */
  email: "vitorfreire419@gmail.com",
  /** Path under /public; the About section falls back to a placeholder when empty. */
  portrait: "/portrait.jpg",
  timeZone: "America/Sao_Paulo",
} as const;

export const repos = {
  startupCreation: "https://github.com/VitoorMF/sbg_stp_creation",
  mevis: "https://github.com/VitoorMF/mevis",
} as const;

export const external = {
  postou: "https://postou.app",
  mevisStatus: "https://d3atevbsy0cc9c.cloudfront.net",
  studio: "https://studioalcatraz.com",
} as const;

export const localePath: Record<Locale, string> = {
  en: "/",
  "pt-br": "/pt-br/",
};

export const htmlLang: Record<Locale, string> = {
  en: "en",
  "pt-br": "pt-BR",
};

/** Section ids shared by both locales (nav, terminal `cd`). */
export const sectionIds = ["about", "projects", "community", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
