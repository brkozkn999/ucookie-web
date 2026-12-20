"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Category } from "@/lib/consent";
import type { Content } from "@/lib/content.tr";
import { isEmail } from "@/lib/lead";
import type { Kind, ScanResult } from "@/lib/scan";
import { PRIVACY, type Lang } from "@/lib/site";
import { visitor } from "@/lib/visitor";
import { Layer } from "./Hero";
import { SITE_KEY, Turnstile } from "./Turnstile";

type Text = Content["scanner"];
type Failure = keyof Text["errors"];
type Checked = (typeof CHECKED)[number];
type Tone = "ok" | "wait" | "warn" | "ask";
type Row = { name: string; kind: Kind; detail: string; tone: Tone; state: string };

const CHECKED = ["site", "name", "email"] as const;
const FIELDS = [
  { name: "site", type: "text", autoComplete: "url", max: 200 },
  { name: "name", type: "text", autoComplete: "name", max: 120 },
  { name: "email", type: "email", autoComplete: "email", max: 200 },
  { name: "phone", type: "tel", autoComplete: "tel", max: 40 },
] as const;
const CHIPS: Category[] = ["functional", "analytics", "ads"];
const SIZES = "(max-width: 64em) 20rem, 27rem";

const SAMPLE: ScanResult = {
  host: "",
  cookies: [
    { name: "PHPSESSID", provider: "", kind: "necessary", days: null },
    { name: "kampanya_id", provider: "", kind: "unknown", days: 30 },
  ],
  services: [
    { name: "Google Analytics", kind: "analytics", state: "signals", writes: "_ga, _ga_…" },
    { name: "Meta Pixel", kind: "ads", state: "loads", writes: "_fbp" },
    { name: "Hotjar", kind: "analytics", state: "waits", writes: "_hjSessionUser_…" },
  ],
  manager: "read",
  consent: true,
};

const invalid = (field: Checked, value: string) => {
  if (field === "site") return !/[^\s.]\.[^\s.]/.test(value);
  return field === "email" ? !isEmail(value) : !value;
};

const rowsOf = (text: Text, result: ScanResult): Row[] => {
  const life = (days: number | null) => (days === null ? text.session : days < 1 ? text.short : `${days} ${text.days}`);
  const tones = { loads: "warn", waits: "ok", signals: "wait", unclear: "ask" } as const;
  const rows: Row[] = [
    ...result.services.map((item) => ({ name: item.name, kind: item.kind, detail: item.writes, tone: tones[item.state], state: text.states[item.state] })),
    ...result.cookies.map((item) => {
      const tone: Tone = item.kind === "necessary" ? "ok" : item.kind === "unknown" ? "ask" : "warn";
      return { name: item.name, kind: item.kind, detail: item.script ? text.script : life(item.days), tone, state: text.cookieStates[tone] };
    }),
  ];
  const order: Tone[] = ["warn", "ask", "wait", "ok"];
  return rows.sort((a, b) => order.indexOf(a.tone) - order.indexOf(b.tone));
};

const verdictOf = (text: Text, result: ScanResult, rows: Row[]) => {
  const open = rows.filter((row) => row.tone === "warn").length;
  if (open) return { title: text.found.replace("{n}", String(open)), next: text.next.found };
  if (result.manager === "unread") return { title: text.partial, next: text.next.partial };
  return { title: text.clean, next: text.next.clean };
};

const notesOf = (text: Text, result: ScanResult) => [
  result.consent ? text.hasConsent : text.noConsent,
  ...(result.manager === "none" ? [] : [result.manager === "read" ? text.manager : text.managerUnread]),
];

const Report = ({ text, result, sample, contact, setup }: { text: Text; result: ScanResult; sample: boolean; contact: string; setup: string }) => {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const rows = rowsOf(text, result);
  const verdict = verdictOf(text, result, rows);
  const notes = notesOf(text, result);
  const kinds = (Object.keys(text.kinds) as Kind[]).map((kind) => ({ kind, count: rows.filter((row) => row.kind === kind).length })).filter(({ kind, count }) => kind !== "unknown" || count);

  useEffect(() => {
    if (copied === "idle") return;
    const timer = setTimeout(() => setCopied("idle"), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    const lines = [`${text.report}: ${result.host}`, verdict.title, "", ...rows.map((row) => `- ${row.name} | ${text.kinds[row.kind]} | ${row.detail} | ${row.state}`), "", ...notes, text.limit];
    navigator.clipboard.writeText(lines.join("\n")).then(() => setCopied("ok"), () => setCopied("fail"));
  };

  return (
    <>
      <div className="report" data-sample={sample || undefined}>
        <div className="report-head">
          <p>{sample ? text.sample : text.report}</p>
          <h2 id="rapor" tabIndex={-1}>{sample ? text.sampleHost : result.host}</h2>
          <p className="report-verdict">{verdict.title}</p>
        </div>
        <dl className="report-tally">
          {kinds.map(({ kind, count }) => (
            <div key={kind} data-empty={count === 0 || undefined}><dt>{text.kinds[kind]}</dt><dd>{count}</dd></div>
          ))}
        </dl>
        {rows.length > 0 && (
          <table className="policy-table">
            <thead><tr>{text.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}><th scope="row">{row.name}</th><td>{text.kinds[row.kind]}</td><td>{row.detail}</td><td><span className="report-state" data-tone={row.tone}>{row.state}</span></td></tr>
              ))}
            </tbody>
          </table>
        )}
        {!sample && <ul>{notes.map((note) => <li key={note}>{note}</li>)}</ul>}
      </div>
      {!sample && (
        <div className="report-next">
          <div>
            <h2>{verdict.next.title}</h2>
            <p>{verdict.next.text}</p>
          </div>
          <div className="actions">
            <Link className="button" href={contact}>{text.next.demo}</Link>
            <Link className="text-link" href={setup}>{text.next.setup}</Link>
            <button className="text-link" type="button" onClick={copy}>{copied === "ok" ? text.copied : copied === "fail" ? text.copyFail : text.copy}</button>
          </div>
        </div>
      )}
    </>
  );
};

