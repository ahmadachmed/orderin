"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Sejak pakai HeadwayBrew, antrean jam makan siang jauh lebih tertib. Pelanggan pesan dari kantor, datang pas kopi sudah siap di meja pickup.",
    author: "Raka Pratama",
    initials: "RP",
    role: "Founder, Kopi Senja",
  },
  {
    quote:
      "Tidak ada potongan komisi per gelas dan pembayaran QRIS langsung masuk ke rekening kedai. Barista juga lebih fokus meracik tanpa perlu jaga kasir terus.",
    author: "Nadia Kusuma",
    initials: "NK",
    role: "Co-owner, Ruang Seduh",
  },
  {
    quote:
      "Fitur PIN 4 digit bikin serah terima minuman super cepat. Tidak ada lagi gelas tertukar saat kedai lagi ramai-ramainya.",
    author: "Dimas Wijaya",
    initials: "DW",
    role: "Head Barista, Sudut Kopi",
  },
] as const;

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

/**
 * 50/50 UserJot-inspired editorial split layout for /login and /register.
 * Left: centered auth card on warm-stone canvas.
 * Right: dot-grid testimonial panel with interactive quote carousel.
 */
export function AuthSplitLayout({ title, subtitle, children }: AuthSplitLayoutProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const current = TESTIMONIALS[quoteIdx] ?? TESTIMONIALS[0];

  function prevQuote() {
    setQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }

  function nextQuote() {
    setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  }

  return (
    <div className="grid min-h-screen w-full bg-[#FAF8F5] text-[#141413] lg:grid-cols-2">
      {/* Left 50%: Centered Auth Card */}
      <div className="flex flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[400px] rounded-2xl border border-[#DFDBD2] bg-white p-6 shadow-[0_12px_36px_-12px_rgba(20,20,19,0.08)] sm:p-8">
          <Link
            href="/"
            aria-label="Kembali ke beranda HeadwayBrew"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#141413] text-xs font-bold text-white transition-opacity hover:opacity-85"
          >
            H
          </Link>

          <h1 className="mt-5 text-xl font-semibold tracking-tight text-[#141413]">
            {title}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#6E6B64]">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>
      </div>

      {/* Right 50%: Editorial Testimonial Panel with Dot Grid */}
      <div
        className="hidden flex-col justify-between border-l border-[#E8E4DC] bg-[#F2EFE9] p-12 lg:flex"
        style={{
          backgroundImage: "radial-gradient(#D5D0C5 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {/* Top geometric accent */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-6 rounded-sm bg-[#141413]" />
          <span className="h-2.5 w-4 rounded-sm bg-emerald-600" />
          <span className="h-2.5 w-5 rounded-sm bg-amber-500" />
          <span className="h-2.5 w-3 rounded-sm bg-[#9A968E]" />
        </div>

        {/* Center Quote */}
        <div className="my-auto max-w-lg">
          <div className="font-editorial text-5xl leading-none text-[#B8B3A8]" aria-hidden="true">
            &ldquo;
          </div>
          <blockquote className="mt-3 text-xl font-medium leading-relaxed text-[#141413]">
            {current.quote}
          </blockquote>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFDBD2] bg-white text-xs font-semibold text-[#141413]">
                {current.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#141413]">{current.author}</div>
                <div className="text-xs text-[#6E6B64]">{current.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevQuote}
                aria-label="Testimoni sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD7CD] bg-white/80 text-[#5C5A55] transition-colors hover:bg-white hover:text-[#141413]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextQuote}
                aria-label="Testimoni berikutnya"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD7CD] bg-white/80 text-[#5C5A55] transition-colors hover:bg-white hover:text-[#141413]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="border-t border-[#E2DDD3] pt-5 text-xs text-[#6E6B64]">
          Shopfront, antrean live, dan dashboard barista. Semua dalam satu tempat.
        </div>
      </div>
    </div>
  );
}
