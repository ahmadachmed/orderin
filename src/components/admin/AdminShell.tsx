"use client";

import { useState } from "react";
import Sidebar from "@/components/admin/Sidebar";
import OpenToggle from "@/components/admin/OpenToggle";

export default function AdminShell({
  initialShopName,
  children,
}: {
  initialShopName: string;
  children: React.ReactNode;
}) {
  const [shopName, setShopName] = useState(initialShopName);

  return (
    <div className="admin-editorial-theme min-h-screen bg-white text-zinc-900">
      <Sidebar />
      <main className="ml-60 min-h-screen">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <h1 className="text-[15px] font-semibold tracking-tight text-zinc-900">
              {shopName || "HeadwayBrew"}
            </h1>
          </div>
          <OpenToggle onLoaded={(settings) => setShopName(settings.name)} />
        </header>
        {children}
      </main>
    </div>
  );
}
