"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User, Phone, Lock } from "lucide-react";

export default function CustomerRegisterPage() {
  const params = useParams<{ tenantSlug: string }>();
  const router = useRouter();
  const tenantSlug = params.tenantSlug;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Nama dan nomor HP wajib diisi.");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }
    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak sama");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/customer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: tenantSlug,
          name: name.trim(),
          phone: phone.trim(),
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal mendaftar");
      router.push(`/${tenantSlug}/account/orders`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mendaftar");
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#0E1311] px-4 pb-10 pt-4 text-[#F7F7F5]">
      <header className="mb-6 flex items-center justify-between">
        <Link
          href={`/${tenantSlug}/login`}
          aria-label="Kembali ke login"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] text-[#F7F7F5] transition-colors hover:bg-[#212A26]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="font-display text-xl tracking-tight text-[#F7F7F5]">
          Daftar Akun
        </h1>
        <div className="w-10" />
      </header>

      <div className="flex flex-1 items-center justify-center pb-8">
        <div className="w-full rounded-[24px] border border-[#2A3530] bg-[#19201D] p-5">
          <h2 className="font-display text-2xl tracking-tight text-[#F7F7F5]">
            Buat Akun Pelanggan
          </h2>
          <p className="mt-1 text-xs text-[#8E9B94]">
            Dapatkan riwayat pesanan dan checkout lebih cepat.
          </p>

          <form onSubmit={onSubmit} className="mt-5 space-y-3">
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E9B94]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-3 pl-10 pr-4 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
                autoComplete="name"
                required
              />
            </div>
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
                placeholder="Password (min 6 karakter)"
                className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-3 pl-10 pr-4 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E9B94]" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Konfirmasi password"
                className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-3 pl-10 pr-4 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
                autoComplete="new-password"
                minLength={6}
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
              {busy ? "Mendaftarkan…" : "Daftar"}
            </button>

            <p className="pt-2 text-center text-xs text-[#8E9B94]">
              Sudah punya akun?{" "}
              <Link
                href={`/${tenantSlug}/login`}
                className="font-bold text-[#91C668] hover:underline"
              >
                Masuk
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
