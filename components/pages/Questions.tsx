import { Faq } from "@/components/Faq";
import { content } from "@/lib/content";
import { UPDATED, updatedText, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Questions = ({ lang }: { lang: Lang }) => {
  const { faq } = content[lang];
  return (
    <Inner page="faq" lang={lang} title={faq.pageTitle} text={faq.pageText}>
      <div className="section questions">
        {faq.groups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <Faq items={group.items} name={group.title} />
          </section>
        ))}
        <p className="updated">{content[lang].updated} <time dateTime={UPDATED}>{updatedText(lang)}</time></p>
      </div>
    </Inner>
  );
};
