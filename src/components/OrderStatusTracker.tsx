"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { OrderStatusView, PaymentMethod } from "@/types";
import { formatRupiah, formatDuration } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";
import CreateAccountBanner from "@/components/CreateAccountBanner";

interface OrderStatusTrackerProps {
  initial: OrderStatusView;
}

const TERMINAL_STATUSES = new Set(["PICKED_UP", "CANCELLED"]);
const POLL_INTERVAL_MS = 5000;

/**
 * OrderStatusTracker — live order status page (PLAN §3.2 / issue #4).
 * Polls GET /api/order/[orderId] (T2) every 5s, shows ETA, payment details
 * (QRIS / bank transfer + total), and the "I have paid" button for transfers.
 */
export default function OrderStatusTracker({ initial }: OrderStatusTrackerProps) {
  const [order, setOrder] = useState<OrderStatusView>(initial);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [markingPaid, setMarkingPaid] = useState(false);
  // Issue #224: authoritative claim flag comes from the server
  // (paymentClaimedAt), NOT from customerTransferNote — an empty-note claim
  // persists the note as null, which used to resurrect the button after a
  // refresh. Poll merges keep it in sync so a claim made anywhere (this tab,
  // another device, a reload) hides the button.
  const [claimed, setClaimed] = useState(() => Boolean(initial.paymentClaimedAt));
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [ratingBusy, setRatingBusy] = useState<string | null>(null);

  function copyValue(val: string, label: string) {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedMsg(label);
    setTimeout(() => setCopiedMsg(null), 2000);
  }

  async function submitRating(menuItemId: string, stars: number) {
    setRatingBusy(menuItemId);
    try {
      const res = await fetch(`/api/order/${order.orderId}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ menuItemId, rating: stars }),
      });
      if (res.ok) {
        setRatings((prev) => ({ ...prev, [menuItemId]: stars }));
      }
    } finally {
      setRatingBusy(null);
    }
  }

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/order/${order.orderId}`, { cache: "no-store" });
        if (!res.ok) return; // keep last known state on transient errors
        const data = await res.json();
        if (!cancelled && data?.orderId) {
          setOrder((prev) => ({ ...prev, ...data }));
          // Issue #224: server is ground truth for the claim flag — a claim
          // made elsewhere (or a reload) must hide the button on this tab too.
          if (data.paymentClaimedAt) setClaimed(true);
          if (TERMINAL_STATUSES.has(data.status)) {
            clearInterval(timer);
          }
        }
      } catch {
        // network hiccup — next tick retries
      }
    };

    const timer = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order.orderId]);

  const selectMethod = async (method: PaymentMethod) => {
    setError(null);
    try {
      const res = await fetch(`/api/order/${order.orderId}/payment`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethod: method }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal memilih metode pembayaran");
      setOrder((prev) => ({ ...prev, paymentMethod: method }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan");
    }
  };

  const markPaid = async () => {
    setMarkingPaid(true);
    setError(null);
    try {
      const res = await fetch(`/api/order/${order.orderId}/payment`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethod: "bank_transfer",
          // Issue #210: always send the key (empty string allowed) so the
          // server can distinguish an "I have paid" claim from a plain
          // method selection and audit every claim.
          customerTransferNote: note.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal menandai sudah bayar");
      setOrder((prev) => ({ ...prev, ...data, paymentMethod: "bank_transfer" }));
      setClaimed(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan");
    } finally {
      setMarkingPaid(false);
    }
  };

  const t = order.tenant;
  const hasQris = Boolean(t?.qrisCode || t?.qrisImageUrl);
  const hasBank = Boolean(t?.bankAccountNumber && t?.bankName);
  const paid = order.paymentStatus === "PAID";

  const statusHeadline: Record<string, string> = {
    PENDING: "Menunggu Konfirmasi",
    CONFIRMED: "Pesanan Dikonfirmasi",
    BREWING: "Sedang Diracik Barista",
    READY_FOR_PICKUP: "Siap Diambil!",
    PICKED_UP: "Pesanan Selesai",
    CANCELLED: "Pesanan Dibatalkan",
  };
  const stepIndex: Record<string, number> = {
    PENDING: 1,
    CONFIRMED: 2,
    BREWING: 3,
    READY_FOR_PICKUP: 4,
    PICKED_UP: 4,
    CANCELLED: 0,
  };
  const activeStep = stepIndex[order.status] ?? 1;

  return (
    <div className="space-y-3.5">
      {/* Status Hero */}
      <div className="rounded-[22px] border border-[#2A3530] bg-[#19201D] p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold text-[#8E9B94]">
              {t?.name} · #{order.orderId.slice(0, 8).toUpperCase()}
            </p>
            <h2 className="font-display mt-0.5 text-2xl tracking-tight text-[#F7F7F5]">
              {statusHeadline[order.status] ?? "Status Pesanan"}
            </h2>
          </div>
          {order.queuePosition != null && !TERMINAL_STATUSES.has(order.status) ? (
            <span className="shrink-0 rounded-full bg-[#FAD049]/15 px-3 py-1 text-[11px] font-extrabold text-[#FAD049]">
              Antrean #{order.queuePosition}
              {order.etaSeconds != null && order.status !== "READY_FOR_PICKUP"
                ? ` · ${formatDuration(order.etaSeconds)}`
                : ""}
            </span>
          ) : (
            <OrderStatusBadge status={order.status} />
          )}
        </div>

        {/* 4-Step Visual Progress */}
        {order.status !== "CANCELLED" && (
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {["Menunggu", "Konfirmasi", "Diracik", "Siap"].map((label, idx) => {
              const done = idx < activeStep;
              const isCurrent =
                idx === activeStep - 1 && !TERMINAL_STATUSES.has(order.status);
              return (
                <div key={label} className="text-center">
                  <div
                    className={`mb-1.5 h-1.5 w-full rounded-full transition-all duration-500 ${
                      done
                        ? isCurrent
                          ? "animate-pulse bg-[#91C668]"
                          : "bg-[#91C668]"
                        : "bg-[#212A26]"
                    }`}
                  />
                  <span
                    className={`text-[10px] transition-colors ${
                      done ? "font-bold text-[#F7F7F5]" : "text-[#8E9B94]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Boarding-Pass Pickup Ticket */}
        {order.pickupCode && order.status === "READY_FOR_PICKUP" && (
          <div className="mt-4 rounded-[20px] bg-[#91C668] p-4 text-center text-[#0E1311]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider">
              Tunjukkan PIN ke Barista
            </p>
            <p className="font-display my-1 text-4xl tracking-[0.25em] tabular-nums">
              {order.pickupCode}
            </p>
            <p className="text-xs font-semibold">
              Pesanan siap diambil di meja pickup {t?.name}
            </p>
          </div>
        )}
      </div>

      {/* T17-7: "Buat akun" banner — guest (customerPhone present) + active order */}
      {order.customerPhone && !TERMINAL_STATUSES.has(order.status) ? (
        <CreateAccountBanner
          tenantSlug={order.tenant.slug}
          customerName={order.customerName}
          customerPhone={order.customerPhone}
          orderId={order.orderId}
        />
      ) : null}

      {/* Items + total */}
      <div className="rounded-[22px] border border-[#2A3530] bg-[#19201D] p-4">
        <h2 className="font-display mb-2 text-base tracking-tight text-[#F7F7F5]">
          Rincian Pesanan
        </h2>
        <ul className="divide-y divide-[#2A3530]">
          {order.items.map((it, i) => {
            const optText = it.options
              ? [it.options.size, it.options.sugar].filter(Boolean).join(" · ")
              : "";
            return (
              <li key={i} className="flex items-baseline justify-between gap-2 py-2 text-xs">
                <div className="min-w-0">
                  <span className="text-[#8E9B94]">
                    <span className="font-bold text-[#F7F7F5]">{it.quantity}×</span> {it.name}
                  </span>
                  {optText && (
                    <p className="text-[11px] font-semibold text-[#91C668]">{optText}</p>
                  )}
                </div>
                <span className="shrink-0 tabular-nums text-[#F7F7F5]">
                  {formatRupiah(it.unitPrice * it.quantity)}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex items-baseline justify-between border-t border-[#2A3530] pt-3">
          <span className="text-xs font-bold text-[#F7F7F5]">Total</span>
          <span className="text-base font-extrabold text-[#91C668] tabular-nums">
            {formatRupiah(order.total)}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-[#8E9B94]">Atas nama: {order.customerName}</p>
      </div>

      {/* Payment */}
      <div className="rounded-[22px] border border-[#2A3530] bg-[#19201D] p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base tracking-tight text-[#F7F7F5]">
            Pembayaran
          </h2>
          {paid ? (
            <span className="rounded-full bg-[#91C668]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#91C668]">
              Lunas ✓
            </span>
          ) : (
            <span className="rounded-full bg-[#FAD049]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#FAD049]">
              Belum Dibayar
            </span>
          )}
        </div>

        {paid ? (
          <div className="mt-3 rounded-2xl bg-[#91C668]/15 px-4 py-3 text-xs font-semibold text-[#91C668]">
            ✓ Pembayaran diterima — terima kasih!
          </div>
        ) : order.status === "CANCELLED" ? (
          <p className="mt-3 text-xs text-[#8E9B94]">
            Pesanan dibatalkan — tidak perlu membayar.
          </p>
        ) : (
          <>
            {!hasQris && !hasBank ? (
              <p className="mt-3 rounded-2xl bg-[#212A26] px-4 py-3 text-xs text-[#8E9B94]">
                Pembayaran akan diarahkan oleh kasir saat pengambilan.
              </p>
            ) : (
              <>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {hasQris ? (
                    <button
                      type="button"
                      onClick={() => selectMethod("qris")}
                      className={`rounded-full border px-3 py-2 text-xs font-bold transition ${
                        order.paymentMethod === "qris"
                          ? "border-[#91C668] bg-[#91C668] text-[#0E1311]"
                          : "border-[#2A3530] bg-[#212A26] text-[#F7F7F5]"
                      }`}
                    >
                      QRIS
                    </button>
                  ) : null}
                  {hasBank ? (
                    <button
                      type="button"
                      onClick={() => selectMethod("bank_transfer")}
                      className={`rounded-full border px-3 py-2 text-xs font-bold transition ${
                        order.paymentMethod === "bank_transfer"
                          ? "border-[#91C668] bg-[#91C668] text-[#0E1311]"
                          : "border-[#2A3530] bg-[#212A26] text-[#F7F7F5]"
                      }`}
                    >
                      Transfer Bank
                    </button>
                  ) : null}
                </div>

                {order.paymentMethod === "qris" && (
                  <div className="mt-3 rounded-2xl bg-[#212A26] p-4 text-xs text-[#F7F7F5]">
                    {t?.qrisImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.qrisImageUrl}
                        alt="QRIS"
                        className="mx-auto mb-2 h-40 w-40 rounded-xl bg-white object-contain p-1"
                      />
                    ) : (
                      <p className="font-mono text-xs break-all">{t?.qrisCode}</p>
                    )}
                    <p className="mt-2 text-center text-[11px] text-[#8E9B94]">
                      Scan QRIS senilai{" "}
                      <b className="text-[#F7F7F5]">{formatRupiah(order.total)}</b> — kasir
                      akan mengonfirmasi setelah pembayaran masuk.
                    </p>
                  </div>
                )}

                {order.paymentMethod === "bank_transfer" && (
                  <div className="mt-3 space-y-3">
                    <div className="space-y-2 rounded-2xl bg-[#212A26] p-3.5 text-xs text-[#F7F7F5]">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-[#8E9B94]">{t?.bankName}</p>
                          <p className="font-mono text-sm font-extrabold tracking-wide">
                            {t?.bankAccountNumber}
                          </p>
                        </div>
                        {t?.bankAccountNumber && (
                          <button
                            type="button"
                            onClick={() => copyValue(t.bankAccountNumber!, "No. rekening disalin")}
                            className="rounded-full border border-[#2A3530] bg-[#19201D] px-3 py-1.5 text-[11px] font-bold hover:border-[#91C668]"
                          >
                            Salin Rek
                          </button>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#2A3530] pt-2">
                        <p className="text-[11px] text-[#8E9B94]">
                          Nominal:{" "}
                          <b className="text-[#91C668]">{formatRupiah(order.total)}</b>
                        </p>
                        <button
                          type="button"
                          onClick={() => copyValue(String(order.total), "Nominal disalin")}
                          className="rounded-full border border-[#2A3530] bg-[#19201D] px-3 py-1.5 text-[11px] font-bold hover:border-[#91C668]"
                        >
                          Salin Nominal
                        </button>
                      </div>
                      {copiedMsg && (
                        <p className="text-[11px] font-bold text-[#91C668]">✓ {copiedMsg}</p>
                      )}
                    </div>

                    {claimed ? (
                      <div className="rounded-2xl border border-[#2A3530] bg-[#0E1311] p-3">
                        {order.customerTransferNote ? (
                          <p className="text-xs text-[#8E9B94]">
                            Catatan transfer:{" "}
                            <span className="font-semibold text-[#F7F7F5]">
                              {order.customerTransferNote}
                            </span>
                          </p>
                        ) : null}
                        <p className="mt-1 text-xs font-semibold text-[#91C668]">
                          ✓ Konfirmasi terkirim — kasir akan memverifikasi pembayaranmu.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <textarea
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Catatan transfer (opsional) — mis. nama pengirim"
                          rows={2}
                          className="w-full resize-none rounded-2xl border border-[#2A3530] bg-[#0E1311] px-3.5 py-2.5 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none disabled:opacity-50"
                        />
                        <button
                          type="button"
                          onClick={markPaid}
                          disabled={markingPaid}
                          className="w-full rounded-full bg-white py-3.5 text-xs font-extrabold text-[#0E1311] active:scale-[0.98] disabled:opacity-50"
                        >
                          {markingPaid ? "Mengirim..." : "Saya Sudah Bayar"}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {error ? (
          <p className="mt-3 rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
            {error}
          </p>
        ) : null}
      </div>

      {/* Review prompt after PICKED_UP */}
      {order.status === "PICKED_UP" && (
        <div className="rounded-[22px] border border-[#2A3530] bg-[#19201D] p-4">
          <h2 className="font-display text-base tracking-tight text-[#F7F7F5]">
            Beri Ulasan Menu
          </h2>
          <p className="mt-0.5 text-xs text-[#8E9B94]">
            Bagaimana rasa pesananmu? Ketuk bintang untuk memberi rating.
          </p>
          <div className="mt-3 space-y-2">
            {order.items.map((it, idx) => {
              if (!it.menuItemId) return null;
              const current = ratings[it.menuItemId] ?? 0;
              return (
                <div
                  key={`${it.menuItemId}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[#2A3530] bg-[#212A26] px-3.5 py-2.5"
                >
                  <span className="truncate text-xs font-bold text-[#F7F7F5]">
                    {it.name}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        disabled={ratingBusy === it.menuItemId}
                        onClick={() => submitRating(it.menuItemId!, star)}
                        aria-label={`Beri ${star} bintang untuk ${it.name}`}
                        className={`text-lg leading-none transition-transform active:scale-90 ${
                          star <= current ? "text-[#FAD049]" : "text-[#8E9B94]/40"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Link
        href={`/${order.tenant.slug}/account/orders`}
        className="flex w-full items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] py-3 text-xs font-bold text-[#F7F7F5] hover:bg-[#212A26]"
      >
        Lihat Riwayat Pesanan
      </Link>

      <p className="pb-4 text-center text-[11px] text-[#8E9B94]">
        Halaman ini diperbarui otomatis setiap 5 detik.
      </p>
    </div>
  );
}
