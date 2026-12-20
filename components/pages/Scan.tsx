import Link from "next/link";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { PageMotion } from "@/components/PageMotion";
import { ScanDemo } from "@/components/ScanDemo";
import { ScanTool } from "@/components/ScanTool";
import { Schema } from "@/components/Schema";
import { content } from "@/lib/content";
import { route, type Lang } from "@/lib/site";

export const Scan = ({ lang }: { lang: Lang }) => {
  const { scanner: text, nav, scan, records, contact } = content[lang];
  return (
    <>
      <Schema page="scan" lang={lang} />
      <Header page="scan" lang={lang} text={nav} />
      <PageMotion>
        <ScanTool text={text} form={contact} lang={lang} contact={route("contact", lang)} setup={route("setup", lang)} />
        <section className="section">
          <h2 className="section-title">{text.need.title}</h2>
          <table className="policy-table">
            <thead><tr>{text.need.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>
              {text.need.rows.map(([name, ...cells]) => (
                <tr key={name}><th scope="row">{name}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p className="note">{text.need.note} <Link className="text-link" href={route("guide", lang)}>{content[lang].guide.link}</Link></p>
        </section>
        <section className="field scan-full">
          <div className="scan-full-title">
            <h2>{text.full.title}</h2>
            <p className="lead">{text.full.text}</p>
          </div>
          <ScanDemo text={text.full.scene} demo={scan.demo} kinds={records.kinds} />
          <div className="scan-gains">
            <dl>
              {text.full.gains.map(([name, about]) => (
                <div key={name}><dt>{name}</dt><dd>{about}</dd></div>
              ))}
            </dl>
            <div className="actions">
              <Link className="button" href={route("contact", lang)}>{text.full.demo}</Link>
              <Link className="text-link" href={route("features", lang)}>{text.full.more}</Link>
            </div>
          </div>
        </section>
        <section className="dark">
          <div className="dark-title">
            <h2>{text.faqTitle}</h2>
            <Link className="text-link" href={route("faq", lang)}>{content[lang].faq.link}</Link>
          </div>
          <Faq items={text.faq} name="tarama" />
        </section>
        <section className="closing">
          <h2>{text.close.title}</h2>
          <div>
            <p className="lead">{text.close.text}</p>
            <a className="button" href="#tarama-site">{text.close.again}</a>
          </div>
        </section>
      </PageMotion>
    </>
  );
};
