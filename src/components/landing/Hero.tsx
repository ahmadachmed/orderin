"use client";

import { useState } from "react";
import Link from "next/link";

type HeroTabKey = "shopfront" | "antrean" | "qris" | "pin" | "barista";

const HERO_TABS: ReadonlyArray<{
  key: HeroTabKey;
  label: string;
  url: string;
  badgeText: string;
  badgeClass: string;
  headerTitle: string;
  headerSub: string;
  highlightLabel: string;
  highlightValue: string;
  subLabel: string;
  subValue: string;
  footerLeft: string;
  footerRight: string;
}> = [
  {
    key: "shopfront",
    label: "Shopfront",
    url: "orderin.id/kopi-senja",
    badgeText: "Sedang Diseduh",
    badgeClass: "bg-emerald-600 text-white",
    headerTitle: "Pesanan #ORD-4821",
    headerSub: "Atas nama: Andi · Ambil sendiri",
    highlightLabel: "PIN Pengambilan",
    highlightValue: "4 8 2 9",
    subLabel: "Estimasi Siap",
    subValue: "~4 menit lagi",
    footerLeft: "Lunas via QRIS · 0% biaya platform",
    footerRight: "Lihat Struk",
  },
  {
    key: "antrean",
    label: "Antrean Live",
    url: "orderin.id/kopi-senja#antrean",
    badgeText: "Posisi #2",
    badgeClass: "bg-amber-500 text-white",
    headerTitle: "Antrean Real-time",
    headerSub: "3 gelas aktif di bar · Diperbarui otomatis",
    highlightLabel: "Estimasi Tunggu",
    highlightValue: "~6 mnt",
    subLabel: "Status Kedai",
    subValue: "Buka · 2 Barista",
    footerLeft: "Sinkron langsung dengan board barista",
    footerRight: "Pantau Live",
  },
  {
    key: "qris",
    label: "Bayar QRIS",
    url: "orderin.id/kopi-senja/checkout",
    badgeText: "Terverifikasi",
    badgeClass: "bg-emerald-600 text-white",
    headerTitle: "Pembayaran QRIS",
    headerSub: "Masuk langsung ke rekening kedai",
    highlightLabel: "Total Bayar",
    highlightValue: "Rp 48.000",
    subLabel: "Komisi Platform",
    subValue: "Rp 0 (0%)",
    footerLeft: "Tanpa biaya perantara atau mark-up harga",
    footerRight: "Struk Digital",
  },
  {
    key: "pin",
    label: "PIN Pickup",
    url: "orderin.id/kopi-senja/order/ORD-4821",
    badgeText: "Siap Diambil",
    badgeClass: "bg-emerald-600 text-white",
    headerTitle: "Meja Pickup #ORD-4821",
    headerSub: "Tunjukkan 4 digit PIN ke barista",
    highlightLabel: "Kode Verifikasi",
    highlightValue: "4 8 2 9",
    subLabel: "Lokasi",
    subValue: "Meja Pickup",
    footerLeft: "Ambil cepat tanpa salah tukar gelas",
    footerRight: "Selesai",
  },
  {
    key: "barista",
    label: "Board Barista",
    url: "orderin.id/admin/orders",
    badgeText: "1 Diproses",
    badgeClass: "bg-[#141413] text-white",
    headerTitle: "Antrean Barista",
    headerSub: "Kelola pesanan masuk hingga pickup",
    highlightLabel: "Pesanan Aktif",
    highlightValue: "3 Order",
    subLabel: "Rata-rata Seduh",
    subValue: "4 mnt / order",
    footerLeft: "1-klik ubah status ke Siap Diambil",
    footerRight: "Buka Board",
  },
];

/**
 * UserJot-inspired editorial hero with staggered entrance animations,
 * interactive pill tab switcher, and live-transitioning 3-column mockup.
 */
