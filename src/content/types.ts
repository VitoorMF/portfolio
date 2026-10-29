export type Locale = "en" | "pt-br";

export type StatusTone = "live" | "running" | "archived" | "neutral";

/** Which visual sits next to a project card's text. */
export type ProjectVisual = "screenshot" | "rounds" | "kots";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  /** Shown in the card's title bar, e.g. "postou.app". */
  domain: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  status: { label: string; tone: StatusTone };
  links: ProjectLink[];
  /** Optional callout box under the description. */
  note?: { title: string; body: string };
  visual: ProjectVisual;
  /** Path under /public. Leave empty to render a placeholder. */
  image?: string;
  imageLabel: string;
  /** Rotated stamp drawn over the screenshot placeholder. */
  stamp?: string;
}

export interface Heading {
  index: string;
  label: string;
  /** First half, set in the sans face. */
  a: string;
  /** Second half, set in the serif italic. */
  b: string;
}

export interface Dictionary {
  meta: { title: string; description: string; ogLocale: string };
  nav: {
    about: string;
    projects: string;
    community: string;
    contact: string;
    menu: string;
    close: string;
    skip: string;
    rio: string;
  };
  hero: {
    status: string;
    eyebrow: string;
    lead: string;
    buildPrefix: string;
    buildWords: string[];
    ctaPrimary: string;
    ctaSecondary: string;
  };
  terminal: {
    title: string;
    bootCommand: string;
    bootOutput: string[];
    hint: string;
    placeholder: string;
    inputLabel: string;
    notFound: string;
    cdOk: string;
    cdFail: string;
    openOk: string;
    openFail: string;
    langSwitch: string;
    sudo: string;
    exit: string;
    help: string[];
    outputs: Record<"whoami" | "about" | "stack" | "projects" | "contact" | "ls", string[]>;
  };
  marquee: string[];
  about: {
    heading: Heading;
    paragraphs: string[];
    photoLabel: string;
    photoAlt: string;
    photoCaption: string;
    facts: { value: string; numeric?: number; decimals?: number; suffix?: string; label: string }[];
    stackTitle: string;
    stackKicker: string;
    languages: { name: string; items: string[] };
    layers: { name: string; items: string[] }[];
  };
  projects: {
    heading: Heading;
    intro: string;
    labels: {
      highlights: string;
      stack: string;
    };
    items: Project[];
  };
  kots: {
    title: string;
    orange: string;
    blue: string;
    pick: string;
    clickFor: string;
    you: string;
    bot: string;
    seconds: string;
    wins: string;
    tie: string;
    again: string;
    note: string;
  };
  rounds: { label: string; note: string };
  community: {
    heading: Heading;
    org: string;
    role: string;
    term: string;
    body: string;
    pillars: { title: string; body: string }[];
    hub: { center: string; nodes: [string, string, string, string] };
    builtFor: string;
    builtForItems: { id: string; name: string; body: string }[];
  };
  contact: {
    heading: Heading;
    body: string;
    status: string;
    location: string;
    copy: string;
    copied: string;
  };
  footer: {
    built: string;
    lastBuild: string;
    top: string;
  };
  notFound: { title: string; body: string; home: string };
}
