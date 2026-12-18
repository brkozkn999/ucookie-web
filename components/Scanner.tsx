"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { Content } from "@/lib/content.tr";
import { Down } from "./Icons";

const COOKIES = [
  { name: "_ga", owner: "Google Analytics", life: "2y", kind: 2 },
  { name: "_fbp", owner: "Meta", life: "3m", kind: 3 },
  { name: "session_id", owner: "", life: "session", kind: 0 },
  { name: "_gcl_au", owner: "Google Ads", life: "3m", kind: 3 },
  { name: "lang", owner: "", life: "1y", kind: 1 },
  { name: "cart_token", owner: "", life: "14d", kind: 0 },
  { name: "IDE", owner: "DoubleClick", life: "13m", kind: 3 },
] as const;

const EMPTY: number[] = COOKIES.map(() => -1);

export const Scanner = ({ text, kinds }: { text: Content["scan"]["demo"]; kinds: string[] }) => {
  const [sorted, setSorted] = useState(EMPTY);
  const [run, setRun] = useState(0);
  const [scanning, setScanning] = useState(false);
  const done = sorted.filter((kind) => kind >= 0).length;
  const all = done === COOKIES.length;
  const tally = [COOKIES.length, done, COOKIES.length - done];

  useEffect(() => {
    if (!scanning) return;
    const timer = setTimeout(() => setScanning(false), 900);
    return () => clearTimeout(timer);
  }, [scanning]);

  const act = () => {
    if (scanning) return;
    if (!all) {
      setSorted(sorted.map((kind, index) => (kind < 0 ? COOKIES[index].kind : kind)));
      return;
    }
    setSorted(EMPTY);
    setRun(run + 1);
    setScanning(true);
  };

  const turn = (index: number) => setSorted(sorted.map((kind, at) => (at === index ? (kind + 1) % kinds.length : kind)));

  return (
    <div className="panel" role="group" aria-label={text.label}>
      <div className="panel-bar">
        <p className="panel-name">{text.name}</p>
        <button className="panel-button" type="button" aria-disabled={scanning} onClick={act}>{scanning ? text.scanning : all ? text.again : text.sort}</button>
      </div>
      <dl className="tally" aria-live="polite">
        {text.tally.map((name, index) => (
          <div key={name}><dt>{name}</dt><dd>{tally[index]}</dd></div>
        ))}
      </dl>
      <table className="finds">
        <thead>
          <tr>{text.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody key={run} data-run={run > 0 ? true : undefined}>
          {COOKIES.map((cookie, index) => {
            const kind = sorted[index];
            const label = kind < 0 ? text.waiting : kinds[kind];
            return (
              <tr key={cookie.name} style={{ "--i": index } as CSSProperties}>
                <th scope="row">{cookie.name}</th>
                <td>{cookie.owner || text.own}</td>
                <td>{text.life[cookie.life]}</td>
                <td>
                  <button type="button" className="kind" data-kind={kind} aria-disabled={scanning} aria-label={`${cookie.name}: ${label}. ${text.change}`} onClick={() => !scanning && turn(index)}>
                    <span key={kind}>{label}</span>
                    <Down />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
