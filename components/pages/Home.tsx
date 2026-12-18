import { Suspense } from "react";
import Link from "next/link";
import { Connect } from "@/components/Connect";
import { ContactForm } from "@/components/ContactForm";
import { Cookie } from "@/components/Cookie";
import { Faq } from "@/components/Faq";
import { Film } from "@/components/Film";
import { Forms } from "@/components/Forms";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LogoStrip } from "@/components/Logos";
import { PageMotion } from "@/components/PageMotion";
import { Records } from "@/components/Records";
import { Regions } from "@/components/Regions";
import { Scanner } from "@/components/Scanner";
import { Schema } from "@/components/Schema";
import { Studio } from "@/components/Studio";
import { Words } from "@/components/Words";
import { content } from "@/lib/content";
import { route, type Lang } from "@/lib/site";

export const Home = ({ lang }: { lang: Lang }) => {
  const text = content[lang];
  const questions = [text.faq.groups[1].items[0], text.faq.groups[1].items[2], text.faq.groups[2].items[0], text.faq.groups[2].items[1], text.faq.groups[2].items[2]];
  return (
    <>
      <Schema page="home" lang={lang} />
      <Header page="home" lang={lang} text={text.nav} />
      <PageMotion>
        <Hero text={text.hero} contact={route("contact", lang)} features={route("features", lang)} />
        <section className="statement">
          <h2>{text.what.title}</h2>
          <p>{text.what.text}</p>
        </section>
        <section className="section">
          <Film text={text.film} />
        </section>
        <section className="section">
          <Suspense><Studio text={text.studio.demo} colors={text.studio.colors} /></Suspense>
          <div className="caption">
            <h2><Words text={text.studio.title} /></h2>
            <p>{text.studio.text}</p>
          </div>
        </section>
        <section className="section">
          <h2 className="section-title"><Words text={text.forms.title} /></h2>
          <Forms text={text.forms} />
        </section>
        <section className="field beside">
          <div className="caption">
            <h2><Words text={text.scan.title} /></h2>
            <p>{text.scan.text}</p>
          </div>
          <Suspense><Scanner text={text.scan.demo} kinds={text.records.kinds} /></Suspense>
        </section>
        <section className="section">
          <h2 className="section-title"><Words text={text.connect.title} /></h2>
          <Connect text={text.connect} />
        </section>
        <Regions text={text.regions} />
        <section className="section">
          <Suspense><Records text={text.records.demo} kinds={text.records.kinds} /></Suspense>
          <div className="caption">
            <h2><Words text={text.records.title} /></h2>
            <p>{text.records.text}</p>
          </div>
          <p className="note">{text.records.note}</p>
        </section>
        <section className="section customers">
          <div className="title-row">
            <h2><Words text={text.customers.title} /></h2>
            <Link className="text-link" href={route("customers", lang)}>{text.customers.link}</Link>
          </div>
          <LogoStrip />
        </section>
        <section className="dark">
          <div className="dark-title">
            <h2><Words text={text.faq.title} /></h2>
            <Link className="text-link" href={route("faq", lang)}>{text.faq.link}</Link>
          </div>
          <Faq items={questions} name="sorular" />
        </section>
        <section className="section about">
          <div className="about-text">
            <h2><Words text={text.about.title} /></h2>
            {text.about.text.map((part) => <p key={part.slice(0, 20)}>{part}</p>)}
            <Link className="text-link" href={route("about", lang)}>{text.about.link}</Link>
          </div>
          <div className="about-image"><Cookie sizes="(max-width: 64em) 92vw, 48vw" /></div>
        </section>
        <section className="section contact" id="demo">
          <div>
            <h2><Words text={text.contact.title} /></h2>
            <p className="lead">{text.contact.text}</p>
          </div>
          <ContactForm text={text.contact} lang={lang} />
        </section>
      </PageMotion>
    </>
  );
};
