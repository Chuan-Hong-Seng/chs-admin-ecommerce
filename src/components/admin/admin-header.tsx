"use client";

import { usePathname } from "next/navigation";
import { Bell, ExternalLink, Menu, Search } from "lucide-react";
import { adminNav, currentStaff, storeUrl } from "@/lib/admin-nav";
import { useNow } from "@/lib/use-now";

const card = "bg-white shadow-[0_1px_2px_rgba(30,36,32,.04),0_6px_24px_rgba(30,36,32,.05)]";

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function AdminHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  const pathname = usePathname();
  const now = useNow();
  const page = adminNav.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`));
  const isDashboard = page?.href === "/dashboard";

  const date = now
    ? now.toLocaleDateString("en-SG", { weekday: "long", day: "numeric", month: "long" })
    : null;
  const title = isDashboard
    ? `${now ? greeting(now.getHours()) : "Welcome"}, ${currentStaff.firstName}`
    : (page?.label ?? "Admin");

  return (
    <header className="flex items-center gap-3 md:gap-3.5">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open menu"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-soft lg:hidden ${card}`}
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-xs text-muted md:text-[13.5px]">{date ? `${date} · Online store` : "Online store"}</span>
        <h1 className="truncate text-xl font-bold tracking-[-0.02em] sm:text-2xl md:text-[28px]">{title}</h1>
      </span>

      <div className="flex shrink-0 items-center gap-2 md:gap-3">
        {/* Dummy until admin search is built. */}
        <form role="search" onSubmit={(e) => e.preventDefault()} className="hidden md:block">
          <label className={`flex h-11 w-[320px] items-center gap-2.5 rounded-xl px-3.5 focus-within:ring-2 focus-within:ring-forest/20 ${card}`}>
            <Search className="h-[17px] w-[17px] shrink-0 text-muted" aria-hidden />
            <input
              type="search"
              name="q"
              aria-label="Search orders, customers, products"
              placeholder="Search orders, customers, products"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </label>
        </form>

        <button
          type="button"
          aria-label="Notifications (new)"
          className={`relative flex h-11 w-11 items-center justify-center rounded-xl text-ink-soft hover:text-ink ${card}`}
        >
          <Bell className="h-[18px] w-[18px]" aria-hidden />
          <span className="absolute right-[11px] top-2.5 h-2 w-2 rounded-full border-2 border-white bg-danger" />
        </button>

        <a
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-forest px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(31,92,70,.25)] hover:bg-forest-deep"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">View store</span>
        </a>
      </div>
    </header>
  );
}
