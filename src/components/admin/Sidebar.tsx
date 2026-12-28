"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  UtensilsCrossed,
} from "lucide-react";
import { adminLogout } from "@/lib/admin-api";

interface SidebarProps {
  tenantSlug: string;
}

const NAV_ITEMS = [
  { href: (slug: string) => `/admin/${slug}`, label: "Dasbor", icon: LayoutDashboard },
  { href: (slug: string) => `/admin/${slug}/menu`, label: "Menu", icon: UtensilsCrossed },
  { href: (slug: string) => `/admin/${slug}/sprints`, label: "Riwayat", icon: History },
  { href: (slug: string) => `/admin/${slug}/settings`, label: "Pengaturan", icon: Settings },
] as const;

export default function Sidebar({ tenantSlug }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await adminLogout();
    router.push("/");
    router.refresh();
  }

  const dashboardHref = `/admin/${tenantSlug}`;

  const isActive = (href: string) =>
    pathname === href ||
    (href !== dashboardHref && pathname.startsWith(`${href}/`));

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-60 flex-col border-r border-zinc-200 bg-[#F9F9FB]">
      <div className="flex items-center gap-2.5 px-5 py-4">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-[11px] font-extrabold tracking-tight text-white">
          hb<span className="text-amber-400">.</span>
        </span>
        <div>
          <p className="text-sm font-semibold tracking-tight text-zinc-900">HeadwayBrew</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3 py-2" aria-label="Navigasi admin">
        <p className="px-3 pb-1.5 text-[11px] font-medium text-zinc-400">Workspace</p>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const target = href(tenantSlug);
          const active = isActive(target);
          return (
            <a
              key={target}
              href={target}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                active
                  ? "bg-zinc-200/75 font-semibold text-zinc-900"
                  : "font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              }`}
            >
              <Icon className="h-4 w-4 text-zinc-500" />
              {label}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-zinc-200 p-3">
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-rose-600 transition-colors hover:bg-rose-50"
        >
          <LogOut className="h-4 w-4" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
