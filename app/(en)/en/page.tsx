import { Home } from "@/components/pages/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("home", "en");

export default function Page() {
  return <Home lang="en" />;
}
