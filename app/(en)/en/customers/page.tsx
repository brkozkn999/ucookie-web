import { Customers } from "@/components/pages/Customers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("customers", "en");

export default function Page() {
  return <Customers lang="en" />;
}
