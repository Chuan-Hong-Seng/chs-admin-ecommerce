import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Promotions" };

export default function PromotionsPage() {
  return <EmptyPage name="Promotions" />;
}
