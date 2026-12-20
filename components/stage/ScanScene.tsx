"use client";

import type { Content } from "@/lib/content.tr";
import type { Act } from "./kit/act";
import { Button } from "./kit/controls/Button";
import { Roll } from "./kit/motion/Roll";
import { Stage } from "./kit/stage";
import { Bar, Window } from "./kit/window";
import "./ScanScene.css";

type Scene = { busy: boolean; page: number; seen: number; sorted: number };

const COOKIES = [
  { name: "_ga", owner: "Google Analytics", life: "2y", kind: 2, early: false },
  { name: "session_id", owner: "", life: "session", kind: 0, early: false },
  { name: "_fbp", owner: "Meta", life: "3m", kind: 3, early: true },
  { name: "cart_token", owner: "", life: "14d", kind: 0, early: false },
  { name: "_gcl_au", owner: "Google Ads", life: "3m", kind: 3, early: false },
  { name: "lang", owner: "", life: "1y", kind: 1, early: false },
] as const;
const FOUND = [0, 2, 3, 4, 5, 6];
const WIDTHS = [30, 74, 38, 78, 58, 32];
const DONE: Scene = { busy: false, page: 5, seen: 6, sorted: 6 };

const script = async (act: Act<Scene>) => {
  await act.wait(900);
  await act.move("scan");
  await act.click("scan");
  act.put({ busy: true, page: 0, seen: 0, sorted: 0 });
  void act.move({ at: "scan", x: -0.5, y: 0.5 }, { duration: 700 });
  for (let page = 1; page < FOUND.length; page++) {
    await act.wait(page === 1 ? 800 : 620);
    act.put({ page, seen: FOUND[page] });
  }
  await act.wait(500);
  act.put({ busy: false });
  await act.wait(700);
  await act.move("sort");
  await act.click("sort");
  for (let sorted = 1; sorted <= COOKIES.length; sorted++) {
    act.put({ sorted });
    await act.wait(110);
  }
  await act.move({ at: "scan", x: -0.5, y: 0.5 }, { duration: 600 });
  await act.wait(2000);
};

type Props = { text: Content["scanner"]["full"]["scene"]; demo: Content["scan"]["demo"]; kinds: string[] };

export const ScanScene = ({ text, demo, kinds }: Props) => {
  return (
    <Stage<Scene>
      className="scene"
      width={580}
      height={478}
      compact={{ below: 520, width: 350, height: 478 }}
      initial={DONE}
      poster={DONE}
      script={script}
      cursor={{ at: { wide: { x: 400, y: 80 }, compact: { x: 190, y: 80 } } }}
      accent="#1d4ed8"
      greys="cool"
      fill
      unframed
    >
      {(scene) => (
        <Window title={demo.name} className="scene-window">
          <div className="scene-body">
            <div className="scene-head">
              <div>
                <div className="scene-site">ornekmagaza.com</div>
                <div className="scene-note"><Roll>{String(scene.page)}</Roll> {text.visited}</div>
              </div>
              <Button variant="primary" data-target="scan">{scene.busy ? demo.scanning : demo.again}</Button>
            </div>
            <div className="scene-pages">
              {text.pages.map((page, index) => (
                <span key={page} data-state={index < scene.page ? "done" : index === scene.page && scene.busy ? "now" : undefined}>{page}</span>
              ))}
            </div>
            <div className="scene-tools">
              <div><b><Roll>{String(scene.seen)}</Roll></b> {text.cookies}</div>
              <div><b><Roll>{String(scene.seen - scene.sorted)}</Roll></b> {text.waiting}</div>
              <Button data-target="sort">{demo.sort}</Button>
            </div>
            <div className="scene-row scene-row-head">{demo.columns.map((column) => <span key={column}>{column}</span>)}</div>
            {COOKIES.map((cookie, index) => {
              const kind = index < scene.sorted ? cookie.kind : -1;
              return (
                <div className="scene-row" key={cookie.name} data-ready={index < scene.seen || undefined}>
                  <span className="scene-name">
                    <span className="scene-real">{cookie.name}{cookie.early && <i>{text.early}</i>}</span>
                    <Bar w={WIDTHS[index]} h={8} r={4} tone={2} className="scene-bar" />
                  </span>
                  <span>
                    <span className="scene-real">{cookie.owner || demo.own}</span>
                    <Bar w={60} h={8} r={4} tone={2} className="scene-bar" />
                  </span>
                  <span>
                    <span className="scene-real">{demo.life[cookie.life]}</span>
                    <Bar w={34} h={8} r={4} tone={2} className="scene-bar" />
                  </span>
                  <span>
                    <span className="scene-real scene-kind" data-kind={kind}><Roll variant="fade">{kind < 0 ? demo.waiting : kinds[kind]}</Roll></span>
                    <Bar w={72} h={20} r={6} tone={2} className="scene-bar" />
                  </span>
                </div>
              );
            })}
          </div>
        </Window>
      )}
    </Stage>
  );
};
