import Link from "next/link";
import { Connect } from "@/components/Connect";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Film } from "@/components/Film";
import { Forms } from "@/components/Forms";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LogoStrip } from "@/components/Logos";
import { PageMotion } from "@/components/PageMotion";
import { Regions } from "@/components/Regions";
import { Schema } from "@/components/Schema";
import { Go, Shot, Title } from "@/components/Shot";
import { Updated } from "@/components/Updated";
import { Words } from "@/components/Words";
import { content, feature, homeQuestions } from "@/lib/content";
import { route, type Lang } from "@/lib/site";

export const Home = ({ lang }: { lang: Lang }) => {
  const text = content[lang];
  return (
    <>
      <Schema page="home" lang={lang} />
      <Header page="home" lang={lang} text={text.nav} />
      <PageMotion>
        <Hero text={text.hero} contact={route("contact", lang)} scan={route("scan", lang)} />
        <section className="section customers">
          <div className="title-row">
            <h2>{text.customers.title}</h2>
            <Link className="text-link" href={route("customers", lang)}>{text.customers.link}</Link>
          </div>
          <LogoStrip />
        </section>
        <section className="statement">
          <h2>{text.what.title}</h2>
          <p>{text.what.text}</p>
          <Updated page="home" lang={lang} />
        </section>
        <section className="section">
          <Film text={text.film} />
        </section>
        <section className="section">
          <Shot name="tema" lang={lang} title={text.studio.title} text={text.studio.text} alt={text.studio.alt} go={text.go.demo} href={feature(lang, 1)} />
        </section>
        <section className="section">
          <div className="title-row section-title">
            <Title text={text.forms.title} href={feature(lang, 1)} />
            <Go text={text.go.more} href={feature(lang, 1)} />
          </div>
          <Forms text={text.forms} />
        </section>
        <section className="field">
          <Shot name="tarama-sonra" lang={lang} title={text.scan.title} text={text.scan.text} alt={text.scan.alt} go={text.go.demo} href={feature(lang, 0)} />
        </section>
        <section className="section">
          <div className="title-row section-title">
            <Title text={text.connect.title} href={feature(lang, 2)} />
            <Go text={text.go.more} href={feature(lang, 2)} />
          </div>
          <Connect text={text.connect} />
        </section>
        <Regions text={text.regions} go={text.go.more} href={feature(lang, 1, 2)} />
        <section className="section">
          <Shot name="kayitlar" lang={lang} title={text.records.title} text={text.records.text} alt={text.records.alt} go={text.go.demo} href={feature(lang, 3)} />
          <p className="note">{text.records.note}</p>
        </section>
        <section className="dark">
          <div className="dark-title">
            <h2><Words text={text.faq.title} /></h2>
            <Link className="text-link" href={route("faq", lang)}>{text.faq.link}</Link>
            <Link className="text-link" href={route("guide", lang)}>{text.nav.guide}</Link>
          </div>
          <Faq items={homeQuestions(lang)} name="sorular" />
        </section>
        <section className="section about">
          <div className="about-text">
            <h2><Words text={text.about.title} /></h2>
            {text.about.text.map((part) => <p key={part.slice(0, 20)}>{part}</p>)}
            <Link className="text-link" href={route("about", lang)}>{text.about.link}</Link>
          </div>
          <dl className="facts">
            {text.about.facts.map((fact) => <div key={fact.t}><dt>{fact.t}</dt><dd>{fact.n}</dd></div>)}
          </dl>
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
