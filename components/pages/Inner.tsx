import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PageMotion } from "@/components/PageMotion";
import { Schema } from "@/components/Schema";
import { Updated } from "@/components/Updated";
import { content } from "@/lib/content";
import { route, type Lang, type PageKey } from "@/lib/site";

export const Inner = ({ page, lang, title, text, aside, children, dated, close = true }: { page: PageKey; lang: Lang; title: string; text?: string; aside?: ReactNode; children: ReactNode; dated?: boolean; close?: boolean }) => {
  const { contact, nav } = content[lang];
  return (
    <>
      <Schema page={page} lang={lang} />
      <Header page={page} lang={lang} text={nav} />
      <PageMotion>
        <div className="page-head" data-aside={aside ? true : undefined}>
          <div>
            <h1>{title}</h1>
            {text && <p className="lead">{text}</p>}
            {dated && <Updated page={page} lang={lang} />}
          </div>
          {aside}
        </div>
        {children}
        {close && (
          <section className="closing">
            <h2>{contact.title}</h2>
            <div>
              <p className="lead">{contact.text}</p>
              <div className="actions">
                <Link className="button" href={route("contact", lang)}>{nav.demo}</Link>
                <Link className="text-link" href={route("scan", lang)}>{contact.scan}</Link>
              </div>
            </div>
          </section>
        )}
      </PageMotion>
    </>
  );
};
