import type { Metadata, Viewport } from "next";
import { getDictionary, type Locale } from "@/content";
import { localePath, site } from "@/content/site";

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name }],
    alternates: {
      canonical: localePath[locale],
      languages: { en: localePath.en, "pt-BR": localePath["pt-br"], "x-default": localePath.en },
    },
    openGraph: {
      type: "website",
      title: meta.title,
      description: meta.description,
      url: localePath[locale],
      siteName: site.name,
      locale: meta.ogLocale,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: "#060709",
  colorScheme: "dark",
};
