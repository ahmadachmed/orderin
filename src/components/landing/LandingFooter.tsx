import Link from "next/link";
import { ArchedWordmark, FooterJarVector } from "@/components/CoffeeVectors";

/**
 * Editorial Footer (ui-prototype-v2):
 * Arched serif wordmark + quick search anchor, centered monochrome jar, clean link columns.
 */
export function LandingFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-background px-6 py-14 md:px-10">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 md:grid-cols-[1.15fr_0.9fr_1fr]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <ArchedWordmark id="footer-arch" width={150} height={42} className="mb-2" />
          <h3 className="font-serif text-2xl font-bold text-foreground">
            Pesan tanpa antre
          </h3>
          <p className="mt-1.5 text-[12.5px] text-muted-foreground">
            &copy; {year} HeadwayBrew. Semua hak dilindungi.
          </p>
        </div>

        <div className="flex justify-center">
          <FooterJarVector />
        </div>

        <div className="grid grid-cols-2 gap-8 text-left">
          <div>
            <h4 className="mb-2.5 font-serif text-sm font-bold text-foreground">Pesan</h4>
            <div className="flex flex-col gap-1.5 text-[13px] text-muted-foreground">
              <a href="#search-box" className="hover:text-foreground hover:underline">
                Semua Kedai
              </a>
              <a href="#popular" className="hover:text-foreground hover:underline">
                Paling Populer
              </a>
              <a href="#how-it-works" className="hover:text-foreground hover:underline">
                Cara Kerja
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-2.5 font-serif text-sm font-bold text-foreground">Untuk Kedai</h4>
            <div className="flex flex-col gap-1.5 text-[13px] text-muted-foreground">
              <Link href="/register" className="hover:text-foreground hover:underline">
                Daftar Kedai
              </Link>
              <Link href="/pricing" className="hover:text-foreground hover:underline">
                Harga
              </Link>
              <Link href="/login" className="hover:text-foreground hover:underline">
                Login Barista
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
