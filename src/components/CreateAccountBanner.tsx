"use client";
import { useState } from "react";
import { Lock } from "lucide-react";

interface Props {
  tenantSlug: string;
  customerName: string;
  customerPhone: string;
  orderId: string;
}

export default function CreateAccountBanner({
  tenantSlug,
  customerName,
  customerPhone,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) return null;

  const handleRegister = async () => {
    if (password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }
    try {
      const res = await fetch("/api/customer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: tenantSlug,
          name: customerName,
          phone: customerPhone,
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal mendaftar");
      setDone(true);
      window.location.reload(); // refresh to show logged-in state
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal mendaftar");
    }
  };

  return (
    <div className="rounded-[22px] border border-[#2A3530] bg-[#19201D] p-4">
      {!showForm ? (
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#F7F7F5]">
              Simpan pesanan ini ke akun
            </p>
            <p className="mt-0.5 text-[11px] text-[#8E9B94]">
              Lihat riwayat &amp; akses lintas perangkat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0E1311] active:scale-[0.98]"
          >
            Buat Akun
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div>
            <p className="text-xs font-extrabold text-[#F7F7F5]">Buat Akun Cepat</p>
            <p className="mt-0.5 text-[11px] text-[#8E9B94] tabular-nums">
              No. HP: <span className="font-semibold text-[#F7F7F5]">{customerPhone}</span>
            </p>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8E9B94]" />
            <input
              type="password"
              placeholder="Password (min 6 karakter)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-[#2A3530] bg-[#0E1311] py-2.5 pl-9 pr-3.5 text-xs text-[#F7F7F5] placeholder:text-[#8E9B94] focus:border-[#91C668] focus:outline-none"
            />
          </div>
          {error && (
            <p className="rounded-xl bg-rose-500/15 px-3 py-1.5 text-xs text-rose-300">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleRegister}
              className="flex-1 rounded-full bg-white py-2.5 text-xs font-extrabold text-[#0E1311]"
            >
              Daftar
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-[#2A3530] bg-[#212A26] px-4 py-2.5 text-xs font-bold text-[#8E9B94]"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
