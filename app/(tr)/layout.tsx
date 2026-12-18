import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: "#ffbc58" };

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="tr">{children}</Document>;
}
