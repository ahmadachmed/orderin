"use client";

import { useState } from "react";
import { Reveal } from "@/components/landing/Reveal";

const LIFECYCLE_STEPS = [
  {
    stepTitle: "01. Pilih & Cek Antrean",
    description:
      "Buka halaman kedai dari browser. Sistem langsung menghitung antrean aktif dan estimasi waktu tunggu sebelum kamu checkout.",
    badge: "Antrean: 3 gelas",
    badgeClass: "bg-stone-100 text-stone-800",
    cardTitle: "Cek estimasi tunggu sebelum pesan",
    cardSub: "Kopi Senja sedang buka. Perkiraan siap ~6 menit setelah pembayaran.",
  },
  {
    stepTitle: "02. Bayar QRIS 0% Komisi",
    description:
      "Scan QRIS kedai langsung. Pembayaran terverifikasi tanpa potongan komisi platform, lalu pesanan masuk ke board barista.",
    badge: "QRIS Lunas",
    badgeClass: "bg-emerald-100 text-emerald-800",
    cardTitle: "Pembayaran masuk langsung ke kedai",
    cardSub: "0% komisi platform. Pesanan #ORD-4821 diteruskan ke antrean barista.",
  },
  {
    stepTitle: "03. Diracik Barista",
    description:
      "Barista memproses pesanan sesuai urutan antrean. Kamu bisa pantau posisi antreanmu secara live dari halaman status.",
    badge: "Sedang Diracik",
    badgeClass: "bg-amber-100 text-amber-800",
    cardTitle: "Barista sedang menyeduh pesananmu",
    cardSub: "Estimasi siap dalam ~4 menit. Siapkan PIN 4829 saat tiba di kedai.",
  },
  {
    stepTitle: "04. Pickup Pakai PIN",
    description:
      "Datang pas status Siap Diambil, sebutkan atau tunjukkan PIN 4 digit di meja pickup, dan kopi hangatmu langsung diserahkan.",
    badge: "Siap Diambil",
    badgeClass: "bg-emerald-600 text-white",
    cardTitle: "Kopi siap! Tunjukkan PIN 4829",
    cardSub: "Silakan menuju meja pickup Kopi Senja dan ambil minumanmu.",
  },
] as const;

/**
 * Interactive 4-step order lifecycle accordion ("Perjalanan satu pesanan.").
 */
export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = LIFECYCLE_STEPS[activeIndex] ?? LIFECYCLE_STEPS[0];

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        {/* Left: Interactive Step Accordion */}
        <Reveal>
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#141413] sm:text-4xl">
              Perjalanan <span className="font-editorial">satu pesanan.</span>
            </h2>

            <div className="mt-8 space-y-2 border-t border-[#ECE8E0] pt-4">
              {LIFECYCLE_STEPS.map((item, idx) => {
                const isOpen = idx === activeIndex;
                return (
                  <button
                    key={item.stepTitle}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(idx)}
                    className="w-full border-b border-[#ECE8E0] py-3 text-left transition-colors hover:bg-[#FAF8F5]/70"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isOpen ? "text-[#141413]" : "text-[#78756E]"
                        }`}
                      >
                        {item.stepTitle}
                      </span>
                      <span className="text-xs text-[#78756E]" aria-hidden="true">
                        {isOpen ? "-" : "+"}
                      </span>
                    </div>
                    {isOpen && (
                      <p className="animate-fade-up mt-1.5 text-xs leading-relaxed text-[#5C5A55]">
                        {item.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Right: Warm Stone Status Card */}
        <Reveal delayMs={100}>
          <div className="rounded-3xl bg-[#F2EFE9] p-7 sm:p-10">
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-[#E2DDD3] bg-white px-4 py-2.5 text-xs text-[#141413] shadow-sm transition-transform duration-300 hover:translate-x-1">
                <span className="font-medium">&ldquo;Es Kopi Susu Aren x 2&rdquo;</span>
                <span className="rounded-full bg-[#EFECE5] px-2 py-0.5 text-[10px] text-[#5C5A55]">
                  Kopi Senja
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#E2DDD3] bg-white px-4 py-2.5 text-xs text-[#141413] shadow-sm transition-transform duration-300 hover:translate-x-1">
                <span className="font-medium">&ldquo;V60 Gayo Natural x 1&rdquo;</span>
                <span className="rounded-full bg-[#EFECE5] px-2 py-0.5 text-[10px] text-[#5C5A55]">
                  Ruang Seduh
                </span>
              </div>
              <div
                key={activeIndex}
                className="animate-fade-up rounded-2xl border border-[#E2DDD3] bg-white p-5 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${current.badgeClass}`}
                  >
                    {current.badge}
                  </span>
                  <span className="font-mono text-xs text-[#78756E]">#ORD-4821</span>
                </div>
                <div className="mt-2.5 text-sm font-semibold text-[#141413]">
                  {current.cardTitle}
                </div>
                <p className="mt-1 text-xs text-[#6E6B64]">{current.cardSub}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
