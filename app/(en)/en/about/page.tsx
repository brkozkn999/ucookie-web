import { About } from "@/components/pages/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("about", "en");

export default function Page() {
  return <About lang="en" />;
}
