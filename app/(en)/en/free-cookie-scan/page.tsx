import { Scan } from "@/components/pages/Scan";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("scan", "en");

export default function Page() {
  return <Scan lang="en" />;
}
