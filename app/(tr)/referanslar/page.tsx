import { Customers } from "@/components/pages/Customers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("customers", "tr");

export default function Page() {
  return <Customers lang="tr" />;
}
