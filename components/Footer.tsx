import Link from "next/link";
import { content } from "@/lib/content";
import { COMPANY, PRIVACY, route, tel, type Lang } from "@/lib/site";
import { Logo } from "./Logo";

export const Footer = ({ lang }: { lang: Lang }) => {
  const { nav, footer } = content[lang];
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p className="footer-text">{footer.text} {footer.made}</p>
        </div>
        <nav aria-label={footer.product}>
          <h2>{footer.product}</h2>
          <Link href={route("features", lang)}>{nav.features}</Link>
          <Link href={route("customers", lang)}>{nav.customers}</Link>
          <Link href={route("faq", lang)}>{nav.faq}</Link>
        </nav>
        <nav aria-label={footer.company}>
          <h2>{footer.company}</h2>
          <Link href={route("about", lang)}>{nav.about}</Link>
          <Link href={route("contact", lang)}>{nav.contact}</Link>
          <a href={COMPANY.url}>{COMPANY.name}</a>
        </nav>
        <nav aria-label={footer.legal}>
          <h2>{footer.legal}</h2>
          <Link href={route("cookies", lang)}>{nav.cookies}</Link>
          <a href={PRIVACY[lang]}>{footer.privacy}</a>
        </nav>
        <address>
          <h2>{footer.contact}</h2>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <a href={tel(COMPANY.phone)}>{COMPANY.phone}</a>
          <a href={tel(COMPANY.support)}>{footer.support}: {COMPANY.support}</a>
          <span>{COMPANY.street}, {COMPANY.district}, {COMPANY.city}</span>
        </address>
      </div>
    </footer>
  );
};
