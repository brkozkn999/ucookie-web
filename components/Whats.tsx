"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { Content } from "@/lib/content.tr";
import { whatsapp } from "@/lib/site";
import { WhatsApp } from "./Icons";

export const Whats = ({ text }: { text: Content["whatsapp"] }) => {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const card = document.querySelector(".consent");
    if (!card) return;
    let watcher: IntersectionObserver;
    const watch = () => {
      watcher?.disconnect();
      watcher = new IntersectionObserver(([entry]) => {
        root.dataset.corner = entry.isIntersecting ? "busy" : "free";
      }, { rootMargin: `${96 - innerHeight}px 0px 0px 0px` });
      watcher.observe(card);
    };
    watch();
    addEventListener("resize", watch);
    return () => {
      watcher.disconnect();
      removeEventListener("resize", watch);
      delete root.dataset.corner;
    };
  }, [path]);

  return (
    <a className="whats" href={whatsapp(text.message)} target="_blank" rel="noopener">
      <span className="whats-icon"><WhatsApp /></span>
      <span className="whats-label">{text.label}</span>
    </a>
  );
};
