import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return <EmptyPage name="Products" />;
}
