import type { Metadata } from "next";
import { EmptyPage } from "@/components/admin/empty-page";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return <EmptyPage name="Settings" />;
}
