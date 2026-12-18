import { Contact } from "@/components/pages/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact", "en");

export default function Page() {
  return <Contact lang="en" />;
}
