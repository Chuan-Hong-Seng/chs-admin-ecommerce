import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return <EmptyPage name="Dashboard" />;
}
