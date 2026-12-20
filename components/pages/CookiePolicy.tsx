import { content } from "@/lib/content";
import { COMPANY, PRIVACY, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const CookiePolicy = ({ lang }: { lang: Lang }) => {
  const { cookies } = content[lang];
  return (
    <Inner page="cookies" lang={lang} title={cookies.title} text={cookies.text} dated close={false}>
      <section className="section policy">
        <h2>{cookies.table}</h2>
        <p>{cookies.none}</p>
        <table className="policy-table">
          <thead>
            <tr>{cookies.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
          </thead>
          <tbody>
            {cookies.rows.map(([name, purpose, life]) => (
              <tr key={name}><th scope="row">{name}</th><td>{purpose}</td><td>{life}</td></tr>
            ))}
          </tbody>
        </table>
        {cookies.blocks.map((block) => (
          <div key={block.title}><h2>{block.title}</h2><p>{block.text}</p></div>
        ))}
        <p><a className="text-link" href={PRIVACY[lang]}>{cookies.privacy}</a></p>
        <p>{cookies.ask} <a className="text-link" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
      </section>
    </Inner>
  );
};
