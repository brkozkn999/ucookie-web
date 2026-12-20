import { Guide } from "@/components/pages/Guide";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("shop", "tr");

export default function Page() {
  return <Guide lang="tr" page="shop" />;
}
