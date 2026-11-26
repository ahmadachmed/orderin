import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OwnerDoodleBg } from "@/components/CoffeeVectors";

/**
 * 50/50 Crisp White & Midnight Navy Owner Split (ui-prototype-v2).
 */
export function OwnerCta() {
  return (
    <section id="tentang" className="scroll-mt-24 border-b border-border">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Pure White Editorial */}
        <div className="flex flex-col items-start justify-center bg-background px-6 py-12 md:px-14 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            Untuk Pemilik Kedai Kopi
          </p>
          <h2 className="mt-2.5 mb-3.5 font-serif text-3xl font-bold leading-[1.12] text-foreground md:text-[40px]">
            Jam sibuk rapi,
            <br />
            tanpa antrean menumpuk.
          </h2>
          <p className="mb-6 max-w-[430px] text-[14.5px] leading-relaxed text-muted-foreground">
            Daftarkan kedaimu dalam 2 menit. Dapatkan halaman menu sendiri, papan
            antrean barista real-time, dan pembayaran QRIS langsung ke rekeningmu
            tanpa potongan komisi.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="rounded-[4px] px-5 py-2.5 text-sm font-semibold">
              <Link href="/register">Daftarkan Kedai Gratis</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-[4px] border-primary px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
            >
              <Link href="/pricing">Lihat Paket Harga →</Link>
            </Button>
          </div>
        </div>

        {/* Right: Midnight Navy KDS Preview + Coffee Doodle Backdrop */}
        <div className="relative flex flex-col justify-center gap-3.5 overflow-hidden bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-14">
          <OwnerDoodleBg />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[11.5px] tracking-[0.06em] opacity-80">
              LIVE BARISTA KDS PREVIEW
            </span>
            <span className="font-mono text-[11px] opacity-75">● 5s Sync</span>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 rounded-[6px] bg-card px-4 py-3.5 text-card-foreground">
            <div>
              <div className="mb-0.5 flex items-center gap-2">
                <span className="font-mono text-[11.5px] text-muted-foreground">#A4F82C</span>
                <span className="text-[11px] font-semibold text-success">● Lunas · QRIS</span>
              </div>
              <div className="text-[15px] font-bold">2× Es Kopi Susu Aren</div>
              <div className="text-xs text-muted-foreground">Rina Wulandari · 2m lalu</div>
            </div>
            <span className="rounded-[4px] bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
              Racik →
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 rounded-[6px] border border-white/15 bg-white/10 px-4 py-3.5 text-primary-foreground">
            <div>
              <div className="mb-0.5 flex items-center gap-2">
                <span className="font-mono text-[11.5px] opacity-70">#D9E41A</span>
                <span className="rounded-[3px] bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                  PIN 4829
                </span>
              </div>
              <div className="text-[14.5px] font-semibold">1× V60 Toraja Sapan</div>
              <div className="text-xs opacity-75">Ahmad Ilham · Siap di meja pickup</div>
            </div>
            <span className="font-mono text-[11.5px]">SIAP ✓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
