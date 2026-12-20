"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Content } from "@/lib/content.tr";
import { setChoice, useChoice, type Category } from "@/lib/consent";

const CATEGORIES: Category[] = ["functional", "analytics", "ads"];
const SIZES = "(max-width: 48em) min(100vw, 27rem), 46rem";

export const Layer = ({ name, on, sizes = SIZES }: { name?: Category; on?: boolean; sizes?: string }) => {
  const file = name ? `/hero/butun-${name}` : "/hero/butun";
  return (
    <img
      className={name ? "cookie-chips" : "cookie-base"}
      data-on={on}
      srcSet={[640, 960, 1440, 1920].map((width) => `${file}-${width}.avif ${width}w`).join(", ")}
      sizes={sizes}
      src={`${file}-960.avif`}
      width={1920}
      height={1228}
      alt=""
      decoding={name ? "async" : "sync"}
      fetchPriority={name ? "low" : "high"}
    />
  );
};

export const Hero = ({ text, contact, scan }: { text: Content["hero"]; contact: string; scan: string }) => {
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
            <Link className="text-link" href={scan}>{text.more}</Link>
          </div>
        </div>
      </div>
      <div className="cookie">
        <div className="cookie-scene" aria-hidden="true">
          <Layer />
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
