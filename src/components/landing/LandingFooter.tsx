import Link from "next/link";

/**
 * Minimalist warm-stone footer. Keeps /register ("Daftar Kedai") and /pricing,
 * and omits owner /login link per customer-only landing convention.
 */
export function LandingFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-[#ECE8E0] bg-[#FAF8F5] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-[#6E6B64] sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[#141413] text-[10px] font-bold text-white">
            H
          </span>
          <span className="font-semibold text-[#141413]">HeadwayBrew</span>
          <span>· Pesan Kopi Tanpa Antre</span>
        </div>
        <nav className="flex flex-wrap justify-center gap-5">
          <Link href="#how-it-works" className="transition-colors hover:text-[#141413]">
            Cara Kerja
          </Link>
          <Link href="/pricing" className="transition-colors hover:text-[#141413]">
            Harga
          </Link>
          <Link href="/register" className="transition-colors hover:text-[#141413]">
            Daftar Kedai
          </Link>
        </nav>
        <div>&copy; {year} HeadwayBrew. Semua hak dilindungi.</div>
      </div>
    </footer>
  );
}
