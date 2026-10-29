import "@/app/globals.css";
import { fontVariables } from "@/app/fonts";
import type { Locale } from "@/content";
import { htmlLang } from "@/content/site";
import { Providers } from "./Providers";

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={fontVariables}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
