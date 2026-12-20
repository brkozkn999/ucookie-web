"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Content } from "@/lib/content.tr";
import { isEmail } from "@/lib/lead";
import { COMPANY, PRIVACY, type Lang } from "@/lib/site";
import { visitor } from "@/lib/visitor";
import { SITE_KEY, Turnstile } from "./Turnstile";

type Status = "idle" | "sending" | "ok" | "fail" | "robot";
type Required = "name" | "email" | "message";

const FIELDS = [
  { name: "name", type: "text", autoComplete: "name", max: 120 },
  { name: "email", type: "email", autoComplete: "email", max: 200 },
  { name: "phone", type: "tel", autoComplete: "tel", max: 40 },
  { name: "site", type: "text", autoComplete: "url", max: 200 },
] as const;

const invalid = (field: string, value: string) => {
  if (field === "email") return !isEmail(value.trim());
  return (field === "name" || field === "message") && !value.trim();
};

export const ContactForm = ({ text, lang }: { text: Content["contact"]; lang: Lang }) => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Required, boolean>>>({});
  const [mail, setMail] = useState("");
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);

  const check = (field: string, value: string) => setErrors((list) => ({ ...list, [field]: invalid(field, value) }));
  const recheck = (field: string, value: string) => errors[field as Required] && check(field, value);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const wrong = (["name", "email", "message"] as Required[]).filter((field) => invalid(field, values[field] ?? ""));
    setErrors(Object.fromEntries(wrong.map((field) => [field, true])));
    if (wrong.length) {
      (form.current?.elements.namedItem(wrong[0]) as HTMLElement | null)?.focus();
      return;
    }
    if (SITE_KEY && !token) return setStatus("robot");
    setStatus("sending");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, lang, token }),
    }).catch(() => null);
    const body = await response?.json().catch(() => null);
    setToken("");
    setRound((count) => count + 1);
    if (response?.ok) {
      form.current?.reset();
      setStatus("ok");
      return;
    }
    if (body?.code === "robot") return setStatus("robot");
    const lines = [values.message, "", values.name, values.email, values.phone, values.site].filter((line, index) => line || index === 1);
    setMail(`mailto:${COMPANY.email}?subject=${encodeURIComponent(text.mailSubject)}&body=${encodeURIComponent(lines.join("\n"))}`);
    setStatus("fail");
  };

  const error = (field: Required) => (
    <span className="field-error" id={`hata-${field}`}>{errors[field] ? text.errors[field] : ""}</span>
  );

  return (
    <form className="contact-form" ref={form} onSubmit={submit} noValidate>
      {FIELDS.map((field) => {
        const required = field.name === "name" || field.name === "email";
        return (
          <div className="field" key={field.name}>
            <label htmlFor={`alan-${field.name}`}>{text[field.name]}</label>
            <input
              id={`alan-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              defaultValue={visitor[field.name]}
              required={required}
              aria-invalid={required && errors[field.name as Required] ? true : undefined}
              aria-describedby={required ? `hata-${field.name}` : undefined}
              onBlur={(event) => event.target.value && check(field.name, event.target.value)}
              onChange={(event) => recheck(field.name, event.target.value)}
            />
            {required ? error(field.name as Required) : <span className="field-error" />}
          </div>
        );
      })}
      <div className="field field-wide">
        <label htmlFor="alan-message">{text.message}</label>
        <textarea id="alan-message" name="message" rows={4} maxLength={4000} required aria-invalid={errors.message || undefined} aria-describedby="hata-message" onChange={(event) => recheck("message", event.target.value)} />
        {error("message")}
      </div>
      <input className="trap" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="field-wide contact-privacy">{text.privacy[0]}<a className="text-link" href={PRIVACY[lang]} target="_blank" rel="noopener">{text.privacy[1]}</a>{text.privacy[2]}</p>
      <div className="field-wide contact-send">
        {SITE_KEY && <Turnstile key={round} lang={lang} onToken={setToken} />}
        <button className="button" type="submit" aria-disabled={status === "sending"}>{status === "sending" ? text.sending : text.send}</button>
        <p role="status">
          {status === "ok" && text.ok}
          {status === "robot" && text.robot}
          {status === "fail" && <>{text.fail} <a className="text-link" href={mail}>{COMPANY.email}</a></>}
        </p>
      </div>
    </form>
  );
};
