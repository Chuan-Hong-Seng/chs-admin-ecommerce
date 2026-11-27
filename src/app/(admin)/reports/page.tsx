import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return <EmptyPage name="Reports" />;
}
