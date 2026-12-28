"use client";

import { useState } from "react";
import Link from "next/link";

type HeroTabKey = "shopfront" | "antrean" | "qris" | "pin" | "barista";

const HERO_TABS: ReadonlyArray<{
  key: HeroTabKey;
  label: string;
  url: string;
}> = [
  { key: "shopfront", label: "Shopfront", url: "orderin.id/kopi-senja" },
  { key: "antrean", label: "Antrean Live", url: "orderin.id/kopi-senja#antrean" },
  { key: "qris", label: "Bayar QRIS", url: "orderin.id/kopi-senja/checkout" },
  { key: "pin", label: "PIN Pickup", url: "orderin.id/kopi-senja/order/ORD-4821" },
  { key: "barista", label: "Board Barista", url: "orderin.id/admin/orders" },
];

/**
 * UserJot-inspired editorial hero with interactive pill tab switcher
 * and 3-column browser mockup (static marketing view, no DB/API hits).
 */
export function Hero() {
  const [activeTab, setActiveTab] = useState<HeroTabKey>("shopfront");
  const currentTab = HERO_TABS.find((t) => t.key === activeTab) ?? HERO_TABS[0];

  return (
    <section className="hero-warm-bg px-5 pb-20 pt-14 sm:px-8 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#141413] sm:text-5xl md:text-[58px]">
          Pesan kopi lebih cepat
          <span className="block">
            untuk <span className="font-editorial">penikmat &amp; barista</span>
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#5C5A55] sm:text-base">
          Lihat antrean dan estimasi waktu seduh secara real-time sebelum berangkat.
          Pesan langsung dari browser, bayar QRIS 0% komisi, ambil pakai PIN 4 digit.
        </p>

        {/* Dual CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="rounded-full bg-[#141413] px-6 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#2A2A28]"
          >
            Daftarkan Kedai Gratis
          </Link>
          <a
            href="#how-it-works"
            className="rounded-full border border-[#DCD7CD] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141413] transition-colors hover:bg-[#F5F2EC]"
          >
            Lihat Cara Kerja &rsaquo;
          </a>
        </div>

        {/* Interactive Pill Tab Switcher */}
        <div
          role="tablist"
          aria-label="Pratinjau alur OrderIn"
          className="mt-12 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E5E0D6] bg-[#EFECE5]/80 p-1"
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
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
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
      <div className="mx-auto mt-6 max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-[#DFDBD2] bg-white shadow-[0_24px_60px_-15px_rgba(20,20,19,0.12)]">
          <div className="flex items-center justify-between border-b border-[#ECE8E0] bg-[#FAF9F6] px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
            </div>
            <div className="rounded-md border border-[#E8E4DC] bg-white px-4 py-1 text-[11px] text-[#78756E]">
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
                  <div className="text-[11px] font-medium text-emerald-600">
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
                <div className="rounded-xl border border-[#141413]/15 bg-[#FAF8F5] p-3">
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

                <div className="rounded-xl border border-[#EFECE6] p-3">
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

                <div className="rounded-xl border border-[#EFECE6] p-3">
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

            {/* Right Column: Active Order Status */}
            <div className="flex flex-col justify-between bg-[#FCFBFA] p-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                  <div>
                    <div className="text-xs font-semibold text-[#141413]">Pesanan #ORD-4821</div>
                    <div className="text-[11px] text-[#78756E]">
                      Atas nama: Andi · Ambil sendiri
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-medium text-white">
                    Sedang Diseduh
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
                          PIN Pengambilan
                        </div>
                        <div className="mt-0.5 font-mono text-xl font-bold tracking-widest text-[#141413]">
                          4 8 2 9
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] font-medium text-[#5C5A55]">Estimasi Siap</div>
                        <div className="mt-0.5 text-sm font-semibold text-emerald-700">
                          ~4 menit lagi
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E8E4DC] bg-white px-3.5 py-2.5">
                <span className="text-xs text-[#6E6B64]">
                  Lunas via QRIS · 0% biaya platform
                </span>
                <span className="text-xs font-semibold text-[#141413]">Lihat Struk &rsaquo;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
