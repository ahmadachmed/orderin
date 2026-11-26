import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { effectiveOpen } from "@/lib/open";
import { ArchedWordmark } from "@/components/CoffeeVectors";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { OwnerCta } from "@/components/landing/OwnerCta";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { Button } from "@/components/ui/button";
import PopularShops, { getPopularShops } from "@/components/landing/PopularShops";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const MARQUEE_ITEMS = [
  "Pesan kopi langsung dari browser",
  "Estimasi antrean real-time",
  "Bayar QRIS langsung ke kedai · 0% komisi",
  "Ambil cepat pakai PIN 4 digit",
];

/**
 * Monochrome Midnight Navy & Pure White Editorial Landing Page (ui-prototype-v2).
 */
export default async function Home() {
  const tenants = await prisma.tenant.findMany({
    orderBy: { name: "asc" },
    select: {
      slug: true,
      name: true,
      address: true,
      phone: true,
      isOpen: true,
      openTime: true,
      closeTime: true,
      timezone: true,
      isOpenOverrideUntil: true,
    },
  });

  const openCount = tenants.reduce(
    (count, tenant) => (effectiveOpen(tenant) ? count + 1 : count),
    0,
  );

  const popularShops = await getPopularShops(prisma);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      {/* 1. Quiet Crisp Navy Marquee Strip */}
      <div className="select-none overflow-hidden bg-primary py-1.5 text-primary-foreground">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 pr-5 text-[11.5px] font-medium tracking-[0.04em] whitespace-nowrap"
            >
              <span>{i === 0 || i === 4 ? `${openCount} kedai buka sekarang` : item}</span>
              <span className="opacity-40">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Minimal Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[70px] w-full max-w-[1120px] items-center justify-between gap-4 px-6 md:px-10">
          <nav className="hidden items-center gap-7 text-[13.5px] font-medium md:flex">
            <a href="#popular" className="hover:underline hover:underline-offset-4">
              Kedai Populer
            </a>
            <a href="#how-it-works" className="hover:underline hover:underline-offset-4">
              Cara Kerja
            </a>
            <Link href="/pricing" className="hover:underline hover:underline-offset-4">
              Harga
            </Link>
          </nav>

          <Link href="/" aria-label="HeadwayBrew" className="inline-flex items-center">
            <ArchedWordmark id="nav-arch" width={142} height={36} />
          </Link>

          <div className="flex items-center gap-2.5">
            <a
              href="#shop-search"
              className="hidden rounded-[4px] px-3 py-1.5 text-[12.5px] font-semibold text-foreground hover:bg-muted sm:inline-flex"
            >
              Lacak Pesanan
            </a>
            <Button
              asChild
              size="sm"
              className="rounded-[4px] px-3.5 py-2 text-[12.5px] font-semibold"
            >
              <Link href="/register">Daftar Kedai</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <Hero openCount={openCount} tenants={tenants} />
        <PopularShops shops={popularShops} />
        <HowItWorks />
        <OwnerCta />
      </main>

      <LandingFooter />
    </div>
  );
}
