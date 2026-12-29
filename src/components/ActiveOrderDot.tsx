"use client";

import { useEffect, useState } from "react";

interface StoredOrder {
  orderId: string;
  slug: string;
  createdAt?: number;
}

const STORAGE_KEY = "headwaybrew_orders";
const TERMINAL_STATUSES = new Set(["PICKED_UP", "CANCELLED"]);

/**
 * ActiveOrderDot — pulsing notification dot shown on "Riwayat Pesanan" buttons
 * when the customer has at least one non-terminal order in localStorage.
 */
export default function ActiveOrderDot({
  tenantSlug,
  className = "",
  position = "inline",
}: {
  tenantSlug: string;
  className?: string;
  position?: "inline" | "corner";
}) {
  const [hasActive, setHasActive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const orders: Record<string, StoredOrder> = JSON.parse(raw);
      const candidates = Object.values(orders)
        .filter((o) => o.slug === tenantSlug)
        .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
      if (candidates.length === 0) return;

      (async () => {
        for (const candidate of candidates) {
          if (cancelled) return;
          let status: string | null = null;
          try {
            const res = await fetch(`/api/order/${candidate.orderId}`, {
              cache: "no-store",
            });
            const data = res.ok ? await res.json() : null;
            status = data?.status ?? null;
          } catch {
            /* network hiccup — treat as active */
          }
          if (cancelled) return;
          if (!status || !TERMINAL_STATUSES.has(status)) {
            setHasActive(true);
            return;
          }
        }
      })();
    } catch {
      /* ignore */
    }
    return () => {
      cancelled = true;
    };
  }, [tenantSlug]);

  if (!hasActive) return null;

  return (
    <span
      aria-label="Ada pesanan aktif"
      className={`${position === "corner" ? "absolute" : "relative"} inline-flex h-2.5 w-2.5 shrink-0 ${className}`}
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#91C668] opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#91C668]" />
    </span>
  );
}
