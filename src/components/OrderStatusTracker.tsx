"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { OrderStatusView, PaymentMethod } from "@/types";
import { formatRupiah, formatDuration } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";
import StatusTimeline from "@/components/StatusTimeline";
import CreateAccountBanner from "@/components/CreateAccountBanner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface OrderStatusTrackerProps {
  initial: OrderStatusView;
}

const TERMINAL_STATUSES = new Set(["PICKED_UP", "CANCELLED"]);
const POLL_INTERVAL_MS = 5000;

const STEP_INDEX: Record<string, number> = {
  PENDING: 1,
  CONFIRMED: 2,
  BREWING: 3,
  READY_FOR_PICKUP: 4,
  PICKED_UP: 4,
  CANCELLED: 0,
};

const STATUS_HEADLINE: Record<string, string> = {
  PENDING: "Menunggu Konfirmasi",
  CONFIRMED: "Pesanan Diterima",
  BREWING: "Sedang Diracik",
  READY_FOR_PICKUP: "Siap Diambil!",
  PICKED_UP: "Sudah Diambil",
  CANCELLED: "Dibatalkan",
};

/**
 * OrderStatusTracker — Monochrome Midnight Navy Order Ticket (ui-prototype-v2).
 * Polls GET /api/order/[orderId] every 5s.
 */
