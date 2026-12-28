import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { SplitShowcase } from "@/components/landing/SplitShowcase";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { OwnerCta } from "@/components/landing/OwnerCta";
import { LandingFooter } from "@/components/landing/LandingFooter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * UserJot-inspired editorial landing page for HeadwayBrew / OrderIn.
 * Pure static marketing page with zero database or API hits.
 */
export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF8F5] text-[#141413]">
      {/* Minimalist Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E8E4DC]/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-[#141413]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#141413] text-xs font-bold text-white">
              H
            </span>
            <span className="text-[15px] font-semibold tracking-tight">HeadwayBrew</span>
          </Link>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-[#5C5A55] md:flex">
            <a href="#widget" className="transition-colors hover:text-[#141413]">
              Shopfront
            </a>
            <a href="#fitur" className="transition-colors hover:text-[#141413]">
              Fitur
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-[#141413]">
              Cara Kerja
            </a>
            <a href="#barista" className="transition-colors hover:text-[#141413]">
              Untuk Kedai
            </a>
            <Link href="/pricing" className="transition-colors hover:text-[#141413]">
              Harga
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/pricing"
              className="hidden text-[13px] font-medium text-[#5C5A55] transition-colors hover:text-[#141413] sm:inline-block"
            >
              Harga
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-[#141413] px-4 py-2 text-[12.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#2A2A28]"
            >
              Daftar Kedai
            </Link>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <SplitShowcase />
        <Features />
        <HowItWorks />
        <OwnerCta />
      </main>

      <LandingFooter />
    </div>
  );
}
