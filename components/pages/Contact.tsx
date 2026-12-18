import { ContactForm } from "@/components/ContactForm";
import { content } from "@/lib/content";
import { COMPANY, tel, type Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Contact = ({ lang }: { lang: Lang }) => {
  const { contact } = content[lang];
  return (
    <Inner page="contact" lang={lang} title={contact.pageTitle} text={contact.text} close={false}>
      <section className="section contact">
        <dl className="reach">
          <div><dt>{contact.call}</dt><dd><a href={tel(COMPANY.phone)}>{COMPANY.phone}</a></dd></div>
          <div><dt>{contact.support}</dt><dd><a href={tel(COMPANY.support)}>{COMPANY.support}</a></dd></div>
          <div><dt>{contact.mail}</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
          <div><dt>{contact.address}</dt><dd>{COMPANY.street}, {COMPANY.district}, {COMPANY.city}</dd></div>
        </dl>
        <ContactForm text={contact} lang={lang} />
      </section>
    </Inner>
  );
};
