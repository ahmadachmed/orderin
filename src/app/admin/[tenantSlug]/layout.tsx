"use client";

// Shared admin layout styled after app.userjot.com (crisp white & neutral gray).

import { useState } from "react";
import { useParams, usePathname } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import OpenToggle from "@/components/admin/OpenToggle";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams<{ tenantSlug: string }>();
  const tenantSlug = params.tenantSlug;
  const pathname = usePathname();
  const [shopName, setShopName] = useState("");

  if (pathname.endsWith("/login")) {
    return (
      <div className="admin-editorial-theme min-h-screen bg-white text-zinc-900">
        {children}
      </div>
    );
  }

  return (
    <div className="admin-editorial-theme min-h-screen bg-white text-zinc-900">
      <Sidebar tenantSlug={tenantSlug} />
      <main className="ml-60 min-h-screen">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <h1 className="text-[15px] font-semibold tracking-tight text-zinc-900">
              {shopName || "HeadwayBrew"}
            </h1>
            <span className="hidden rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-500 sm:inline-block">
              /{tenantSlug}
            </span>
          </div>
          <OpenToggle onLoaded={(settings) => setShopName(settings.name)} />
        </header>
        {children}
      </main>
    </div>
  );
}
