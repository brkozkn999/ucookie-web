"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const HUB = "https://cdnjs.cloudflare.com/ajax/libs/microsoft-signalr/8.0.7/signalr.min.js";
const CHAT = "https://production-backend.spinocial.com/js/chat.js?c=3c778ec2-2c3c-4f76-a785-0976605b14bf&wc=e8fb4e34-b0f8-40fb-930a-235f35bebd98";

const SIGNS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"];
const PATIENCE = 5000;

export const Chat = () => {
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const want = () => setWanted(true);
    const timer = setTimeout(want, PATIENCE);
    SIGNS.forEach((sign) => addEventListener(sign, want, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      SIGNS.forEach((sign) => removeEventListener(sign, want));
    };
  }, []);

  if (!wanted) return null;
  return (
    <>
      <Script src={HUB} strategy="lazyOnload" onReady={() => setReady(true)} />
      {ready && <Script src={CHAT} strategy="lazyOnload" />}
    </>
  );
};
