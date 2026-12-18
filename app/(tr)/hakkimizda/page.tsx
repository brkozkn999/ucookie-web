import { About } from "@/components/pages/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("about", "tr");

export default function Page() {
  return <About lang="tr" />;
}
