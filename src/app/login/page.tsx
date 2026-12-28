"use client";

// Owner (admin) login — /login (issue #141).
// Landing = customer-only; kedai owners sign in here. POST /api/admin/auth
// (slug + username + password -> HMAC session cookie); on success the owner
// lands on their dashboard. Probe GET /api/admin/auth on mount: a valid
// session skips the form and redirects straight to the dashboard.

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { adminDashboardPath, probeAdminSession } from "@/lib/admin-api";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";

const LAST_SLUG_KEY = "headwaybrew:last-tenant-slug";

function readLastSlug(): string | null {
  try {
    return window.localStorage.getItem(LAST_SLUG_KEY);
  } catch {
    return null;
  }
}

function writeLastSlug(slug: string) {
  try {
    window.localStorage.setItem(LAST_SLUG_KEY, slug);
  } catch {
    // private mode etc. — non-fatal
  }
}

export default function OwnerLoginPage() {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [probing, setProbing] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ok = await probeAdminSession();
      if (cancelled) return;
      if (ok) {
        const lastSlug = readLastSlug();
        if (lastSlug) {
          router.push(adminDashboardPath(lastSlug));
          router.refresh();
          return;
        }
      }
      setProbing(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Gagal masuk");
      writeLastSlug(data.tenant.slug);
      router.push(adminDashboardPath(data.tenant.slug));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk");
      setBusy(false);
    }
  }

  if (probing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] text-[#141413]">
        <div className="flex flex-col items-center gap-3 text-sm text-[#6E6B64]">
          <span className="h-7 w-7 animate-spin rounded-full border-2 border-[#DFDBD2] border-t-[#141413]" />
          Memeriksa sesi...
        </div>
      </div>
    );
  }

  return (
    <AuthSplitLayout
      title="Login Pemilik Kedai"
      subtitle="Masuk untuk mengelola menu, antrean, dan pesanan kedaimu."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-slug"
            className="block text-xs font-medium text-[#141413]"
          >
            Slug Kedai
          </label>
          <input
            id="login-slug"
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="kopi-senja"
            autoComplete="off"
            required
            className="mt-1.5 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="login-username"
            className="block text-xs font-medium text-[#141413]"
          >
            Username
          </label>
          <input
            id="login-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username"
            autoComplete="username"
            required
            className="mt-1.5 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-xs font-medium text-[#141413]"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              autoComplete="current-password"
              required
              className="h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 pl-3.5 pr-10 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78756E] hover:text-[#141413]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-2 h-10 w-full rounded-full bg-[#141413] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#2A2A28] disabled:opacity-50"
        >
          {busy ? "Masuk..." : "Masuk"}
        </button>

        <p className="pt-2 text-center text-xs text-[#6E6B64]">
          Belum punya kedai?{" "}
          <Link href="/register" className="font-semibold text-[#141413] hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
