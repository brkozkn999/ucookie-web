import Link from "next/link";
import { Faq } from "@/components/Faq";
import { content } from "@/lib/content";
import { route, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Questions = ({ lang }: { lang: Lang }) => {
  const { faq, guide } = content[lang];
  return (
    <Inner page="faq" lang={lang} title={faq.pageTitle} text={faq.pageText} dated>
      <div className="section questions">
        {faq.groups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <Faq items={group.items} name={group.title} />
          </section>
        ))}
        <p><Link className="text-link" href={route("guide", lang)}>{guide.link}</Link></p>
      </div>
    </Inner>
  );
};
