import ShopSearchForm, { type ShopTenant } from "@/components/ShopSearchForm";
import { HeroAppVector } from "@/components/CoffeeVectors";

interface HeroProps {
  openCount: number;
  tenants: ShopTenant[];
}

/**
 * Monochrome Navy & White Gallery Hero (ui-prototype-v2).
 * Keeps #search-box glow target and #shop-search anchor for Lacak Pesanan E2E.
 */
export function Hero({ openCount, tenants }: HeroProps) {
  return (
    <section className="border-b border-border bg-background px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Editorial serif headline + crisp search box */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span>{openCount} Kedai Buka Sekarang</span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-[54px]">
            Pesan kopi dulu,
            <br />
            ambil pas baru diseduh.
          </h1>

          <p className="max-w-[460px] text-[15px] leading-relaxed text-muted-foreground">
            Lihat panjang antrean dan estimasi waktu tunggu sebelum melangkah.
            Pesan langsung dari browser, bayar QRIS, lalu tunjukkan PIN 4 digit di meja pickup.
          </p>

          <div id="search-box" className="scroll-mt-24">
            <ShopSearchForm tenants={tenants} />
          </div>

          <p className="text-xs text-muted-foreground">
            Sudah pesan?{" "}
            <a
              href="#shop-search"
              className="font-semibold text-foreground underline underline-offset-4"
            >
              Lacak Pesanan
            </a>{" "}
            — cari kedai lalu buka halaman lacak di halaman kedai.
          </p>
        </div>

        {/* Right: Monochrome Midnight Navy App & Cup Illustration */}
        <div className="order-first flex justify-center md:order-last">
          <HeroAppVector />
        </div>
      </div>
    </section>
  );
}
