import { ViewTransition, type ReactNode } from "react";

export const PageMotion = ({ children }: { children: ReactNode }) => (
  <ViewTransition enter="page" exit="page" default="none">
    <main id="icerik">{children}</main>
  </ViewTransition>
);
