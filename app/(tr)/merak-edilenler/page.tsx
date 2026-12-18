import { Questions } from "@/components/pages/Questions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("faq", "tr");

export default function Page() {
  return <Questions lang="tr" />;
}
