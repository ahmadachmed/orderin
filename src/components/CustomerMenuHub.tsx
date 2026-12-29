"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  Clock,
  Home,
  Search,
  ShoppingBag,
  Star,
  User,
  X,
} from "lucide-react";
import type { CartLine, MenuItemOptions, MenuItemView, OrderStatus } from "@/types";
import { formatRupiah } from "@/lib/format";
import ActiveOrderDot from "@/components/ActiveOrderDot";
import OrderStatusBadge from "@/components/OrderStatusBadge";
import {
  fetchGuestOrdersWithStatus,
  type GuestOrderWithStatus,
} from "@/lib/guest-orders";

interface CustomerMenuHubProps {
  tenant: {
    slug: string;
    name: string;
    logoUrl: string | null;
    promoText: string | null;
    promoCtaText: string | null;
  };
  items: MenuItemView[];
  isOpen: boolean;
  queueMinutes: number;
  isLoggedIn: boolean;
  showBadge: boolean;
}

const SIZES: NonNullable<MenuItemOptions["size"]>[] = ["Small", "Medium", "Large"];
const SUGARS: NonNullable<MenuItemOptions["sugar"]>[] = [
  "Normal",
  "Less Sugar",
  "No Sugar",
];

function optionLabel(opt?: MenuItemOptions): string {
  if (!opt) return "";
  return [opt.size, opt.sugar].filter(Boolean).join(" · ");
}

