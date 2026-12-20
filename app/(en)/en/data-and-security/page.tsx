import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("data", "en");

export default function Page() {
  return <Guide lang="en" page="data" />;
}
