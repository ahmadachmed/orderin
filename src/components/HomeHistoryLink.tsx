"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ActiveOrderDot from "@/components/ActiveOrderDot";
import {
  fetchGuestOrdersWithStatus,
  TERMINAL_ORDER_STATUSES,
} from "@/lib/guest-orders";

export default function HomeHistoryLink({
  tenantSlug,
  isLoggedIn,
}: {
  tenantSlug: string;
  isLoggedIn: boolean;
}) {
  const [guestActiveOrderId, setGuestActiveOrderId] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (isLoggedIn) return;
    let cancelled = false;
    fetchGuestOrdersWithStatus(tenantSlug).then((list) => {
      if (cancelled) return;
      const active = list.find(
        (o) => !o.status || !TERMINAL_ORDER_STATUSES.has(o.status)
      );
      if (active) setGuestActiveOrderId(active.orderId);
      else if (list[0]) setGuestActiveOrderId(list[0].orderId);
    });
    return () => {
      cancelled = true;
    };
  }, [tenantSlug, isLoggedIn]);

  const href =
    !isLoggedIn && guestActiveOrderId
      ? `/${tenantSlug}/order/${guestActiveOrderId}`
      : `/${tenantSlug}/account/orders`;

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 font-semibold text-[#F7F7F5] hover:underline"
    >
      <span>Riwayat Pesanan</span>
      <ActiveOrderDot tenantSlug={tenantSlug} />
    </Link>
  );
}