export default function CustomerMenuHub({
  tenant,
  items,
  isOpen,
  queueMinutes,
  showBadge,
}: CustomerMenuHubProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectItemId = searchParams.get("item");

  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("Semua");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [detailItem, setDetailItem] = useState<MenuItemView | null>(() =>
    preselectItemId ? items.find((i) => i.id === preselectItemId) ?? null : null
  );
  const [chosenSize, setChosenSize] = useState<MenuItemOptions["size"]>("Medium");
  const [chosenSugar, setChosenSugar] = useState<MenuItemOptions["sugar"]>("Normal");

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [guestOrdersOpen, setGuestOrdersOpen] = useState(false);
  const [guestOrders, setGuestOrders] = useState<GuestOrderWithStatus[]>([]);
  const [guestOrdersLoading, setGuestOrdersLoading] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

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
      .catch(() => {});
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }

  async function openGuestOrders() {
    setGuestOrdersOpen(true);
    setGuestOrdersLoading(true);
    try {
      setGuestOrders(await fetchGuestOrdersWithStatus(tenant.slug));
    } finally {
      setGuestOrdersLoading(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/customer/logout", { method: "POST" });
      setCustomerId(null);
      setCustomerName("");
      setCustomerPhone("");
      setAccountOpen(false);
      showToast("Berhasil keluar");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const it of items) {
      if (it.category?.trim()) set.add(it.category.trim());
    }
    return ["Semua", ...Array.from(set)];
  }, [items]);

  const recommended = useMemo(() => {
    const flagged = items.filter((i) => i.isRecommended);
    return flagged.length > 0 ? flagged : items.slice(0, 4);
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const catOk = selectedCat === "Semua" || it.category === selectedCat;
      const qOk =
        !q ||
        it.name.toLowerCase().includes(q) ||
        (it.description ?? "").toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [items, selectedCat, query]);

  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);

  const cartCount = useMemo(
    () => cart.reduce((acc, line) => acc + line.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (acc, line) => acc + (byId.get(line.menuItemId)?.price ?? 0) * line.quantity,
        0
      ),
    [cart, byId]
  );

  function addLine(item: MenuItemView, options?: MenuItemOptions) {
    if (!isOpen) {
      showToast("Kedai sedang tutup");
      return;
    }
    const cleanOpt =
      options && (options.size || options.sugar) ? options : undefined;
    const key = `${item.id}::${cleanOpt ? JSON.stringify(cleanOpt) : ""}`;
    setCart((prev) => {
      const idx = prev.findIndex(
        (l) =>
          `${l.menuItemId}::${l.options ? JSON.stringify(l.options) : ""}` === key
      );
      if (idx >= 0) {
        return prev.map((l, i) =>
          i === idx ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { menuItemId: item.id, quantity: 1, options: cleanOpt }];
    });
    showToast(`${item.name} ditambahkan`);
  }

  function adjustLine(index: number, delta: number) {
    setCart((prev) =>
      prev
        .map((l, i) => (i === index ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0)
    );
  }

  function openDetail(item: MenuItemView) {
    setChosenSize(item.hasSizeOptions ? "Medium" : undefined);
    setChosenSugar(item.hasSugarOptions ? "Normal" : undefined);
    setDetailItem(item);
  }

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: tenant.slug,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerId: customerId ?? undefined,
          items: cart,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal membuat pesanan");
      router.push(`/${tenant.slug}/order/${data.orderId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat pesanan");
      setSubmitting(false);
    }
  }

  const initials = tenant.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0E1311] pb-24 text-[#F7F7F5]">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pb-3 pt-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#F4C8CE] text-xs font-extrabold text-[#0E1311]">
            {tenant.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={tenant.logoUrl}
                alt={tenant.name}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
          <div>
            <p className="text-[11px] text-[#8E9B94]">
              {isOpen ? "Selamat Datang" : "Sedang Tutup"}
            </p>
            <h1 className="text-sm font-extrabold">{tenant.name}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {customerId ? (
            <Link
              href={`/${tenant.slug}/account/orders`}
              aria-label="Riwayat pesanan"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] text-[#F7F7F5]"
            >
              <Bell className="h-4 w-4" />
              <ActiveOrderDot
                tenantSlug={tenant.slug}
                position="corner"
                className="right-1 top-1"
              />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => void openGuestOrders()}
              aria-label="Pesanan saya"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] text-[#F7F7F5]"
            >
              <Bell className="h-4 w-4" />
              <ActiveOrderDot
                tenantSlug={tenant.slug}
                position="corner"
                className="right-1 top-1"
              />
            </button>
          )}
        </div>
      </header>

      {/* Search + Queue Pill */}
      <div className="flex items-center gap-2 px-4">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-[#2A3530] bg-[#19201D] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[#8E9B94]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kopi, pastry..."
            className="w-full bg-transparent text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:outline-none"
          />
        </div>
        <span
          className={`shrink-0 rounded-full px-3.5 py-2.5 text-xs font-extrabold ${
            isOpen
              ? "bg-[#91C668] text-[#0E1311]"
              : "border border-rose-500/30 bg-rose-500/15 text-rose-300"
          }`}
        >
          {isOpen ? `✦ ±${queueMinutes} mnt` : "● Tutup"}
        </span>
      </div>

      {/* Closed-shop banner */}
      {!isOpen && (
        <div
          role="status"
          className="mx-4 mt-3 flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400" />
          <span>
            <strong className="font-bold text-rose-100">Kedai sedang tutup</strong> — menu belum bisa dipesan saat ini.
          </span>
        </div>
      )}

      {/* Special Offers / Promo Banner */}
      {tenant.promoText && (
        <section className="px-4 pt-4">
          <h2 className="font-display mb-2 text-lg font-bold tracking-tight">Promo &amp; Info Kedai</h2>
          <div className="flex items-center justify-between gap-3 rounded-[22px] bg-[#FAD049] px-4 py-3.5 text-[#0E1311]">
            <div className="flex-1">
              <p className="font-display text-xl font-extrabold leading-tight tracking-tight">{tenant.promoText}</p>
              {tenant.promoCtaText && recommended[0] && (
                <button
                  type="button"
                  onClick={() => openDetail(recommended[0])}
                  className="mt-2.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0E1311]"
                >
                  {tenant.promoCtaText}
                </button>
              )}
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0E1311]/10 text-3xl">
              ☕
            </div>
          </div>
        </section>
      )}

      {/* Category Pills */}
      {categories.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-4 pt-3.5 [scrollbar-width:none]">
          {categories.map((cat, idx) => {
            const active = selectedCat === cat;
            const dotColors = ["bg-[#91C668]", "bg-[#97B0F2]", "bg-[#FAD049]", "bg-[#F4C8CE]"];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#91C668] bg-[#212A26] text-white"
                    : "border-[#2A3530] bg-[#19201D] text-[#8E9B94]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-[#0E1311] ${
                    dotColors[idx % dotColors.length]
                  }`}
                >
                  ☕
                </span>
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Rekomendasi Barista (Horizontal Snap Slider) */}
      {recommended.length > 0 && selectedCat === "Semua" && !query.trim() && (
        <section className="px-4 pt-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold tracking-tight">Rekomendasi Barista</h2>
            <span className="text-[11px] text-[#8E9B94]">Geser →</span>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {recommended.map((item, idx) => {
              const cardBg = [
                "bg-[#F4C8CE]",
                "bg-[#BED199]",
                "bg-[#FAD049]",
                "bg-[#97B0F2]",
              ][idx % 4];
              return (
              <div
                key={item.id}
                onClick={() => openDetail(item)}
                className={`relative flex min-h-[210px] w-[166px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-3 text-[#0E1311] ${cardBg} ${
                  !isOpen ? "opacity-55 grayscale-[25%]" : ""
                }`}
              >
                {item.imageUrl ? (
                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2 top-9 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                ) : (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-6xl opacity-85">
                    ☕
                  </div>
                )}
                <div className="relative z-10">
                  <p className="font-display line-clamp-2 text-lg font-bold leading-tight tracking-tight">{item.name}</p>
                  {item.ratingAvg != null && (item.ratingCount ?? 0) > 0 && (
                    <span className="mt-1 inline-flex items-center gap-0.5 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold shadow-sm backdrop-blur-sm">
                      ★ {item.ratingAvg.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="relative z-10 flex items-center justify-between gap-1.5 rounded-full border border-white/60 bg-white/55 p-1 pl-3 shadow-sm backdrop-blur-md">
                  <span className="text-[11px] font-extrabold tabular-nums text-[#0E1311]">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Tambah ${item.name}`}
                    disabled={!isOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      addLine(item);
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2C2F2D] text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Menu List */}
      <section className="px-4 pt-4">
        <h2 className="font-display mb-2 text-lg font-bold tracking-tight">Semua Menu</h2>
        {filteredItems.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#8E9B94]">
            Menu tidak ditemukan.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => openDetail(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border border-[#2A3530] bg-[#19201D] p-2.5 transition-colors ${
                  isOpen ? "hover:border-[#91C668]/60" : "opacity-55"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#212A26] text-xl">
                  {item.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    "☕"
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-xs font-bold">{item.name}</p>
                    {item.isRecommended && (
                      <span className="rounded-full bg-[#91C668]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#91C668]">
                        Pilihan
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#8E9B94]">
                    ±{Math.max(1, Math.round(item.prepTimeSeconds / 60))} mnt ·{" "}
                    <span className="font-bold text-[#F7F7F5]">
                      {formatRupiah(item.price)}
                    </span>
                    {item.ratingAvg != null && (item.ratingCount ?? 0) > 0 && (
                      <span className="ml-1.5 text-[#FAD049]">
                        ★ {item.ratingAvg.toFixed(1)}
                      </span>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!isOpen}
                  aria-label={`Tambah ${item.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    addLine(item);
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0E1311] text-sm font-bold text-white disabled:opacity-40"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {showBadge && (
        <p className="pt-6 text-center text-[10px] text-[#8E9B94]/70">
          Powered by <span className="font-semibold text-[#8E9B94]">HeadwayBrew</span>
        </p>
      )}

      {/* Floating Bottom Dock */}
      <nav className="fixed bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#2A3530] bg-[#1B231F] p-1.5 shadow-2xl">
        <Link
          href={`/${tenant.slug}`}
          className="flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-extrabold text-[#0E1311]"
        >
          <Home className="h-4 w-4 text-[#91C668]" />
          Beranda
        </Link>
        {customerId ? (
          <Link
            href={`/${tenant.slug}/account/orders`}
            aria-label="Riwayat"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#232D28] text-[#8E9B94] hover:text-white"
          >
            <Clock className="h-4 w-4" />
            <ActiveOrderDot
              tenantSlug={tenant.slug}
              position="corner"
              className="-right-0.5 -top-0.5"
            />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => void openGuestOrders()}
            aria-label="Pesanan saya"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#232D28] text-[#8E9B94] hover:text-white"
          >
            <Clock className="h-4 w-4" />
            <ActiveOrderDot
              tenantSlug={tenant.slug}
              position="corner"
              className="-right-0.5 -top-0.5"
            />
          </button>
        )}
        <button
          type="button"
          onClick={() => setCheckoutOpen(true)}
          aria-label="Keranjang"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#232D28] text-[#8E9B94] hover:text-white"
        >
          <ShoppingBag className="h-4 w-4" />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FAD049] px-1 text-[10px] font-extrabold text-[#0E1311]">
              {cartCount}
            </span>
          )}
        </button>
        {customerId ? (
          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            aria-label="Akun"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#91C668]/20 text-[#91C668] hover:bg-[#91C668]/30"
          >
            <User className="h-4 w-4" />
          </button>
        ) : (
          <Link
            href={`/${tenant.slug}/login`}
            aria-label="Akun"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#232D28] text-[#8E9B94] hover:text-white"
          >
            <User className="h-4 w-4" />
          </Link>
        )}
      </nav>

      {/* Detail Item Fullscreen Sheet */}
      {detailItem && (
        <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-[#0E1311]">
          <div className="relative flex h-80 flex-col justify-between overflow-hidden bg-[#91C668] px-4 pt-4 text-[#0E1311]">
            {(() => {
              const wm =
                detailItem.name.charAt(0).toUpperCase() +
                detailItem.name.slice(1).toLowerCase();
              return (
                <div className="font-display pointer-events-none absolute inset-0 flex select-none flex-col overflow-hidden text-[185px] font-bold leading-[0.82] tracking-tight text-[#75B54F]">
                  <span className="whitespace-nowrap">{wm}</span>
                  <span className="whitespace-nowrap">{wm}</span>
                  <span className="whitespace-nowrap">{wm}</span>
                </div>
              );
            })()}
            <button
              type="button"
              onClick={() => setDetailItem(null)}
              aria-label="Tutup detail"
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#19201D] text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="relative z-10 flex flex-1 items-end justify-center">
              {detailItem.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={detailItem.imageUrl}
                  alt={detailItem.name}
                  className="h-[268px] w-[268px] object-contain object-bottom drop-shadow-[0_18px_24px_rgba(0,0,0,0.28)]"
                />
              ) : (
                <span className="text-7xl">☕</span>
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                {detailItem.isRecommended && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#91C668]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#91C668]">
                    ☕ Barista&apos;s Choice
                  </span>
                )}
                <h2 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight">{detailItem.name}</h2>
              </div>
              <p className="text-xl font-extrabold text-[#91C668] tabular-nums">
                {formatRupiah(detailItem.price)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-[#2A3530] bg-[#19201D] p-3">
                <p className="flex items-center gap-1 text-sm font-extrabold">
                  <Star className="h-3.5 w-3.5 fill-[#FAD049] text-[#FAD049]" />
                  {detailItem.ratingAvg != null && (detailItem.ratingCount ?? 0) > 0
                    ? `${detailItem.ratingAvg.toFixed(1)}/5`
                    : "Baru"}
                </p>
                <p className="mt-0.5 text-[11px] text-[#8E9B94]">
                  {(detailItem.ratingCount ?? 0) > 0
                    ? `${detailItem.ratingCount} ulasan`
                    : "Belum ada ulasan"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#2A3530] bg-[#19201D] p-3">
                <p className="text-sm font-extrabold">
                  ± {Math.max(1, Math.round(detailItem.prepTimeSeconds / 60))} menit
                </p>
                <p className="mt-0.5 text-[11px] text-[#8E9B94]">Estimasi racik</p>
              </div>
            </div>

            {detailItem.hasSizeOptions && (
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#8E9B94]">
                  Ukuran Cup
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setChosenSize(s)}
                      className={`rounded-full border py-2 text-xs font-bold ${
                        chosenSize === s
                          ? "border-[#91C668] bg-[#91C668] text-[#0E1311]"
                          : "border-[#2A3530] bg-[#19201D] text-[#F7F7F5]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {detailItem.hasSugarOptions && (
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#8E9B94]">
                  Level Gula
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SUGARS.map((sg) => (
                    <button
                      key={sg}
                      type="button"
                      onClick={() => setChosenSugar(sg)}
                      className={`rounded-full border py-2 text-xs font-bold ${
                        chosenSugar === sg
                          ? "border-[#91C668] bg-[#91C668] text-[#0E1311]"
                          : "border-[#2A3530] bg-[#19201D] text-[#F7F7F5]"
                      }`}
                    >
                      {sg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {detailItem.description && (
              <p className="text-xs leading-relaxed text-[#8E9B94]">
                {detailItem.description}
              </p>
            )}

            <button
              type="button"
              disabled={!isOpen}
              onClick={() => {
                addLine(detailItem, {
                  ...(detailItem.hasSizeOptions ? { size: chosenSize } : {}),
                  ...(detailItem.hasSugarOptions ? { sugar: chosenSugar } : {}),
                });
                setDetailItem(null);
              }}
              className="mt-auto w-full rounded-full bg-white py-3.5 text-sm font-extrabold text-[#0E1311] disabled:opacity-40"
            >
              {isOpen ? "Tambah ke Keranjang" : "Kedai Sedang Tutup"}
            </button>
          </div>
        </div>
      )}

      {/* Checkout Bottom Sheet */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/65"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCheckoutOpen(false);
          }}
        >
          <form
            onSubmit={submitOrder}
            className="flex max-h-[85vh] w-full flex-col gap-3 overflow-y-auto rounded-t-[26px] border-t border-[#2A3530] bg-[#19201D] p-4 pb-6"
          >
            <div className="mx-auto h-1 w-9 rounded-full bg-[#2A3530]" />
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Keranjang Kamu</h3>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="rounded-full bg-[#212A26] p-1.5 text-[#8E9B94]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#8E9B94]">
                Keranjang masih kosong. Pilih menu dulu yuk!
              </p>
            ) : (
              <>
                <div className="flex flex-col gap-2 border-b border-[#2A3530] pb-3">
                  {cart.map((line, idx) => {
                    const item = byId.get(line.menuItemId);
                    if (!item) return null;
                    const optText = optionLabel(line.options);
                    return (
                      <div
                        key={`${line.menuItemId}-${idx}`}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{item.name}</p>
                          {optText && (
                            <p className="text-[11px] text-[#91C668]">{optText}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => adjustLine(idx, -1)}
                            className="h-6 w-6 rounded-full border border-[#2A3530] bg-[#212A26] font-bold"
                          >
                            −
                          </button>
                          <span className="w-4 text-center font-bold">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustLine(idx, 1)}
                            className="h-6 w-6 rounded-full bg-[#91C668] font-bold text-[#0E1311]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  <div className="mt-1 flex justify-between text-sm font-extrabold">
                    <span>Total</span>
                    <span className="text-[#91C668]">{formatRupiah(cartTotal)}</span>
                  </div>
                </div>

                {customerId ? (
                  <p className="text-xs text-[#8E9B94]">
                    Dipesan sebagai{" "}
                    <span className="font-bold text-[#F7F7F5]">{customerName}</span>
                    {customerPhone ? ` · ${customerPhone}` : ""}
                  </p>
                ) : (
                  <>
                    <input
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      placeholder="Nama pemesan"
                      className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] px-3.5 py-2.5 text-xs text-white focus:border-[#91C668] focus:outline-none"
                    />
                    <input
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                      placeholder="Nomor WhatsApp / HP"
                      className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] px-3.5 py-2.5 text-xs text-white focus:border-[#91C668] focus:outline-none"
                    />
                  </>
                )}

                {error && (
                  <p className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !isOpen}
                  className="w-full rounded-full bg-white py-3.5 text-sm font-extrabold text-[#0E1311] disabled:opacity-50"
                >
                  {submitting ? "Membuat pesanan…" : "Pesan Sekarang"}
                </button>
              </>
            )}
          </form>
        </div>
      )}

      {/* Account Bottom Sheet (when logged in) */}
      {accountOpen && customerId && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/65"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAccountOpen(false);
          }}
        >
          <div className="flex w-full flex-col gap-3 rounded-t-[26px] border-t border-[#2A3530] bg-[#19201D] p-4 pb-6">
            <div className="mx-auto h-1 w-9 rounded-full bg-[#2A3530]" />
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Akun Saya</h3>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="rounded-full bg-[#212A26] p-1.5 text-[#8E9B94]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#2A3530] bg-[#0E1311] p-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#91C668] text-sm font-extrabold text-[#0E1311]">
                {(customerName || "U").slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[#F7F7F5]">
                  {customerName || "Pelanggan"}
                </p>
                <p className="truncate text-xs text-[#8E9B94]">
                  {customerPhone || "-"}
                </p>
              </div>
            </div>

            <Link
              href={`/${tenant.slug}/account/orders`}
              className="flex w-full items-center justify-center rounded-full bg-white py-3 text-sm font-extrabold text-[#0E1311]"
            >
              Lihat Riwayat Pesanan
            </Link>

            <button
              type="button"
              disabled={loggingOut}
              onClick={() => void handleLogout()}
              className="w-full rounded-full border border-[#2A3530] bg-[#212A26] py-3 text-xs font-bold text-rose-400 hover:bg-rose-500/10 disabled:opacity-50"
            >
              {loggingOut ? "Keluar…" : "Keluar Akun"}
            </button>
          </div>
        </div>
      )}

      {/* Guest Orders Bottom Sheet (when not logged in) */}
      {guestOrdersOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/65"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGuestOrdersOpen(false);
          }}
        >
          <div className="flex max-h-[80vh] w-full flex-col gap-3 overflow-y-auto rounded-t-[26px] border-t border-[#2A3530] bg-[#19201D] p-4 pb-6">
            <div className="mx-auto h-1 w-9 rounded-full bg-[#2A3530]" />
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">Pesanan Kamu</h3>
              <button
                type="button"
                onClick={() => setGuestOrdersOpen(false)}
                className="rounded-full bg-[#212A26] p-1.5 text-[#8E9B94]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {guestOrdersLoading ? (
              <p className="py-6 text-center text-xs text-[#8E9B94]">
                Memeriksa status pesanan…
              </p>
            ) : guestOrders.length === 0 ? (
              <div className="rounded-2xl border border-[#2A3530] bg-[#0E1311] p-4 text-center">
                <p className="text-xs font-semibold text-[#F7F7F5]">
                  Belum ada pesanan tersimpan di perangkat ini.
                </p>
                <p className="mt-1 text-[11px] text-[#8E9B94]">
                  Kamu bisa masuk akun untuk melihat riwayat dari perangkat lain.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {guestOrders.map((go) => (
                  <Link
                    key={go.orderId}
                    href={`/${tenant.slug}/order/${go.orderId}`}
                    onClick={() => setGuestOrdersOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#2A3530] bg-[#0E1311] p-3.5 transition-colors hover:border-[#91C668]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold tabular-nums text-[#91C668]">
                          #{go.orderId.slice(0, 8).toUpperCase()}
                        </span>
                        {go.status && (
                          <OrderStatusBadge status={go.status as OrderStatus} />
                        )}
                      </div>
                      <p className="mt-1 truncate text-xs text-[#8E9B94]">
                        {go.customerName}
                        {go.total != null ? ` · ${formatRupiah(go.total)}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#0E1311]">
                      Status →
                    </span>
                  </Link>
                ))}
              </div>
            )}

            <Link
              href={`/${tenant.slug}/login`}
              className="flex w-full items-center justify-center rounded-full border border-[#2A3530] bg-[#212A26] py-3 text-xs font-bold text-[#F7F7F5]"
            >
              Masuk Akun Pelanggan
            </Link>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0E1311] shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
