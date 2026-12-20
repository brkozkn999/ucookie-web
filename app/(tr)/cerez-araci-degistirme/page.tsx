import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("switching", "tr");

export default function Page() {
  return <Guide lang="tr" page="switching" />;
}
