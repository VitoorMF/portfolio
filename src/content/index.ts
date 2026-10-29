import { en } from "./en";
import { ptBR } from "./pt-br";
import type { Dictionary, Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, "pt-br": ptBR };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale } from "./types";