export default function OrderStatusTracker({ initial }: OrderStatusTrackerProps) {
  const [order, setOrder] = useState<OrderStatusView>(initial);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [markingPaid, setMarkingPaid] = useState(false);
  const [claimed, setClaimed] = useState(() => Boolean(initial.paymentClaimedAt));

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/order/${order.orderId}`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data?.orderId) {
          setOrder((prev) => ({ ...prev, ...data }));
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
  const currentStep = STEP_INDEX[order.status] ?? 1;

  return (
    <div className="space-y-4 pb-8">
      {/* Midnight Navy Ticket Card (ui-prototype-v2 Screen 3) */}
      <div className="overflow-hidden rounded-[10px] border border-primary bg-card">
        <div className="bg-primary px-4 py-5 text-primary-foreground">
          <div className="flex items-center justify-between text-[11.5px] text-white/75">
            <span>
              {order.status === "CANCELLED"
                ? "Pesanan Dibatalkan"
                : `Tahap ${currentStep} dari 4`}
            </span>
            <span className="font-mono font-semibold tracking-wider">
              #{order.orderId.slice(0, 8).toUpperCase()}
            </span>
          </div>

          <h2 className="mt-1.5 font-serif text-[28px] font-bold leading-tight">
            {STATUS_HEADLINE[order.status] ?? order.status}
          </h2>

          <div className="mt-2">
            <OrderStatusBadge status={order.status} />
          </div>

          {/* Queue position + ETA inside Navy ticket */}
          {(order.queuePosition != null ||
            (order.etaSeconds != null && order.status !== "READY_FOR_PICKUP")) &&
          !TERMINAL_STATUSES.has(order.status) ? (
            <div className="mt-3.5 flex items-center justify-between rounded-[6px] bg-white/10 px-3.5 py-2.5">
              <div>
                <div className="text-[11px] text-white/75">Posisi antrean</div>
                <div className="text-sm font-bold">
                  {order.queuePosition != null
                    ? `Antrean ke-${order.queuePosition}`
                    : "Dalam antrean"}
                </div>
              </div>
              {order.etaSeconds != null && order.status !== "READY_FOR_PICKUP" ? (
                <div className="text-right">
                  <div className="font-serif text-2xl font-bold leading-none">
                    ~{formatDuration(order.etaSeconds)}
                  </div>
                  <div className="mt-0.5 text-[10px] text-white/70">Estimasi siap</div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 4-segment progress bar */}
          {order.status !== "CANCELLED" ? (
            <div className="mt-3.5 grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((seg) => (
                <div
                  key={seg}
                  className={`h-1 rounded-full ${
                    seg <= currentStep ? "bg-white" : "bg-white/25"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>

        {/* Dashed tear line + 4-digit Pickup PIN stub */}
        {order.pickupCode && order.status === "READY_FOR_PICKUP" ? (
          <>
            <div className="border-t border-dashed border-border" />
            <div className="bg-muted px-4 py-5 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                Kode pengambilan
              </p>
              <div className="my-3 flex justify-center gap-2.5">
                {order.pickupCode.split("").map((digit, i) => (
                  <span
                    key={i}
                    className="flex h-14 w-12 items-center justify-center rounded-[4px] border border-primary bg-background font-serif text-3xl font-bold tabular-nums text-foreground"
                  >
                    {digit}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Tunjukkan 4 angka ini ke barista saat mengambil
              </p>
            </div>
          </>
        ) : null}

        {/* Timeline */}
        <div className="border-t border-border bg-card p-4">
          <StatusTimeline logs={order.statusLogs ?? []} />
        </div>
      </div>

      {/* Guest account prompt */}
      {order.customerPhone && !TERMINAL_STATUSES.has(order.status) ? (
        <CreateAccountBanner
          tenantSlug={order.tenant.slug}
          customerName={order.customerName}
          customerPhone={order.customerPhone}
          orderId={order.orderId}
        />
      ) : null}

      {/* Items + total receipt */}
      <Card className="rounded-[6px] border-border p-4 shadow-none">
        <h2 className="mb-2 font-serif text-base font-bold text-foreground">Pesananmu</h2>
        <ul className="divide-y divide-border">
          {order.items.map((it, i) => (
            <li key={i} className="flex items-baseline justify-between gap-2 py-2 text-sm">
              <span className="text-muted-foreground">
                <span className="font-semibold text-foreground">{it.quantity}×</span> {it.name}
              </span>
              <span className="font-mono tabular-nums text-foreground">
                {formatRupiah(it.unitPrice * it.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-border pt-3">
          <span className="text-sm font-semibold text-foreground">Total</span>
          <span className="font-mono text-base font-bold text-foreground">
            {formatRupiah(order.total)}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Atas nama: {order.customerName}</p>
      </Card>

      {/* Payment */}
      <Card className="rounded-[6px] border-border p-4 shadow-none">
        <h2 className="font-serif text-base font-bold text-foreground">Pembayaran</h2>

        {paid ? (
          <div className="mt-3 rounded-[4px] border border-success/25 bg-success/10 px-4 py-3 text-sm font-medium text-success">
            ✓ Pembayaran diterima — terima kasih!
          </div>
        ) : order.status === "CANCELLED" ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Pesanan dibatalkan — tidak perlu membayar.
          </p>
        ) : (
          <>
            {!hasQris && !hasBank ? (
              <p className="mt-3 rounded-[4px] bg-muted px-4 py-3 text-sm text-muted-foreground">
                Pembayaran akan diarahkan oleh kasir saat pengambilan.
              </p>
            ) : (
              <>
                <div className="mt-3 grid grid-cols-2 gap-1 rounded-[4px] bg-muted p-1">
                  {hasQris ? (
                    <button
                      type="button"
                      onClick={() => selectMethod("qris")}
                      className={`rounded-[3px] px-3 py-2 text-xs font-semibold transition ${
                        order.paymentMethod === "qris"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      QRIS
                    </button>
                  ) : null}
                  {hasBank ? (
                    <button
                      type="button"
                      onClick={() => selectMethod("bank_transfer")}
                      className={`rounded-[3px] px-3 py-2 text-xs font-semibold transition ${
                        order.paymentMethod === "bank_transfer"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Transfer Bank
                    </button>
                  ) : null}
                </div>

                {order.paymentMethod === "qris" && (
                  <div className="mt-3 rounded-[6px] border border-primary bg-background p-4 text-center text-sm text-foreground">
                    {t?.qrisImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.qrisImageUrl}
                        alt="QRIS"
                        className="mx-auto mb-2 h-40 w-40 rounded-[4px] object-contain"
                      />
                    ) : (
                      <p className="font-mono text-xs break-all">{t?.qrisCode}</p>
                    )}
                    <p className="mt-2 text-xs text-muted-foreground">
                      Scan QRIS senilai <b className="text-foreground">{formatRupiah(order.total)}</b>{" "}
                      — kasir akan mengonfirmasi setelah pembayaran masuk.
                    </p>
                  </div>
                )}

                {order.paymentMethod === "bank_transfer" && (
                  <div className="mt-3 space-y-3">
                    <div className="rounded-[6px] border border-border bg-muted p-4 text-sm text-foreground">
                      <p className="font-semibold text-foreground">{t?.bankName}</p>
                      <p className="font-mono text-base font-bold tracking-wide">
                        {t?.bankAccountNumber}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Transfer <b>{formatRupiah(order.total)}</b> ke rekening di atas, lalu
                        konfirmasi di bawah.
                      </p>
                    </div>

                    {claimed ? (
                      <div className="rounded-[6px] border border-border p-3">
                        {order.customerTransferNote ? (
                          <p className="text-sm text-muted-foreground">
                            Catatan transfer:{" "}
                            <span className="font-medium text-foreground">
                              {order.customerTransferNote}
                            </span>
                          </p>
                        ) : null}
                        <p className="mt-2 text-xs font-medium text-success">
                          ✓ Konfirmasi terkirim — kasir akan memverifikasi pembayaranmu.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-[6px] border border-border p-3">
                        <textarea
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Catatan transfer (opsional) — mis. nama pengirim"
                          rows={2}
                          className="w-full resize-none rounded-[4px] border border-primary bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
                        />
                        <button
                          type="button"
                          onClick={markPaid}
                          disabled={markingPaid}
                          className="mt-2 w-full rounded-[4px] bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                          {markingPaid ? "Mengirim..." : "Saya sudah bayar"}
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
          <p className="mt-3 rounded-[4px] bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </Card>

      <Button
        asChild
        variant="outline"
        className="w-full rounded-[4px] border-primary py-3 font-semibold text-foreground hover:bg-muted"
      >
        <Link href={`/${order.tenant.slug}/account/orders`}>Lihat riwayat pesananmu</Link>
      </Button>

      <p className="pb-2 text-center text-xs text-muted-foreground">
        Halaman ini diperbarui otomatis setiap 5 detik.
      </p>
    </div>
  );
}
