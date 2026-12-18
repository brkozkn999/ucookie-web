"use client";

import { useState } from "react";
import type { Content } from "@/lib/content.tr";
import { Check, Search } from "./Icons";

const ROWS = [
  { id: "v-15895", time: "16:47", place: "TR", source: 0, given: [0, 1, 2, 3] },
  { id: "v-159cc", time: "16:36", place: "TR", source: 1, given: [0, 2] },
  { id: "v-15b03", time: "16:25", place: "DE", source: 0, given: [0, 1, 2, 3] },
  { id: "v-15c3a", time: "16:14", place: "TR", source: 0, given: [0] },
  { id: "v-15d71", time: "16:03", place: "NL", source: 1, given: [0, 1, 2, 3] },
  { id: "v-15ea8", time: "15:52", place: "TR", source: 1, given: [0, 1] },
];

const state = (given: number[]) => (given.length === 4 ? 0 : given.length === 1 ? 2 : 1);

export const Records = ({ text, kinds }: { text: Content["records"]["demo"]; kinds: string[] }) => {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(ROWS[0].id);
  const key = query.trim().toLowerCase();
  const rows = ROWS.filter((item) => item.id.includes(key) || item.place.toLowerCase().startsWith(key));
  const row = rows.find((item) => item.id === picked) ?? rows[0];

  return (
    <div className="panel" role="group" aria-label={text.label}>
      <div className="panel-bar">
        <p className="panel-name">{text.name}</p>
        <label className="panel-search">
          <span className="sr">{text.search}</span>
          <Search />
          <input className="panel-input" type="search" value={query} placeholder={text.search} autoComplete="off" spellCheck={false} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="records">
        <div className="records-list">
          {rows.map((item) => (
            <button key={item.id} type="button" aria-pressed={item === row} onClick={() => setPicked(item.id)}>
              <span className="records-id">{item.id}</span>
              <span>{item.time}</span>
              <span>{item.place}</span>
              <span className="badge" data-state={state(item.given)}>{text.states[state(item.given)]}</span>
            </button>
          ))}
          {!row && <p className="records-none" role="status">{text.none}</p>}
        </div>
        {row && (
          <div className="receipt" key={row.id}>
            <p className="receipt-title">{text.receipt}</p>
            <dl>
              <div><dt>{text.fields.visitor}</dt><dd className="records-id">{row.id}</dd></div>
              <div><dt>{text.fields.time}</dt><dd>{text.day} {row.time}</dd></div>
              <div><dt>{text.fields.law}</dt><dd>{row.place === "TR" ? "KVKK" : "GDPR"}</dd></div>
              <div><dt>{text.fields.source}</dt><dd>{text.sources[row.source]}</dd></div>
              <div><dt>{text.fields.basis}</dt><dd>{text.basis}</dd></div>
            </dl>
            <ul>
              {kinds.map((kind, index) => {
                const given = row.given.includes(index);
                return (
                  <li key={kind} data-given={given}>
                    {given ? <Check /> : <i aria-hidden="true" />}
                    {kind}
                    <span className="sr">: {given ? text.given : text.refused}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