export const ScanTool = ({ text, form, lang, contact, setup }: { text: Text; form: Content["contact"]; lang: Lang; contact: string; setup: string }) => {
  const sheet = useRef<HTMLFormElement>(null);
  const report = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Checked, boolean>>>({});
  const [failure, setFailure] = useState<Failure | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  useEffect(() => {
    if (!result) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    report.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    document.getElementById("rapor")?.focus({ preventScroll: true });
  }, [result]);

  const check = (field: Checked, value: string) => setErrors((list) => ({ ...list, [field]: invalid(field, value) }));
  const reject = (wrong: Checked[]) => {
    setErrors(Object.fromEntries(wrong.map((field) => [field, true])));
    (sheet.current?.elements.namedItem(wrong[0]) as HTMLElement | null)?.focus();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, String(value).trim()]));
    const wrong = CHECKED.filter((field) => invalid(field, values[field] ?? ""));
    setFailure(null);
    if (wrong.length) return reject(wrong);
    setErrors({});
    if (SITE_KEY && !token) return setFailure("robot");
    setBusy(true);
    const response = await fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, lang, token }),
    }).catch(() => null);
    const body = await response?.json().catch(() => null);
    setBusy(false);
    setToken("");
    setRound((count) => count + 1);
    if (response?.ok && body) {
      Object.assign(visitor, { name: values.name, email: values.email, phone: values.phone, site: body.host });
      setResult(body);
      return;
    }
    if (CHECKED.includes(body?.code)) return reject([body.code]);
    setFailure(body && body.code in text.errors ? body.code : "unreachable");
  };

  const found = (kind: Category) => !result || [...result.services, ...result.cookies].some((item) => item.kind === kind);

  return (
    <>
      <div className="page-head scan-head">
        <div>
          <h1>{text.title}</h1>
          <p className="lead">{text.text}</p>
          <form className="contact-form scan-form" ref={sheet} onSubmit={submit} noValidate>
            {FIELDS.map((field) => {
              const site = field.name === "site";
              const name = field.name === "phone" ? null : field.name;
              const wrong = name && errors[name];
              return (
                <div className="field" key={field.name}>
                  <label htmlFor={`tarama-${field.name}`}>{field.name === "site" ? text.label : form[field.name]}</label>
                  <input
                    id={`tarama-${field.name}`}
                    name={field.name}
                    type={field.type}
                    inputMode={site ? "url" : undefined}
                    autoComplete={field.autoComplete}
                    autoCapitalize={site ? "none" : undefined}
                    spellCheck={site ? false : undefined}
                    maxLength={field.max}
                    placeholder={site ? text.placeholder : undefined}
                    required={!!name}
                    aria-invalid={wrong || undefined}
                    aria-describedby={name ? `tarama-hata-${name}` : undefined}
                    onBlur={(event) => name && event.target.value && check(name, event.target.value.trim())}
                    onChange={(event) => wrong && check(name, event.target.value.trim())}
                  />
                  <span className="field-error" id={name ? `tarama-hata-${name}` : undefined}>{wrong ? text.errors[name] : ""}</span>
                </div>
              );
            })}
            <input className="trap" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="field-wide scan-send">
              {SITE_KEY && <Turnstile key={round} lang={lang} onToken={setToken} />}
              <button className="button" type="submit" aria-disabled={busy}>{busy ? text.busy : text.send}</button>
            </div>
            <p className="field-wide scan-failure" role="status">{failure && text.errors[failure]}{failure === "refused" && <> <Link className="text-link" href={contact}>{text.next.demo}</Link></>}</p>
            <p className="field-wide scan-privacy">{text.privacy[0]}<a className="text-link" href={PRIVACY[lang]} target="_blank" rel="noopener">{text.privacy[1]}</a>{text.privacy[2]}</p>
          </form>
        </div>
        <div className="scan-cookie" data-busy={busy || undefined} aria-hidden="true">
          <Layer sizes={SIZES} />
          {CHIPS.map((kind) => <Layer key={kind} name={kind} on={busy || found(kind)} sizes={SIZES} />)}
        </div>
      </div>
      <section className="section scan-report" ref={report} aria-busy={busy}>
        <Report key={result?.host ?? ""} text={text} result={result ?? SAMPLE} sample={!result} contact={contact} setup={setup} />
      </section>
    </>
  );
};
