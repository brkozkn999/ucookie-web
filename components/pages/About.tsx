import { Cookie } from "@/components/Cookie";
import { content } from "@/lib/content";
import { COMPANY, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const About = ({ lang }: { lang: Lang }) => {
  const { about } = content[lang];
  return (
    <Inner page="about" lang={lang} title={about.pageTitle} text={about.text[0]} aside={<div className="page-cookie"><Cookie sizes="(max-width: 64em) 80vw, 44vw" priority /></div>}>
      <section className="section">
        <dl className="facts">
          {about.facts.map((fact) => <div key={fact.t}><dt>{fact.t}</dt><dd>{fact.n}</dd></div>)}
        </dl>
      </section>
      <section className="section blocks">
        {about.blocks.map((block) => (
          <div key={block.title}><h2>{block.title}</h2><p>{block.text}</p></div>
        ))}
        <p className="blocks-end">{about.text[1]} <a className="text-link" href={COMPANY.url}>{COMPANY.name}</a></p>
      </section>
    </Inner>
  );
};
