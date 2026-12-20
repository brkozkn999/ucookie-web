import localFont from "next/font/local";
import type { ReactNode } from "react";
import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { Chat } from "./Chat";
import { Footer } from "./Footer";
import { Whats } from "./Whats";
import "@/app/globals.css";

const display = localFont({ src: "../app/fonts/funneldisplay.woff2", weight: "300 800", variable: "--font-display", display: "swap", adjustFontFallback: "Arial" });
const text = localFont({ src: "../app/fonts/funnelsans.woff2", weight: "300 800", variable: "--font-text", display: "swap", adjustFontFallback: "Arial" });

export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={`${display.variable} ${text.variable}`}>
    <body>
      <a className="skip" href="#icerik">{content[lang].nav.skip}</a>
      {children}
      <Footer lang={lang} />
      <Whats text={content[lang].whatsapp} />
      <Chat text={content[lang].chat} />
    </body>
  </html>
);
