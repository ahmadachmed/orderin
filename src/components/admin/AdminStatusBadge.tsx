// Admin-scoped status badge (T4). Styled for light warm-stone editorial theme.
import type { OrderStatus } from "@/types/admin";

const STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800 border-amber-200",
  CONFIRMED: "bg-sky-100 text-sky-800 border-sky-200",
  BREWING: "bg-[#141413] text-[#FAF8F5] border-[#141413]",
  READY_FOR_PICKUP: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PICKED_UP: "bg-stone-200 text-stone-700 border-stone-300",
  CANCELLED: "bg-rose-100 text-rose-800 border-rose-200",
};

const LABELS: Record<OrderStatus, string> = {
  PENDING: "Menunggu Konfirmasi",
  CONFIRMED: "Dikonfirmasi",
  BREWING: "Diracik",
  READY_FOR_PICKUP: "Siap Diambil",
  PICKED_UP: "Selesai",
  CANCELLED: "Dibatalkan",
};

export default function AdminStatusBadge({
  status,
}: {
  status: OrderStatus;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