export function Hero() {
  const [activeTab, setActiveTab] = useState<HeroTabKey>("shopfront");
  const currentTab = HERO_TABS.find((t) => t.key === activeTab) ?? HERO_TABS[0];

  return (
    <section className="hero-warm-bg px-5 pb-20 pt-14 sm:px-8 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="animate-fade-up mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#141413] sm:text-5xl md:text-[58px]">
          Pesan kopi lebih cepat
          <span className="block">
            untuk <span className="font-editorial">penikmat &amp; barista</span>
          </span>
        </h1>

        <p className="animate-fade-up-delay-1 mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#5C5A55] sm:text-base">
          Lihat antrean dan estimasi waktu seduh secara real-time sebelum berangkat.
          Pesan langsung dari browser, bayar QRIS 0% komisi, ambil pakai PIN 4 digit.
        </p>

        {/* Dual CTAs */}
        <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="rounded-full bg-[#141413] px-6 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2A2A28] active:scale-[0.98]"
          >
            Daftarkan Kedai Gratis
          </Link>
          <a
            href="#how-it-works"
            className="rounded-full border border-[#DCD7CD] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141413] transition-all hover:-translate-y-0.5 hover:bg-[#F5F2EC] active:scale-[0.98]"
          >
            Lihat Cara Kerja &rsaquo;
          </a>
        </div>

        {/* Interactive Pill Tab Switcher */}
        <div
          role="tablist"
          aria-label="Pratinjau alur OrderIn"
          className="animate-fade-up-delay-2 mt-12 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E5E0D6] bg-[#EFECE5]/80 p-1"
        >
          {HERO_TABS.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all active:scale-[0.97] ${
                  isActive
                    ? "bg-white text-[#141413] shadow-sm ring-1 ring-[#141413]/5"
                    : "text-[#5C5A55] hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* macOS Browser Frame Mockup (3-Column App Preview) */}
      <div className="animate-fade-up-delay-3 mx-auto mt-6 max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-[#DFDBD2] bg-white shadow-[0_24px_60px_-15px_rgba(20,20,19,0.12)] transition-shadow duration-300 hover:shadow-[0_28px_70px_-15px_rgba(20,20,19,0.16)]">
          <div className="flex items-center justify-between border-b border-[#ECE8E0] bg-[#FAF9F6] px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
            </div>
            <div className="rounded-md border border-[#E8E4DC] bg-white px-4 py-1 text-[11px] text-[#78756E] transition-all">
              {currentTab.url}
            </div>
            <div className="w-10" />
          </div>

          <div className="grid min-h-[360px] grid-cols-1 md:grid-cols-[210px_280px_1fr]">
            {/* Left Sidebar */}
            <div className="hidden border-r border-[#EFECE6] bg-[#FAF9F6] p-4 md:block">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-6 w-6 rounded-md bg-[#141413] text-center text-[11px] font-bold leading-6 text-white">
                  KS
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#141413]">Kopi Senja</div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Buka · 08:00–22:00
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="rounded-lg bg-[#EFECE5] px-2.5 py-1.5 font-medium text-[#141413]">
                  Semua Menu (24)
                </div>
                <div className="px-2.5 py-1.5 text-[#6E6B64]">Espresso Based</div>
                <div className="px-2.5 py-1.5 text-[#6E6B64]">Kopi Susu Gula Aren</div>
                <div className="px-2.5 py-1.5 text-[#6E6B64]">Non-Coffee</div>
                <div className="px-2.5 py-1.5 text-[#6E6B64]">Pastry &amp; Snack</div>
              </div>
              <div className="mt-6 border-t border-[#E8E4DC] pt-4">
                <div className="text-[11px] font-medium text-[#78756E]">Antrean Saat Ini</div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-lg font-semibold text-[#141413]">3 gelas</span>
                  <span className="text-[11px] text-[#78756E]">~6 menit</span>
                </div>
              </div>
            </div>

            {/* Middle Column: Menu List */}
            <div className="border-r border-[#EFECE6] bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#78756E]">
                  Menu Populer
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  Ready
                </span>
              </div>
              <div className="space-y-2">
                <div className="rounded-xl border border-[#141413]/15 bg-[#FAF8F5] p-3 transition-colors hover:border-[#141413]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#141413]">
                      Es Kopi Susu Gula Aren
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                      Best Seller
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6E6B64]">
                    Double ristretto, gula aren pilihan, oat/fresh milk.
                  </p>
                  <div className="mt-2 text-xs font-semibold text-[#141413]">Rp 24.000</div>
                </div>

                <div className="rounded-xl border border-[#EFECE6] p-3 transition-colors hover:border-[#DFDBD2]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#141413]">Americano Dingin</span>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                      3 menit
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6E6B64]">
                    Single origin Arabika Nusantara washed.
                  </p>
                  <div className="mt-2 text-xs font-semibold text-[#141413]">Rp 18.000</div>
                </div>

                <div className="rounded-xl border border-[#EFECE6] p-3 transition-colors hover:border-[#DFDBD2]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#141413]">Matcha Latte</span>
                    <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-700">
                      5 menit
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6E6B64]">Uji matcha, less sugar.</p>
                  <div className="mt-2 text-xs font-semibold text-[#141413]">Rp 26.000</div>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Tab Preview */}
            <div
              key={currentTab.key}
              className="animate-fade-up flex flex-col justify-between bg-[#FCFBFA] p-5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                  <div>
                    <div className="text-xs font-semibold text-[#141413]">
                      {currentTab.headerTitle}
                    </div>
                    <div className="text-[11px] text-[#78756E]">{currentTab.headerSub}</div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${currentTab.badgeClass}`}
                  >
                    {currentTab.badgeText}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-[#E8E4DC] bg-white p-3.5 shadow-sm">
                    <div className="flex items-center justify-between text-xs text-[#141413]">
                      <span className="font-medium">2x Es Kopi Susu Gula Aren (Less Ice)</span>
                      <span className="font-semibold">Rp 48.000</span>
                    </div>
                    <div className="mt-1.5 text-[11px] text-[#6E6B64]">
                      Catatan: Tanpa sedotan plastik
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#EFECE5] p-3.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-medium text-[#5C5A55]">
                          {currentTab.highlightLabel}
                        </div>
                        <div className="mt-0.5 font-mono text-xl font-bold tracking-widest text-[#141413]">
                          {currentTab.highlightValue}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] font-medium text-[#5C5A55]">
                          {currentTab.subLabel}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-emerald-700">
                          {currentTab.subValue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E8E4DC] bg-white px-3.5 py-2.5">
                <span className="text-xs text-[#6E6B64]">{currentTab.footerLeft}</span>
                <span className="text-xs font-semibold text-[#141413]">
                  {currentTab.footerRight} &rsaquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
