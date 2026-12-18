"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { route, type Lang, type PageKey } from "@/lib/site";
import type { Content } from "@/lib/content.tr";
import { Logo } from "./Logo";

const LINKS = ["features", "customers", "faq", "about"] as const;

export const Header = ({ page, lang, text }: { page: PageKey; lang: Lang; text: Content["nav"] }) => {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const other: Lang = lang === "tr" ? "en" : "tr";

  useEffect(() => {
    let last = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 8 && y > 8) return;
      const room = document.documentElement.scrollHeight - innerHeight - y;
      document.documentElement.dataset.scroll = y > last && y > 80 && room > 48 ? "down" : "up";
      const node = bar.current;
      if (node) {
        node.dataset.hidden = String(y > last && y > 160 && !node.contains(document.activeElement));
        node.dataset.solid = String(y > 24);
      }
      last = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const wide = matchMedia("(min-width: 64em)");
    const close = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const show = () => {
    menu.current?.showModal();
    setOpen(true);
  };
  const close = () => menu.current?.close();
  const current = (key: PageKey) => (key === page ? "page" : undefined);

  return (
    <header className="header" ref={bar} onFocus={() => bar.current && (bar.current.dataset.hidden = "false")}>
      <Link className="header-logo" href={route("home", lang)} aria-current={current("home")} prefetch={page === "home" ? false : undefined}>
        <Logo />
      </Link>
      <nav className="header-links" aria-label={text.main}>
        {LINKS.map((key) => (
          <Link key={key} href={route(key, lang)} aria-current={current(key)}>{text[key]}</Link>
        ))}
        <a href={route(page, other)} hrefLang={other} lang={other} aria-label={text.other}>{text.otherShort}</a>
      </nav>
      <Link className="button header-demo" href={route("contact", lang)}>{text.demo}</Link>
      <button className="header-menu" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={show}>{text.menu}</button>
      <dialog className="menu" ref={menu} aria-label={text.main} onClose={() => setOpen(false)}>
        {open && <><div className="menu-top">
          <Logo />
          <button className="header-menu" type="button" onClick={close}>{text.close}</button>
        </div>
        <nav className="menu-links" aria-label={text.main}>
          {[...LINKS, "contact" as const].map((key) => (
            <Link key={key} href={route(key, lang)} aria-current={current(key)} onClick={close}>{text[key]}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={route(page, other)} hrefLang={other} lang={other}>{text.other}</a>
        </div></>}
      </dialog>
    </header>
  );
};
