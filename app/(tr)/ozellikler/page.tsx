import { Features } from "@/components/pages/Features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("features", "tr");

export default function Page() {
  return <Features lang="tr" />;
}
