import { Features } from "@/components/pages/Features";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("features", "en");

export default function Page() {
  return <Features lang="en" />;
}
