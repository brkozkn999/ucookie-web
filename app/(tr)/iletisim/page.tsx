import { Contact } from "@/components/pages/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact", "tr");

export default function Page() {
  return <Contact lang="tr" />;
}
