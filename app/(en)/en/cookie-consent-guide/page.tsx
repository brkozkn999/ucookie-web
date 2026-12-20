import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("guide", "en");

export default function Page() {
  return <Guide lang="en" />;
}
