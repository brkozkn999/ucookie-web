"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/site";

type Options = {
  sitekey: string;
  theme: "light";
  language: Lang;
  size: "flexible" | "compact";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: { render: (node: HTMLElement, options: Options) => string; remove: (id: string) => void };
  }
}

const SOURCE = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export const Turnstile = ({ lang, onToken }: { lang: Lang; onToken: (token: string) => void }) => {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = box.current;
    if (!ready || !node || !window.turnstile) return;
    const id = window.turnstile.render(node, {
      sitekey: SITE_KEY,
      theme: "light",
      language: lang,
      size: node.clientWidth < 300 ? "compact" : "flexible",
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });
    return () => window.turnstile?.remove(id);
  }, [ready, lang, onToken]);

  return (
    <>
      <div className="turnstile" ref={box} />
      <Script src={SOURCE} strategy="lazyOnload" onReady={() => setReady(true)} />
    </>
  );
};
