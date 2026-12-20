"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import type { Content } from "@/lib/content.tr";
import { Bubble } from "./Icons";

const HUB = "https://cdnjs.cloudflare.com/ajax/libs/microsoft-signalr/8.0.7/signalr.min.js";
const CHAT = "https://production-backend.spinocial.com/js/chat.js?c=3c778ec2-2c3c-4f76-a785-0976605b14bf&wc=e8fb4e34-b0f8-40fb-930a-235f35bebd98";

const PATIENCE = 15000;

export const Chat = ({ text }: { text: Content["chat"] }) => {
  const [state, setState] = useState<"idle" | "busy" | "fail" | "open">("idle");
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (state !== "busy") return;
    const find = () => {
      const button = document.getElementById("uchat_myChatWidgetBtn");
      if (!button) return;
      watcher.disconnect();
      button.focus();
      button.click();
      setState("open");
    };
    const watcher = new MutationObserver(find);
    watcher.observe(document.body, { childList: true, subtree: true });
    find();
    const timer = setTimeout(() => setState("fail"), PATIENCE);
    return () => {
      watcher.disconnect();
      clearTimeout(timer);
    };
  }, [state]);

  const open = () => {
    setWanted(true);
    setState("busy");
  };

  return (
    <>
      {state !== "open" && (
        <div className="chat">
          <span className="chat-note" role="status">{state === "fail" ? text.fail : ""}</span>
          <button type="button" aria-label={state === "busy" ? text.busy : text.open} aria-busy={state === "busy"} disabled={state === "busy"} onClick={open}><Bubble /></button>
        </div>
      )}
      {wanted && <Script src={HUB} strategy="afterInteractive" onReady={() => setReady(true)} />}
      {ready && <Script src={CHAT} strategy="afterInteractive" />}
    </>
  );
};
