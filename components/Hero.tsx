"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Content } from "@/lib/content.tr";
import { setChoice, useChoice, type Category } from "@/lib/consent";

const CATEGORIES: Category[] = ["functional", "analytics", "ads"];
const TALL = "(max-aspect-ratio: 1/1)";

const wideSet = (name: string) => [1440, 1920, 2880].map((w) => `/hero/${name}-${w}.avif ${w}w`).join(", ");
const tallSet = (name: string) => [780, 960, 1170].map((w) => `/hero/${name}-m-${w}.avif ${w}w`).join(", ");
const TALL_SIZES = "max(100vw, 28.5rem)";
const WIDE_SIZES = "max(100vw, 150svh)";

const Layer = ({ name, on, base }: { name: string; on?: boolean; base?: boolean }) => (
  <picture>
    <source media={TALL} srcSet={tallSet(name)} sizes={TALL_SIZES} type="image/avif" />
    <img
      className={base ? "cookie-base" : "cookie-chips"}
      data-on={on}
      srcSet={wideSet(name)}
      sizes={WIDE_SIZES}
      src={`/hero/${name}-1440.avif`}
      width={2880}
      height={1296}
      alt=""
      decoding={base ? "sync" : "async"}
      fetchPriority={base ? "high" : "low"}
    />
  </picture>
);

export const Hero = ({ text, contact, features }: { text: Content["hero"]; contact: string; features: string }) => {
  const choice = useChoice();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => setReady(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(load, 200);
      return () => clearTimeout(timer);
    }
    addEventListener("load", load, { once: true });
    return () => removeEventListener("load", load);
  }, []);

  const all = (value: boolean) => setChoice({ functional: value, analytics: value, ads: value });

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>{text.title[0]}{" "}<br />{text.title[1]}</h1>
        <div className="hero-side">
          <p className="lead">{text.lead}</p>
          <div className="actions">
            <Link className="button" href={contact}>{text.cta}</Link>
            <Link className="text-link" href={features}>{text.more}</Link>
          </div>
        </div>
      </div>
      <div className="cookie">
        <div className="cookie-scene" aria-hidden="true">
          <Layer name="kurabiye" base />
          {ready && CATEGORIES.map((key) => <Layer key={key} name={key} on={choice[key]} />)}
        </div>
      </div>
      <div className="consent" role="group" aria-label={text.card.label}>
        <h2>{text.card.title}</h2>
        <p>{text.card.text}</p>
        <div className="consent-list">
          <label className="toggle">
            <span>{text.card.necessary}</span>
            <input type="checkbox" role="switch" checked disabled readOnly />
          </label>
          {CATEGORIES.map((key) => (
            <label className="toggle" key={key}>
              <span>{text.card[key]}</span>
              <input type="checkbox" role="switch" checked={choice[key]} onChange={(event) => setChoice({ [key]: event.target.checked })} />
            </label>
          ))}
        </div>
        <div className="consent-buttons">
          <button className="button" type="button" onClick={() => all(true)}>{text.card.accept}</button>
          <button className="button" type="button" onClick={() => all(false)}>{text.card.reject}</button>
        </div>
      </div>
    </section>
  );
};
