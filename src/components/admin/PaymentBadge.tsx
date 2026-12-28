// Payment badge for order cards (admin dashboard).
import type { PaymentStatus } from "@/types/admin";

export default function PaymentBadge({
  paymentStatus,
}: {
  paymentStatus: PaymentStatus;
}) {
  const paid = paymentStatus === "PAID";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
        paid
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-amber-200 bg-amber-50 text-amber-800"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          paid ? "bg-emerald-600" : "bg-amber-500"
        }`}
        aria-hidden="true"
      />
      {paid ? "Paid" : "Unpaid"}
    </span>
  );
}
