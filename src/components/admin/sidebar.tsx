"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, LogOut, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { adminNav, currentStaff } from "@/lib/admin-nav";
import { useNow } from "@/lib/use-now";

/** Time left until today's 3 pm next-day delivery cut-off. */
function CutOffCard() {
  const now = useNow();
  let left = "—";
  let progress = 0;
  if (now) {
    const cutoff = new Date(now);
    cutoff.setHours(15, 0, 0, 0);
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    const mins = Math.round((cutoff.getTime() - now.getTime()) / 60_000);
    left = mins > 0 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : "Closed";
    progress = Math.min(100, Math.max(0, ((now.getTime() - start.getTime()) / (cutoff.getTime() - start.getTime())) * 100));
  }

  return (
    <div className="flex flex-col gap-2.5 rounded-2xl border border-[#EADBB8] bg-[linear-gradient(150deg,#FBF5E8_0%,#F2E5C6_100%)] p-4">
      <span className="flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.6px] text-[#8A6A2C]">
        <Clock className="h-[15px] w-[15px]" aria-hidden />
        TODAY&apos;S CUT-OFF
      </span>
      <b className="text-[26px] font-bold tracking-[-0.01em] tabular-nums">{left}</b>
      <span className="text-[12.5px] leading-[1.45] text-[#6E5A33]">Orders paid before 3 pm are delivered tomorrow.</span>
      <span className="h-1.5 overflow-hidden rounded-full bg-[#8A6A2C]/15">
        <span className="block h-full rounded-full bg-[#C9A45C]" style={{ width: `${progress}%` }} />
      </span>
    </div>
  );
}

function StaffCard({ compact }: { compact: boolean }) {
  const avatar = (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-soft text-[13px] font-bold text-forest">
      {currentStaff.initials}
    </span>
  );
  if (compact) {
    return (
      <span title={`${currentStaff.name} · ${currentStaff.role}`} className="flex justify-center">
        {avatar}
      </span>
    );
  }
  return (
    <div className="flex items-center gap-2.5 p-2">
      {avatar}
      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <b className="truncate text-[13.5px]">{currentStaff.name}</b>
        <span className="truncate text-xs text-muted">{currentStaff.role}</span>
      </span>
      <Link href="/login" aria-label="Sign out" className="flex rounded-lg p-1.5 text-ink-soft hover:bg-surface hover:text-ink">
        <LogOut className="h-[17px] w-[17px]" aria-hidden />
      </Link>
    </div>
  );
}

export function Sidebar({
  collapsed,
  onToggle,
  onNavigate,
  mobile = false,
}: {
  collapsed: boolean;
  onToggle: () => void;
  /** Called after a link is chosen (closes the phone drawer). */
  onNavigate?: () => void;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const compact = collapsed && !mobile;

  return (
    <aside
      className={`flex h-svh flex-col gap-1 overflow-y-auto border-r border-line bg-white py-6 ${compact ? "w-[84px] items-center px-0" : "w-[260px] px-4"}`}
    >
      {compact ? (
        <>
          <Image src="/images/logo.png" alt="Chuan Hong Seng logo" width={34} height={34} />
          <div className="pb-3.5 pt-2.5">
            <button
              type="button"
              onClick={onToggle}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] text-ink-soft hover:bg-surface"
            >
              <PanelLeftOpen className="h-[18px] w-[18px]" aria-hidden />
            </button>
          </div>
        </>
      ) : (
        <div className="flex items-center gap-2 pb-[22px] pl-2">
          <Link href="/dashboard" onClick={onNavigate} className="flex min-w-0 flex-1 items-center gap-2.5">
            <Image src="/images/logo.png" alt="Chuan Hong Seng logo" width={34} height={34} />
            <span className="flex min-w-0 flex-col leading-[1.15]">
              <b className="truncate text-[15.5px] font-bold">Chuan Hong Seng</b>
              <span className="text-[11.5px] text-muted">Admin · Online store (B2C)</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onToggle}
            aria-label={mobile ? "Close menu" : "Collapse sidebar"}
            title={mobile ? "Close menu" : "Collapse sidebar"}
            className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] text-ink-soft hover:bg-surface"
          >
            {mobile ? <X className="h-[18px] w-[18px]" aria-hidden /> : <PanelLeftClose className="h-[18px] w-[18px]" aria-hidden />}
          </button>
        </div>
      )}

      <nav aria-label="Admin" className={`flex flex-col gap-1 ${compact ? "items-center" : ""}`}>
        {adminNav.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          const tone = active ? "bg-forest-soft font-semibold text-forest" : "font-medium text-ink-soft hover:bg-surface hover:text-ink";
          return compact ? (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              aria-current={active ? "page" : undefined}
              className={`relative flex h-[42px] w-[42px] items-center justify-center rounded-xl ${tone}`}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
              {badge != null && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-forest px-1 text-[10px] font-bold text-white">
                  {badge}
                </span>
              )}
            </Link>
          ) : (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex h-[42px] items-center gap-3 rounded-xl px-3 text-sm ${tone}`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
              <span className="truncate">{label}</span>
              {badge != null && (
                <span className="ml-auto inline-flex h-5 min-w-[22px] items-center justify-center rounded-full bg-[#ECEFEC] px-1.5 text-[11.5px] font-semibold text-ink-soft">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={`mt-auto flex flex-col gap-3.5 pt-6 ${compact ? "items-center" : ""}`}>
        {!compact && <CutOffCard />}
        <StaffCard compact={compact} />
      </div>
    </aside>
  );
}
