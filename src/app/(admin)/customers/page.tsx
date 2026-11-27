import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return <EmptyPage name="Customers" />;
}
