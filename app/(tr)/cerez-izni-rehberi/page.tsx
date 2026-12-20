import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("guide", "tr");

export default function Page() {
  return <Guide lang="tr" />;
}
