import Link from "next/link";
import { Reveal } from "@/components/landing/Reveal";

/**
 * Full-width Barista & Shop Showcase ("Fokus pada yang penting.") +
 * 4-column summary row + registration CTA (/register).
 */
export function OwnerCta() {
  return (
    <section id="barista" className="scroll-mt-24 bg-white px-5 pb-20 pt-16 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
                Fokus pada <span className="font-editorial">yang penting.</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#5C5A55]">
                Untuk pemilik kedai &amp; barista: kelola antrean masuk, ubah status
                seduhan, dan verifikasi PIN pickup dalam satu tampilan desktop yang rapi.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#141413] px-5 py-2.5 text-[13px] font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2A2A28] active:scale-[0.98]"
            >
              Daftarkan Kedaimu
            </Link>
          </div>
        </Reveal>

        {/* Full-width Barista Board Mockup */}
        <Reveal delayMs={80}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#DFDBD2] bg-white shadow-[0_20px_50px_-15px_rgba(20,20,19,0.1)]">
            <div className="flex items-center justify-between border-b border-[#ECE8E0] bg-[#FAF9F6] px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5E0D6]" />
              </div>
              <div className="text-[11px] text-[#78756E]">Dashboard Barista — Kopi Senja</div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                Kedai Buka
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#EFECE6] md:grid-cols-3 md:divide-x md:divide-y-0">
              {/* Column 1: Masuk */}
              <div className="p-4">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>Pesanan Masuk</span>
                  <span className="rounded-full bg-[#EFECE5] px-2 py-0.5 text-[11px]">2</span>
                </div>
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-[#EFECE6] bg-[#FAF8F5] p-3 transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="flex justify-between text-xs font-semibold text-[#141413]">
                      <span>#ORD-4823 · Rina</span>
                      <span>Rp 24k</span>
                    </div>
                    <div className="mt-1 text-[11px] text-[#6E6B64]">1x Es Kopi Susu Aren</div>
                  </div>
                  <div className="rounded-xl border border-[#EFECE6] bg-[#FAF8F5] p-3 transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="flex justify-between text-xs font-semibold text-[#141413]">
                      <span>#ORD-4824 · Budi</span>
                      <span>Rp 42k</span>
                    </div>
                    <div className="mt-1 text-[11px] text-[#6E6B64]">2x Americano Dingin</div>
                  </div>
                </div>
              </div>

              {/* Column 2: Diracik */}
              <div className="p-4">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>Sedang Diracik</span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-800">
                    1
                  </span>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3 transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex justify-between text-xs font-semibold text-[#141413]">
                    <span>#ORD-4821 · Andi</span>
                    <span>PIN 4829</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#6E6B64]">
                    2x Es Kopi Susu Aren (Less Ice)
                  </div>
                  <div className="mt-3 rounded-lg bg-[#141413] py-1.5 text-center text-[11px] font-medium text-white">
                    Tandai Siap Diambil
                  </div>
                </div>
              </div>

              {/* Column 3: Siap Diambil */}
              <div className="p-4">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>Siap Diambil</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] text-emerald-800">
                    1
                  </span>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3 transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="flex justify-between text-xs font-semibold text-[#141413]">
                    <span>#ORD-4819 · Sari</span>
                    <span>PIN 9104</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#6E6B64]">1x Matcha Latte</div>
                  <div className="mt-3 rounded-lg border border-emerald-300 bg-white py-1.5 text-center text-[11px] font-medium text-emerald-800">
                    Verifikasi PIN &amp; Selesai
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4-Column Summary Row */}
        <Reveal delayMs={120}>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <span className="inline-block rounded-md bg-[#EFECE5] px-2 py-0.5 text-[11px] font-semibold text-[#141413]">
                0% Komisi
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                Margin kedai tetap utuh. Tidak ada potongan per transaksi.
              </p>
            </div>
            <div>
              <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                Real-time
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                Estimasi antrean dan status pesanan ter-update otomatis.
              </p>
            </div>
            <div>
              <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                PIN 4 Digit
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                Serah terima minuman cepat dan aman tanpa salah ambil.
              </p>
            </div>
            <div>
              <span className="inline-block rounded-md bg-stone-200 px-2 py-0.5 text-[11px] font-semibold text-stone-800">
                Multi-tenant
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5A55]">
                Setiap kedai punya link &amp; pengaturan jam operasional sendiri.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
