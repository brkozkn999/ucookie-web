import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/Document";
import { Header } from "@/components/Header";
import { content } from "@/lib/content";

const { notFound, nav } = content.tr;

export const metadata: Metadata = { title: `${notFound.title} | UCookie`, robots: { index: false } };

export default function NotFound() {
  return (
    <Document lang="tr">
      <Header page="home" lang="tr" text={nav} />
      <main id="icerik">
        <div className="page-head">
          <div>
            <h1>{notFound.title}</h1>
            <p className="lead">{notFound.text}</p>
            <p className="lead" lang="en">{content.en.notFound.text}</p>
            <Link className="button" href="/">{notFound.link}</Link>
          </div>
        </div>
      </main>
    </Document>
  );
}
