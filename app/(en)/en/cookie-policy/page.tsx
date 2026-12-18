import { CookiePolicy } from "@/components/pages/CookiePolicy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("cookies", "en");

export default function Page() {
  return <CookiePolicy lang="en" />;
}
