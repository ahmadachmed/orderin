import { Search } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";

/**
 * Asymmetric 2-column Bento Grid ("Dirancang untuk ritme harian.") + Pull Quote #2.
 */
export function Features() {
  return (
    <>
      <section id="fitur" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">
              Dirancang untuk <span className="font-editorial">ritme harian.</span>
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Row 1: Wide (7) + Narrow (5) */}
            <Reveal delayMs={0} className="md:col-span-7">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">
                  Cari kedai &amp; cek jam buka
                </div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Filter kedai yang sedang buka di sekitarmu dalam hitungan detik.
                </p>
                <div className="mt-5 rounded-2xl border border-[#E2DDD3] bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2 rounded-lg border border-[#E8E4DC] bg-[#FAF8F5] px-3 py-2 text-xs text-[#78756E]">
                    <Search className="h-3.5 w-3.5 shrink-0" />
                    <span>Cari &ldquo;Kopi Senja&rdquo; atau &ldquo;Ruang Seduh&rdquo;...</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#141413]">
                    <span className="rounded-full bg-[#EFECE5] px-2.5 py-1 font-medium">
                      Kopi Senja · Buka
                    </span>
                    <span className="rounded-full bg-[#EFECE5] px-2.5 py-1 font-medium">
                      Ruang Seduh · Buka
                    </span>
                    <span className="rounded-full bg-[#F6F4EF] px-2.5 py-1 text-[#78756E]">
                      Sudut Kopi · Tutup
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="md:col-span-5">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">Catatan rasa fleksibel</div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Atur level es, gula, atau extra shot per item.
                </p>
                <div className="mt-5 rounded-2xl border border-[#E2DDD3] bg-white p-4 shadow-sm">
                  <div className="rounded-xl bg-[#FAF8F5] p-3 text-xs text-[#141413]">
                    &ldquo;Es batu sedikit, gula arennya setengah aja ya kak.&rdquo;
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Row 2: Narrow (5) + Wide (7) */}
            <Reveal delayMs={100} className="md:col-span-5">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">Tanpa antre kasir</div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Bayar dari meja kerja atau di perjalanan.
                </p>
                <div className="mt-5 rounded-2xl border border-[#E2DDD3] bg-white p-4 shadow-sm">
                  <div className="rounded-xl bg-[#FAF8F5] px-3 py-2 text-xs text-[#5C5A55]">
                    QRIS terverifikasi otomatis · Rp 24.000
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={170} className="md:col-span-7">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">
                  Update status tanpa tanya barista
                </div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Status bergerak otomatis dari Menunggu, Diseduh, hingga Siap Diambil.
                </p>
                <div className="mt-5 space-y-2 rounded-2xl border border-[#E2DDD3] bg-white p-4 shadow-sm">
                  <div className="w-fit rounded-xl bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#5C5A55]">
                    Pesanan #ORD-4821 sudah masuk?
                  </div>
                  <div className="ml-auto w-fit rounded-xl bg-[#141413] px-3 py-1.5 text-xs text-white">
                    Sedang diseduh, siap dalam ~3 menit.
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Row 3: 6 + 6 */}
            <Reveal delayMs={120} className="md:col-span-6">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">Pickup cepat pakai PIN</div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Tunjukkan 4 digit PIN ke barista, ambil gelas, langsung jalan.
                </p>
                <div className="mt-5 rounded-2xl border border-[#E2DDD3] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6E6B64]">PIN Pickup</span>
                    <span className="rounded-lg bg-[#141413] px-3 py-1 font-mono text-sm font-bold tracking-widest text-white">
                      4829
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={190} className="md:col-span-6">
              <div className="h-full rounded-3xl bg-[#F2EFE9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,20,19,0.12)] sm:p-7">
                <div className="text-sm font-semibold text-[#141413]">
                  Multi-kedai dalam satu platform
                </div>
                <p className="mt-1 text-xs text-[#6E6B64]">
                  Setiap kedai punya halaman khusus (`orderin.id/slug-kedai`).
                </p>
                <div className="mt-5 flex flex-wrap gap-2 rounded-2xl border border-[#E2DDD3] bg-white p-4 text-[#141413] shadow-sm">
                  <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium">
                    /kopi-senja
                  </span>
                  <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium">
                    /ruang-seduh
                  </span>
                  <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium">
                    /sudut-kopi
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Pull Quote #2 */}
      <section className="bg-white px-5 py-14 text-center sm:px-8">
        <Reveal>
          <blockquote className="font-editorial mx-auto max-w-2xl text-2xl leading-snug text-[#9A968E] sm:text-3xl">
            &ldquo;Daripada pelanggan bingung menunggu tanpa kepastian, berikan estimasi
            real-time dan biarkan mereka datang tepat waktu.&rdquo;
          </blockquote>
        </Reveal>
      </section>
    </>
  );
}
