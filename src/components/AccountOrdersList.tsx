"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import OrderStatusBadge from "@/components/OrderStatusBadge";
import type { OrderStatus } from "@/types";

interface OrderSummary {
  orderId: string;
  status: string;
  createdAt: string;
  itemCount: number;
  summary: string;
}

const COMPLETED_STATUSES = ["PICKED_UP", "CANCELLED"];

export default function AccountOrdersList({ tenantSlug }: { tenantSlug: string }) {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/customer/orders")
      .then((r) => r.json())
      .then((data) => setOrders(Array.isArray(data) ? data : data.ok !== false ? data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="rounded-[20px] border border-[#2A3530] bg-[#19201D] p-6 text-center text-xs text-[#8E9B94]">
        Memuat riwayat pesanan…
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[20px] border border-[#2A3530] bg-[#19201D] p-6 text-center">
        <p className="text-sm font-bold text-[#F7F7F5]">Belum ada pesanan</p>
        <p className="text-xs text-[#8E9B94]">
          Pesanan yang kamu buat akan muncul di sini.
        </p>
        <Link
          href={`/${tenantSlug}/order`}
          className="mt-1 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#0E1311]"
        >
          Pesan Sekarang
        </Link>
      </div>
    );
  }

  const active = orders.filter((o) => !COMPLETED_STATUSES.includes(o.status));
  const completed = orders.filter((o) => COMPLETED_STATUSES.includes(o.status));

  return (
    <div className="space-y-5">
      {active.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="relative inline-flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#91C668] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#91C668]" />
            </span>
            <h2 className="font-display text-lg tracking-tight text-[#F7F7F5]">
              Pesanan Aktif
            </h2>
          </div>

          {active.map((o) => (
            <div
              key={o.orderId}
              className="rounded-[20px] border border-[#91C668]/35 bg-[#19201D] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tabular-nums text-[#91C668]">
                  #{o.orderId.slice(0, 8).toUpperCase()}
                </span>
                <OrderStatusBadge status={o.status as OrderStatus} />
              </div>
              <p className="mt-2 text-sm font-bold text-[#F7F7F5]">{o.summary}</p>
              <p className="mt-1 text-xs text-[#8E9B94]">
                {new Date(o.createdAt).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
                {" · "}
                {o.itemCount} item
              </p>
              <Link
                href={`/${tenantSlug}/order/${o.orderId}`}
                className="mt-3 flex w-full items-center justify-center rounded-full bg-white py-2.5 text-xs font-extrabold text-[#0E1311]"
              >
                Lihat Status →
              </Link>
            </div>
          ))}
        </section>
      )}

      {completed.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="font-display text-lg tracking-tight text-[#8E9B94]">
            Pesanan Selesai
          </h2>
          {completed.map((o) => (
            <div
              key={o.orderId}
              className="rounded-[20px] border border-[#2A3530] bg-[#19201D] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tabular-nums text-[#8E9B94]">
                  #{o.orderId.slice(0, 8).toUpperCase()}
                </span>
                <OrderStatusBadge status={o.status as OrderStatus} />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F7F7F5]">{o.summary}</p>
              <p className="mt-1 text-xs text-[#8E9B94]">
                {new Date(o.createdAt).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
                {" · "}
                {o.itemCount} item
              </p>
              <div className="mt-3 flex gap-2">
                <Link
                  href={`/${tenantSlug}/order/${o.orderId}`}
                  className="flex flex-1 items-center justify-center rounded-full border border-[#2A3530] bg-[#212A26] py-2.5 text-xs font-bold text-[#F7F7F5]"
                >
                  Detail
                </Link>
                <Link
                  href={`/${tenantSlug}/order`}
                  className="flex flex-1 items-center justify-center rounded-full bg-white py-2.5 text-xs font-extrabold text-[#0E1311]"
                >
                  Pesan Lagi
                </Link>
              </div>
            </div>
          ))}
        </section>
      )}

    </div>
  );
}
