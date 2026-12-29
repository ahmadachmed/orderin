import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fjalla_One } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const fjallaOne = Fjalla_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Absolute URL base for public links (env-driven, defaults to production). */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? "https://headwaybrew.com";

// Mono fallback for code (kept from the pre-design-system stack).
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HeadwayBrew — Pesan Kopi, Skip Antre",
  description:
    "Pesan kopi langsung dari browser, cek estimasi antrean real-time, bayar QRIS 0% komisi, dan ambil pakai PIN 4 digit.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "HeadwayBrew",
    title: "HeadwayBrew — Pesan Kopi, Skip Antre",
    description:
      "Pesan kopi langsung dari browser, cek estimasi antrean real-time, bayar QRIS 0% komisi, dan ambil pakai PIN 4 digit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HeadwayBrew — Pesan Kopi, Skip Antre",
    description:
      "Pesan kopi langsung dari browser, cek estimasi antrean real-time, bayar QRIS 0% komisi, dan ambil pakai PIN 4 digit.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${plusJakartaSans.variable} ${fjallaOne.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
