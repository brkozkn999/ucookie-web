import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("switching", "en");

export default function Page() {
  return <Guide lang="en" page="switching" />;
}
