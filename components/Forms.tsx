"use client";

import { useState, type CSSProperties } from "react";
import type { Content } from "@/lib/content.tr";

const COLORS = ["#24130a", "#1c3f8f", "#1d5c46", "#a8232f"];

const Sample = ({ shape, text, name, about, first }: { shape: "box" | "bar"; text: Content["forms"]; name: string; about: string; first: number }) => {
  const [color, setColor] = useState(first);
  return (
    <article className="form">
      <div className="form-stage" data-shape={shape} style={{ "--brand": COLORS[color] } as CSSProperties} aria-hidden="true">
        <img src={shape === "box" ? "/hero/kurabiye-960.avif" : "/hero/yigin-960.avif"} alt="" loading="lazy" decoding="async" />
        <div className="sample">
          <div>
            <strong>{text.banner.title}</strong>
            <p>{text.banner.text}</p>
          </div>
          <div className="sample-buttons">
            <span>{text.banner.accept}</span>
            <span>{text.banner.reject}</span>
            <span>{text.banner.manage}</span>
          </div>
        </div>
      </div>
      <div className="form-info">
        <h3>{name}</h3>
        <fieldset className="swatches">
          <legend className="sr">{text.swatch}: {name}</legend>
          {COLORS.map((value, index) => (
            <label key={value} style={{ "--swatch": value } as CSSProperties}>
              <input type="radio" name={`renk-${shape}`} checked={index === color} onChange={() => setColor(index)} />
              <span className="sr">{text.colors[index]}</span>
            </label>
          ))}
        </fieldset>
        <p>{about}</p>
      </div>
    </article>
  );
};

export const Forms = ({ text }: { text: Content["forms"] }) => (
  <div className="forms">
    <Sample shape="box" text={text} name={text.box.name} about={text.box.text} first={0} />
    <Sample shape="bar" text={text} name={text.bar.name} about={text.bar.text} first={1} />
  </div>
);
