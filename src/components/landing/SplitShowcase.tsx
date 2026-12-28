import { Reveal } from "@/components/landing/Reveal";

/**
 * Social proof strip, split feature showcase ("Langsung dari browser kamu."),
 * editorial pull quote, and high-contrast dark showcase block.
 */
export function SplitShowcase() {
  return (
    <>
      {/* Social Proof Strip */}
      <section
        id="kedai"
        className="border-y border-[#EFECE6] bg-white px-5 py-10 text-center sm:px-8"
      >
        <Reveal>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#5C5A55]">
            Dipercaya oleh berbagai kedai kopi independen di Indonesia:{" "}
            <span className="font-semibold text-[#141413]">Kopi Senja</span>,{" "}
            <span className="font-semibold text-[#141413]">Ruang Seduh</span>,{" "}
            <span className="font-semibold text-[#141413]">Kedai Nusantara</span>,{" "}
            <span className="font-semibold text-[#141413]">Roastery Kita</span>, dan{" "}
            <span className="font-semibold text-[#141413]">Sudut Kopi</span>.
          </p>
        </Reveal>
      </section>

      {/* Split Feature Section */}
      <section id="widget" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Cropped App Widget Preview */}
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#E8E4DC] bg-[#F2EFE9] p-6 sm:p-8">
              <div className="mx-auto max-w-sm rounded-2xl border border-[#E0DCD3] bg-white p-5 shadow-lg transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-xs font-semibold text-[#141413]">Ruang Seduh</span>
                  </div>
                  <span className="text-[11px] text-[#78756E]">Antrean: 2</span>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 transition-colors hover:bg-[#F2EFE9]">
                    <div>
                      <div className="text-xs font-semibold text-[#141413]">Kopi Susu Ruang</div>
                      <div className="text-[11px] text-[#78756E]">Ice · Normal Sugar</div>
                    </div>
                    <span className="rounded-full bg-[#141413] px-2.5 py-1 text-[11px] font-medium text-white">
                      + Rp 22k
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 transition-colors hover:bg-[#F2EFE9]">
                    <div>
                      <div className="text-xs font-semibold text-[#141413]">V60 Gayo Natural</div>
                      <div className="text-[11px] text-[#78756E]">Hot · Manual Brew</div>
                    </div>
                    <span className="rounded-full bg-[#141413] px-2.5 py-1 text-[11px] font-medium text-white">
                      + Rp 28k
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-emerald-900">Estimasi siap: 13:42</span>
                  <span className="font-semibold text-emerald-700">Checkout &rarr;</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Title + 5 Stacked Feature Rows */}
          <Reveal delayMs={100}>
            <div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#141413] sm:text-4xl">
                Langsung dari <span className="font-editorial">browser kamu.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
                Tanpa install aplikasi, tanpa daftar akun ribet. Buka link kedai, cek
                antrean, pesan, dan pantau status seduhan dari satu halaman.
              </p>

              <div className="mt-7 divide-y divide-[#ECE8E0] border-t border-[#ECE8E0]">
                <div className="py-3.5">
                  <div className="text-xs font-semibold text-[#141413]">Estimasi Antrean Live</div>
                  <p className="mt-0.5 text-xs text-[#6E6B64]">
                    Lihat jumlah gelas aktif dan perkiraan menit tunggu sebelum memesan.
                  </p>
                </div>
                <div className="py-3.5">
                  <div className="text-xs font-semibold text-[#141413]">0% Biaya Komisi</div>
                  <p className="mt-0.5 text-xs text-[#6E6B64]">
                    Harga menu sama persis dengan di kasir kedai, bayar langsung via QRIS.
                  </p>
                </div>
                <div className="py-3.5">
                  <div className="text-xs font-semibold text-[#141413]">
                    PIN 4 Digit Anti-Tertukar
                  </div>
                  <p className="mt-0.5 text-xs text-[#6E6B64]">
                    Setiap pesanan punya PIN unik untuk verifikasi cepat di meja pickup.
                  </p>
                </div>
                <div className="py-3.5">
                  <div className="text-xs font-semibold text-[#141413]">Jam Buka Otomatis</div>
                  <p className="mt-0.5 text-xs text-[#6E6B64]">
                    Status buka/tutup kedai sinkron real-time dengan jadwal barista.
                  </p>
                </div>
                <div className="py-3.5">
                  <div className="text-xs font-semibold text-[#141413]">
                    Riwayat &amp; Lacak Tanpa Login
                  </div>
                  <p className="mt-0.5 text-xs text-[#6E6B64]">
                    Cukup simpan kode pesanan atau cari lewat nama kedai.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Pull Quote #1 */}
      <section className="bg-white px-5 py-14 text-center sm:px-8">
        <Reveal>
          <blockquote className="font-editorial mx-auto max-w-2xl text-2xl leading-snug text-[#9A968E] sm:text-3xl">
            &ldquo;Tujuannya sederhana: jangan biarkan waktu istirahatmu habis cuma buat
            berdiri di depan kasir.&rdquo;
          </blockquote>
        </Reveal>
      </section>

      {/* Dark Showcase Block */}
      <section className="bg-white px-5 pb-20 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#111110] p-8 text-white sm:p-12">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-stone-300">
                  Live Queue Engine
                </span>
                <h3 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
                  Sinkron detik-demi-detik dengan{" "}
                  <span className="font-editorial text-stone-300">meja barista.</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400">
                  Begitu pembayaran QRIS terkonfirmasi, pesanan langsung masuk ke antrean
                  barista. Saat status berubah ke Siap Diambil, halamanmu ikut ter-update
                  otomatis.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#1B1B19] p-5">
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>Status Pesanan #ORD-4821</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    Live
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 transition-colors hover:bg-white/10">
                    <span className="text-stone-300">1. Pembayaran Diterima</span>
                    <span className="text-emerald-400">13:34</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 ring-1 ring-emerald-500/40">
                    <span className="font-medium text-white">2. Sedang Diracik Barista</span>
                    <span className="text-amber-300">Posisi #1</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 opacity-60 transition-opacity hover:opacity-85">
                    <span className="text-stone-400">3. Siap Diambil (PIN 4829)</span>
                    <span className="text-stone-500">~2 mnt</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
