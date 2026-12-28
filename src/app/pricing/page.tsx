import Link from "next/link";
import { Check, CreditCard } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PRO_PRICE_IDR } from "@/lib/billing";
import { LandingFooter } from "@/components/landing/LandingFooter";

export const dynamic = "force-dynamic";

/**
 * Monetisation Phase 3 / T19 — public pricing page styled in the
 * UserJot-inspired warm-stone editorial theme.
 */

const PRO_BENEFITS: Array<{ title: string; detail: string }> = [
  { title: "Menu tanpa batas", detail: "Bebas dari batas 25 item menu" },
  { title: "Order tanpa batas", detail: "Bebas dari kuota 300 order/bulan" },
  { title: "Antrean hingga 100 order", detail: "Kapasitas antrean maksimal" },
  { title: "Retensi sprint 30 hari", detail: "Riwayat penjualan lebih panjang" },
  { title: "Tanpa badge", detail: 'Shopfront bersih tanpa "Powered by HeadwayBrew"' },
  { title: "Prioritas support", detail: "Bantuan lebih cepat saat dibutuhkan" },
];

const FREE_LIMITS: Array<{ title: string; detail: string }> = [
  { title: "25 item menu", detail: "Cukup untuk menu harian kecil" },
  { title: "300 order/bulan", detail: "Kuota bulanan terbatas" },
  { title: "Antrean 20 order", detail: "Kapasitas antrean standar" },
  { title: "Retensi sprint 1 hari", detail: "Riwayat penjualan singkat" },
  { title: "Badge HeadwayBrew", detail: "Tampil di shopfront publik" },
];

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Apakah bisa coba gratis?",
    a: "Ya. Semua kedai mulai di paket FREE tanpa biaya — buat menu, terima order, dan kelola antrean langsung. Upgrade ke PRO hanya saat kedai sudah siap tumbuh.",
  },
  {
    q: "Bagaimana cara bayar?",
    a: "Pembayaran via QRIS atau transfer bank (virtual account). Setelah membayar, paket PRO aktif otomatis untuk 30 hari dan diperpanjang setiap bulan selama langganan aktif.",
  },
  {
    q: "Bisa berhenti kapan saja?",
    a: "Bisa. Batalkan langganan kapan saja dari halaman billing — tagihan bulan berikutnya berhenti otomatis dan kedai kembali ke paket FREE.",
  },
];

const priceLabel = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
}).format(PRO_PRICE_IDR);

export default async function PricingPage() {
  const session = await getSession();
  let slug: string | null = null;
  if (session) {
    const tenant = await prisma.tenant.findUnique({
      where: { id: session.tenantId },
      select: { slug: true },
    });
    slug = tenant?.slug ?? null;
  }
  const ctaHref = session && slug ? `/admin/${slug}/settings?billing=1` : "/login";

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAF8F5] text-[#141413]">
      {/* Minimalist Sticky Header (matching landing page) */}
      <header className="sticky top-0 z-50 border-b border-[#E8E4DC]/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-[#141413]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#141413] text-xs font-bold text-white">
              H
            </span>
            <span className="text-[15px] font-semibold tracking-tight">HeadwayBrew</span>
          </Link>

          <nav className="flex items-center gap-4 text-[13px] font-medium">
            <Link
              href="/"
              className="text-[#5C5A55] transition-colors hover:text-[#141413]"
            >
              Beranda
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-[#141413] px-4 py-2 text-[12.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#2A2A28]"
            >
              Daftar Kedai
            </Link>
          </nav>
        </div>
      </header>

      <main className="hero-warm-bg mx-auto w-full max-w-4xl flex-1 px-5 py-16 sm:px-8 md:py-20">
        {/* Hero Price Heading */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#E4DFD5] bg-white px-3.5 py-1 text-xs font-medium text-[#5C5A55] shadow-sm">
            HeadwayBrew PRO
          </span>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#141413] sm:text-5xl">
            {priceLabel}
            <span className="font-editorial text-2xl text-[#6E6B64] sm:text-3xl">
              {" "}
              /bulan
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5C5A55] sm:text-[15px]">
            Semua fitur untuk kedai kopi yang siap tumbuh — tanpa batas menu, tanpa
            batas order, tanpa badge. Batalkan kapan saja.
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="mt-12 rounded-3xl border border-[#DFDBD2] bg-white p-6 shadow-[0_20px_50px_-15px_rgba(20,20,19,0.08)] sm:p-10">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#78756E]">
            Termasuk di PRO
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2" data-testid="pro-benefits">
            {PRO_BENEFITS.map((benefit) => (
              <li key={benefit.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-sm text-[#141413]">
                  <span className="font-semibold">{benefit.title}</span>
                  <span className="block text-xs text-[#6E6B64]">{benefit.detail}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* FREE vs PRO Comparison */}
          <div className="mt-10 border-t border-[#ECE8E0] pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#78756E]">
              Bandingkan dengan FREE
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2" data-testid="plan-comparison">
              <div className="rounded-2xl border border-[#E8E4DC] bg-[#FAF8F5] p-5">
                <p className="text-sm font-semibold text-[#141413]">FREE</p>
                <p className="text-xs text-[#6E6B64]">Gratis selamanya</p>
                <ul className="mt-4 space-y-2.5">
                  {FREE_LIMITS.map((f) => (
                    <li
                      key={f.title}
                      className="flex items-start gap-2.5 text-sm text-[#141413]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8B3A8]" />
                      <span>
                        <span className="font-medium">{f.title}</span>
                        <span className="block text-xs text-[#6E6B64]">{f.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#DFDBD2] bg-[#F2EFE9] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[#141413]">
                    PRO — {priceLabel}/bulan
                  </p>
                  <span className="rounded-full bg-[#141413] px-2.5 py-0.5 text-[10px] font-medium text-white">
                    Populer
                  </span>
                </div>
                <p className="text-xs text-[#6E6B64]">Tanpa batas, tanpa badge</p>
                <ul className="mt-4 space-y-2.5">
                  {PRO_BENEFITS.map((b) => (
                    <li
                      key={b.title}
                      className="flex items-start gap-2.5 text-sm text-[#141413]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="font-medium">{b.title}</span>
                        <span className="block text-xs text-[#6E6B64]">{b.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-8 border-t border-[#ECE8E0] pt-7">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78756E]">
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              Cara bayar
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
              Bayar sekali, aktif 30 hari. Pembayaran diproses otomatis lewat{" "}
              <span className="font-semibold text-[#141413]">QRIS atau transfer bank</span>{" "}
              — tanpa perlu kartu, tanpa ribet. Setelah pembayaran terverifikasi, paket PRO
              aktif langsung.
            </p>
          </div>

          {/* Primary CTA */}
          <div className="mt-8 border-t border-[#ECE8E0] pt-7 text-center">
            <Link
              href={ctaHref}
              data-testid="pricing-cta"
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#141413] px-10 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#2A2A28] sm:w-auto"
            >
              Bayar sekarang
            </Link>
            <p className="mt-3 text-xs text-[#78756E]">
              Pembayaran aman via QRIS / transfer bank — tagihan bulanan berhenti otomatis
              saat dibatalkan.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <section className="mt-16" aria-label="Pertanyaan umum">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
            Pertanyaan <span className="font-editorial">umum.</span>
          </h2>
          <div className="mt-8 space-y-3" data-testid="pricing-faq">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#E8E4DC] bg-white p-5 sm:p-6"
              >
                <h3 className="text-sm font-semibold text-[#141413]">{faq.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5A55] sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
