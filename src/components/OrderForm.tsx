"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Phone } from "lucide-react";
import { MenuItemView, CartLine } from "@/types";
import { formatRupiah } from "@/lib/format";
import MenuList from "@/components/MenuList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface OrderFormProps {
  tenantSlug: string;
  items: MenuItemView[];
  isOpen: boolean;
  closedMessage?: string;
}

/**
 * OrderForm — Monochrome Midnight Navy customer order flow (ui-prototype-v2).
 */
export default function OrderForm({ tenantSlug, items, isOpen, closedMessage }: OrderFormProps) {
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ message: string; upgradeUrl?: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    fetch("/api/customer/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.loggedIn) {
          setCustomerId(d.customerId);
          setCustomerName(d.name ?? "");
          setCustomerPhone(d.phone ?? "");
        }
      })
      .catch(() => {})
      .finally(() => setSessionChecked(true));
  }, []);

  const cartLines: CartLine[] = items
    .map((it) => ({ menuItemId: it.id, quantity: quantities[it.id] ?? 0 }))
    .filter((l) => l.quantity > 0);

  const itemCount = cartLines.reduce((acc, l) => acc + l.quantity, 0);

  const total = cartLines.reduce(
    (acc, l) => acc + (items.find((i) => i.id === l.menuItemId)?.price ?? 0) * l.quantity,
    0
  );

  const categories = Array.from(
    new Set(items.map((it) => it.category).filter((c): c is string => Boolean(c)))
  );
  const visibleItems =
    selectedCategory === null
      ? items
      : items.filter((it) => it.category === selectedCategory);

  const handleQuantityChange = (menuItemId: string, quantity: number) => {
    if (!isOpen) return;
    setQuantities((prev) => {
      const next = { ...prev };
      if (quantity <= 0) delete next[menuItemId];
      else next[menuItemId] = quantity;
      return next;
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartLines.length === 0) {
      setError({ message: "Pilih minimal satu menu dulu." });
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setError({ message: "Nama dan nomor HP wajib diisi." });
      return;
    }
    setSubmitting(true);
    setError(null);
    let redirecting = false;
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: tenantSlug,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          items: cartLines,
          customerId: customerId ?? undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({
          message: data?.error ?? "Gagal membuat pesanan. Coba lagi.",
          upgradeUrl: typeof data?.upgradeUrl === "string" ? data.upgradeUrl : undefined,
        });
        return;
      }
      const orderId = data?.orderId ?? data?.order?.id;
      if (!orderId) {
        setError({ message: "Respon server tidak valid." });
        return;
      }
      const orderUrl = `/${tenantSlug}/order/${orderId}`;
      if (typeof window !== "undefined") {
        try {
          const active = JSON.parse(localStorage.getItem("headwaybrew_orders") ?? "{}");
          active[orderId] = {
            orderId,
            slug: tenantSlug,
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            createdAt: Date.now(),
          };
          localStorage.setItem("headwaybrew_orders", JSON.stringify(active));
        } catch {
          /* localStorage disabled — no-op */
        }
      }
      redirecting = true;
      try {
        await router.push(orderUrl);
      } catch {
        window.location.assign(orderUrl);
      }
    } catch {
      setError({ message: "Gagal terhubung ke server. Coba lagi." });
    } finally {
      if (!redirecting) setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="pb-36">
      {/* Underline category tabs (ui-prototype-v2) */}
      {categories.length > 0 ? (
        <nav
          aria-label="Kategori menu"
          className="sticky top-[104px] z-30 -mx-4 border-b border-border bg-background px-4 pt-2"
        >
          <ul className="flex gap-5 overflow-x-auto">
            <li>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-pressed={selectedCategory === null}
                className={
                  selectedCategory === null
                    ? "whitespace-nowrap border-b-2 border-primary px-0.5 pb-2.5 text-[13px] font-semibold text-foreground"
                    : "whitespace-nowrap border-b-2 border-transparent px-0.5 pb-2.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground"
                }
              >
                Semua
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={
                    selectedCategory === cat
                      ? "whitespace-nowrap border-b-2 border-primary px-0.5 pb-2.5 text-[13px] font-semibold text-foreground"
                      : "whitespace-nowrap border-b-2 border-transparent px-0.5 pb-2.5 text-[13px] font-semibold text-muted-foreground hover:text-foreground"
                  }
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <MenuList
        items={visibleItems}
        quantities={quantities}
        onQuantityChange={handleQuantityChange}
        disabled={!isOpen}
      />

      {!isOpen ? (
        <div className="mt-4 rounded-[4px] border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">
          {closedMessage ?? "Kedai tutup saat ini — pesanan belum bisa diterima."}
        </div>
      ) : (
        <>
          <div className="mt-6 rounded-[6px] border border-border bg-muted p-4">
            <h2 className="mb-3 font-serif text-base font-bold text-foreground">Data kamu</h2>
            <div className="space-y-3">
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama"
                  className="h-10 rounded-[4px] border-primary bg-background pl-9"
                  autoComplete="name"
                />
              </div>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Nomor HP (mis. 0812xxxx)"
                  className="h-10 rounded-[4px] border-primary bg-background pl-9"
                  autoComplete="tel"
                />
              </div>
            </div>
            {sessionChecked && !customerId ? (
              <p className="mt-3 text-xs text-muted-foreground">
                <Link
                  href={`/${tenantSlug}/account/orders`}
                  className="font-medium text-foreground underline underline-offset-2"
                >
                  Simpan pesanan ke akun?
                </Link>
              </p>
            ) : null}
          </div>

          {error ? (
            <div className="mt-3 rounded-[4px] border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
              {error.message}
              {error.upgradeUrl ? (
                <Link
                  href={error.upgradeUrl}
                  className="ml-1 font-semibold underline underline-offset-2"
                >
                  Lihat paket PRO
                </Link>
              ) : null}
            </div>
          ) : null}

          {/* Sticky bottom cart bar (ui-prototype-v2) */}
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur">
            <div className="mx-auto max-w-md px-4 py-3">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground">
                  {itemCount > 0 ? `${itemCount} item dipilih` : "Belum ada item"}
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                  {formatRupiah(total)}
                </span>
              </div>
              <Button
                type="submit"
                disabled={submitting || cartLines.length === 0}
                className="h-auto w-full rounded-[6px] bg-primary py-3 font-semibold text-primary-foreground shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Memproses..." : "Buat Pesanan"}
              </Button>
            </div>
          </div>
        </>
      )}
    </form>
  );
}
