import Link from "next/link";
import { Quote } from "@/components/Quote";
import { ARTICLE_KEYS, articles, content } from "@/lib/content";
import { route, type ArticleKey, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Guide = ({ lang, page = "guide" }: { lang: Lang; page?: ArticleKey }) => {
  const { guide: text, nav, [page]: head } = content[lang];
  const sections = articles[page][lang];
  return (
    <Inner page={page} lang={lang} title={head.title} text={head.text} dated>
      <div className="section guide">
        <nav className="guide-contents" aria-label={text.contents}>
          <ol>
            {sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.q}</a></li>)}
          </ol>
        </nav>
        <article>
          {sections.map((section) => {
            const List = section.list?.ordered ? "ol" : "ul";
            return (
              <section key={section.id} id={section.id}>
                <h2>{section.q}</h2>
                {section.a.map((part) => <p key={part.slice(0, 24)}>{part}</p>)}
                {section.list && <List>{section.list.items.map((item) => <li key={item}>{item}</li>)}</List>}
                {section.table && (
                  <table className="policy-table">
                    <thead>
                      <tr>{section.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map(([name, ...cells]) => (
                        <tr key={name + cells[0]}><th scope="row">{name}</th>{cells.map((cell, index) => <td key={cell + index}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {section.quote && <Quote {...section.quote} />}
                {section.sources.length > 0 && (
                  <p className="guide-sources">
                    {text.sources} {section.sources.map(([name, url], index) => <span key={url}>{index > 0 && ", "}<a href={url}>{name}</a></span>)}
                  </p>
                )}
              </section>
            );
          })}
          {(page === "guide" || page === "shop") && <p className="guide-sources">{text.note}</p>}
          <nav className="guide-more" aria-label={text.more}>
            <h2>{text.more}</h2>
            {ARTICLE_KEYS.filter((key) => key !== page).map((key) => <Link key={key} className="text-link" href={route(key, lang)}>{nav[key]}</Link>)}
          </nav>
        </article>
      </div>
    </Inner>
  );
};
