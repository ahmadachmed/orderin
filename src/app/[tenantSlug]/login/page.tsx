"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Phone, Lock } from "lucide-react";

function CustomerLoginForm() {
  const params = useParams<{ tenantSlug: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tenantSlug = params.tenantSlug;

  const rawNext = searchParams.get("next");
  const next =
    rawNext && /^[a-zA-Z0-9/_-]+$/.test(rawNext) && !rawNext.startsWith("//")
      ? rawNext
      : "account/orders";

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/customer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: tenantSlug, phone: phone.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal masuk");
      router.push(`/${tenantSlug}/${next}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk");
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#0E1311] px-4 pb-10 pt-4 text-[#F7F7F5]">
      <header className="mb-6 flex items-center justify-between">
        <Link
          href={`/${tenantSlug}/order`}
          aria-label="Kembali ke menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] text-[#F7F7F5] transition-colors hover:bg-[#212A26]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="font-display text-xl tracking-tight text-[#F7F7F5]">
          Akun Pelanggan
        </h1>
        <div className="w-10" />
      </header>

      <div className="flex flex-1 items-center justify-center pb-8">
        <div className="w-full rounded-[24px] border border-[#2A3530] bg-[#19201D] p-5">
          <h2 className="font-display text-2xl tracking-tight text-[#F7F7F5]">
            Masuk untuk lihat riwayat
          </h2>
          <p className="mt-1 text-xs text-[#8E9B94]">
            Simpan nama, no. HP, dan pantau semua pesananmu di kedai ini.
          </p>

          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E9B94]" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Nomor HP (mis. 0812xxxx)"
                className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-3 pl-10 pr-4 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
                autoComplete="tel"
                required
              />
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E9B94]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-3 pl-10 pr-4 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-white py-3.5 text-sm font-extrabold text-[#0E1311] active:scale-[0.98] disabled:opacity-50"
            >
              {busy ? "Masuk…" : "Masuk"}
            </button>

            <div className="flex items-center justify-between gap-2 pt-2 text-xs">
              <Link
                href={`/${tenantSlug}/order`}
                className="font-semibold text-[#8E9B94] hover:text-[#F7F7F5]"
              >
                Lanjut sebagai tamu
              </Link>
              <Link
                href={`/${tenantSlug}/register`}
                className="font-bold text-[#91C668] hover:underline"
              >
                Buat akun baru
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function CustomerLoginPage() {
  return (
    <Suspense fallback={null}>
      <CustomerLoginForm />
    </Suspense>
  );
}
