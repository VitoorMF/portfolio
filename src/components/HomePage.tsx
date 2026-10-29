import { getDictionary, type Locale } from "@/content";
import { localePath, site } from "@/content/site";
import { Hero } from "./hero/Hero";
import { Nav } from "./Nav";
import { About } from "./sections/About";
import { Community } from "./sections/Community";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Marquee } from "./sections/Marquee";
import { Projects } from "./sections/Projects";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <>
      <Nav dict={dict.nav} locale={locale} />
      <main id="main">
        <Hero dict={dict.hero} terminal={dict.terminal} locale={locale} />
        <Marquee items={dict.marquee} />
        <About dict={dict.about} />
        <Projects dict={dict.projects} kots={dict.kots} rounds={dict.rounds} />
        <Community dict={dict.community} />
        <Contact dict={dict.contact} />
      </main>
      <Footer dict={dict.footer} locale={locale} />
      <Grain />
      <PersonJsonLd locale={locale} />
    </>
  );
}

/** Structured data for search engines: the full legal name and "Vitor MF" also resolve to this site. */
function PersonJsonLd({ locale }: { locale: Locale }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: [site.fullName, site.handle],
    url: new URL(localePath[locale], site.url).toString(),
    image: new URL(site.portrait, site.url).toString(),
    description: getDictionary(locale).meta.description,
    address: { "@type": "PostalAddress", addressLocality: "Rio de Janeiro", addressCountry: "BR" },
    sameAs: [site.github, site.linkedin],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

/** Film grain over everything, so the dark surfaces don't look flat. */
function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.035]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
