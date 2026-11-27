import {
  ChartColumn,
  ClipboardList,
  LayoutDashboard,
  Package,
  Settings,
  ShieldCheck,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Dummy count until orders come from the API. */
  badge?: number;
};

// Sidebar menu, in the order of the design.
export const adminNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/orders", label: "Orders", icon: ClipboardList, badge: 14 },
  { href: "/products", label: "Products", icon: Package },
  { href: "/promotions", label: "Promotions", icon: Tag },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/reports", label: "Reports", icon: ChartColumn },
  { href: "/staff", label: "Staff and roles", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings },
];

// Placeholder signed-in user until staff auth is connected.
export const currentStaff = {
  name: "Mei Ling Tan",
  firstName: "Mei Ling",
  initials: "MT",
  role: "Operations admin",
};

export const storeUrl = process.env.NEXT_PUBLIC_STORE_URL ?? "http://localhost:3000";
