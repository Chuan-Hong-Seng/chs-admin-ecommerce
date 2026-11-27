import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return <EmptyPage name="Orders" />;
}
