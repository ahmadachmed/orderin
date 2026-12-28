"use client";

// Self-service tenant registration (T8, PLAN section 2.3).
// POST /api/register — creates Tenant + TenantAdmin, sets session cookie.

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { validatePasswordMatch } from "@/lib/register-validation";
import { adminDashboardPath } from "@/lib/admin-api";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";

function suggestSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function checkSlug(slug: string): Promise<boolean> {
  const res = await fetch(`/api/slug-check?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) return false;
  const data = await res.json();
  return data.available === true;
}

export default function RegisterPage() {
  const router = useRouter();
  const [shopName, setShopName] = useState("");
  const [slug, setSlug] = useState("");
  const [username, setUsername] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [checkingSlug, setCheckingSlug] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const userEditedSlug = useRef(false);
  const slugCheckTimer = useRef<ReturnType<typeof setTimeout>>();

  const handleShopNameChange = useCallback((value: string) => {
    setShopName(value);
    if (!userEditedSlug.current) {
      setSlug(suggestSlug(value));
    }
  }, []);

  const handleSlugChange = useCallback((value: string) => {
    userEditedSlug.current = true;
    setSlug(value);
    if (slugCheckTimer.current) clearTimeout(slugCheckTimer.current);
    if (value.length >= 3 && SLUG_RE.test(value)) {
      setCheckingSlug(true);
      slugCheckTimer.current = setTimeout(async () => {
        const available = await checkSlug(value);
        setSlugAvailable(available);
        setCheckingSlug(false);
      }, 500);
    } else {
      setSlugAvailable(null);
      setCheckingSlug(false);
    }
  }, []);

  const slugValid = slug.length >= 3 && slug.length <= 50 && SLUG_RE.test(slug);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }
    const matchError = validatePasswordMatch(password, confirmPassword);
    if (matchError) {
      setError(matchError);
      return;
    }
    if (!EMAIL_RE.test(contactEmail)) {
      setError("Format email tidak valid");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: shopName, slug, username, contactEmail, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Registration failed");
      }
      router.push(adminDashboardPath(data.tenant.slug));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
      setBusy(false);
    }
  }

  return (
    <AuthSplitLayout
      title="Daftar Kedai"
      subtitle="Daftarkan kedai kopimu di HeadwayBrew — gratis, 0% komisi."
    >
      <form onSubmit={onSubmit} className="space-y-3.5">
        <div>
          <label htmlFor="reg-shop-name" className="block text-xs font-medium text-[#141413]">
            Nama Kedai
          </label>
          <input
            id="reg-shop-name"
            value={shopName}
            onChange={(e) => handleShopNameChange(e.target.value)}
            required
            placeholder="Kopi Senja"
            className="mt-1 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="reg-slug" className="block text-xs font-medium text-[#141413]">
            Slug
          </label>
          <input
            id="reg-slug"
            value={slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            required
            placeholder="kopi-senja"
            pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
            minLength={3}
            maxLength={50}
            className="mt-1 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
          {slug.length > 0 && (
            <span className="mt-1 inline-block text-xs">
              {!slugValid ? (
                <span className="text-rose-600">
                  Format: huruf kecil, angka, dan dash (contoh: kopi-senja)
                </span>
              ) : checkingSlug ? (
                <span className="text-[#78756E]">Mengecek...</span>
              ) : slugAvailable === true ? (
                <span className="text-emerald-700">Slug tersedia</span>
              ) : slugAvailable === false ? (
                <span className="text-rose-600">Slug sudah dipakai</span>
              ) : null}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="reg-username" className="block text-xs font-medium text-[#141413]">
            Username Admin
          </label>
          <input
            id="reg-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
            placeholder="admin_senja"
            className="mt-1 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="reg-email" className="block text-xs font-medium text-[#141413]">
            Email Kontak
          </label>
          <input
            id="reg-email"
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="kedai@example.com"
            className="mt-1 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
          <span className="mt-1 block text-[11px] text-[#78756E]">
            Email untuk notifikasi penting
          </span>
        </div>

        <div>
          <label htmlFor="reg-password" className="block text-xs font-medium text-[#141413]">
            Password Admin
          </label>
          <div className="relative mt-1">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Minimal 6 karakter"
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

        <div>
          <label
            htmlFor="reg-confirm-password"
            className="block text-xs font-medium text-[#141413]"
          >
            Konfirmasi Password
          </label>
          <input
            id="reg-confirm-password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
            placeholder="Ulangi password"
            className="mt-1 h-10 w-full rounded-xl border border-[#DFDBD2] bg-[#FAF8F5]/60 px-3.5 text-sm text-[#141413] placeholder:text-[#9A968E] focus:border-[#141413] focus:bg-white focus:outline-none"
          />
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
          {busy ? "Mendaftarkan..." : "Daftar"}
        </button>

        <p className="pt-1 text-center text-xs text-[#6E6B64]">
          Sudah punya kedai?{" "}
          <Link href="/login" className="font-semibold text-[#141413] hover:underline">
            Login di sini
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
