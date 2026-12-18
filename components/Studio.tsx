"use client";

import { useState, type CSSProperties } from "react";
import type { Content } from "@/lib/content.tr";
import { Check } from "./Icons";

const COLORS = ["#1c3f8f", "#1d5c46", "#a8232f", "#24130a"];
const THEMES = ["minimal", "round", "sharp", "dark"] as const;
const DEVICES = ["desktop", "mobile"] as const;

export const Studio = ({ text, colors }: { text: Content["studio"]["demo"]; colors: string[] }) => {
  const [title, setTitle] = useState(text.title);
  const [color, setColor] = useState(0);
  const [theme, setTheme] = useState<(typeof THEMES)[number]>("minimal");
  const [device, setDevice] = useState<(typeof DEVICES)[number]>("desktop");
  const [live, setLive] = useState(true);

  const change = (apply: () => void) => {
    apply();
    setLive(false);
  };

  return (
    <div className="panel" role="group" aria-label={text.label}>
      <div className="panel-bar">
        <p className="panel-name">{text.name}</p>
        <span className="panel-state" role="status" data-live={live}>{live ? text.live : text.draft}</span>
        <button className="panel-button" type="button" aria-disabled={live} onClick={() => setLive(true)}>
          {live && <Check />}
          {live ? text.published : text.publish}
        </button>
      </div>
      <div className="studio">
        <div className="studio-tools">
          <label className="tool">
            <span>{text.titleLabel}</span>
            <input className="panel-input" type="text" value={title} maxLength={36} autoComplete="off" onChange={(event) => change(() => setTitle(event.target.value))} />
          </label>
          <fieldset className="tool">
            <legend>{text.colorLabel}</legend>
            <div className="swatches">
              {COLORS.map((value, index) => (
                <label key={value} style={{ "--swatch": value } as CSSProperties}>
                  <input type="radio" name="studyo-renk" checked={index === color} onChange={() => change(() => setColor(index))} />
                  <span className="sr">{colors[index]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="tool">
            <legend>{text.themeLabel}</legend>
            <div className="choices">
              {THEMES.map((value) => (
                <label key={value}>
                  <input type="radio" name="studyo-tema" checked={value === theme} onChange={() => change(() => setTheme(value))} />
                  <span>{text.themes[value]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="tool">
            <legend>{text.deviceLabel}</legend>
            <div className="choices">
              {DEVICES.map((value) => (
                <label key={value}>
                  <input type="radio" name="studyo-cihaz" checked={value === device} onChange={() => setDevice(value)} />
                  <span>{text.devices[value]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="studio-stage" aria-hidden="true">
          <div className="site" key={device} data-device={device}>
            <div className="site-top"><i /><i /><i /></div>
            <div className="site-hero"><i /><i /><i /></div>
            <div className="site-cards"><i /><i /><i /></div>
            <div className="preview" data-theme={theme} style={{ "--brand": COLORS[color] } as CSSProperties}>
              <strong>{title.trim() || text.title}</strong>
              <p>{text.body}</p>
              <div>
                <span>{text.accept}</span>
                <span>{text.reject}</span>
                <span>{text.manage}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
