"use client";

/**
 * Landing search card + tenant grid filter.
 * Monochrome Midnight Navy (#11223E) on Pure White (#FFFFFF) per ui-prototype-v2.
 */
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatOperatingHours } from "@/lib/time";
import { effectiveOpen } from "@/lib/open";
import { DrinkVector, pickDrinkVector } from "@/components/CoffeeVectors";

/** Same pattern as src/app/api/slug-check/route.ts (T8). */
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Lowercase, trim, spaces → '-', drop anything outside [a-z0-9-]. */
export function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

/** Tenant shape the landing search + grid need (subset of TenantSummary). */
export interface ShopTenant {
  slug: string;
  name: string;
  address: string | null;
  isOpen: boolean;
  phone?: string | null;
  openTime?: string;
  closeTime?: string;
  timezone?: string | null;
  isOpenOverrideUntil?: string | Date | null;
}

/** Live filter: name (case-insensitive substring) OR normalized-slug substring. */
export function filterTenants(tenants: ShopTenant[], raw: string): ShopTenant[] {
  const q = raw.trim().toLowerCase();
  if (!q) return tenants;
  const slug = normalizeSlug(q);
  return tenants.filter(
    (t) =>
      t.name.toLowerCase().includes(q) || (slug.length > 0 && t.slug.includes(slug))
  );
}

/**
 * Operating-hours label for the landing card.
 */
export function formatHoursLabel(
  open: string,
  close: string,
  timezone: string | null | undefined,
  phone?: string | null,
): string {
  const suffix = ` · ${phone ?? "—"}`;
  if (!timezone) return `Buka ${open}–${close} UTC${suffix}`;
  let valid = true;
  try {
    Intl.DateTimeFormat("en-GB", { timeZone: timezone });
  } catch {
    valid = false;
  }
  if (!valid) return `Buka ${open}–${close} UTC${suffix}`;
  const { openDisplay, closeDisplay, isOvernight } = formatOperatingHours(
    open,
    close,
    timezone,
  );
  return `Buka ${openDisplay}–${closeDisplay}${isOvernight ? " besok" : ""}${suffix}`;
}

/**
 * Open/closed badge consistent with shop page (`effectiveOpen`).
 */
export function isShopOpen(t: ShopTenant, now: Date = new Date()): boolean {
  const { openTime, closeTime } = t;
  if (!openTime || !closeTime) return t.isOpen;
  return (
    t.isOpen &&
    effectiveOpen(
      {
        isOpen: t.isOpen,
        openTime,
        closeTime,
        isOpenOverrideUntil: t.isOpenOverrideUntil ?? null,
      },
      now,
    )
  );
}

interface ShopSearchFormProps {
  tenants: ShopTenant[];
}

export default function ShopSearchForm({ tenants }: ShopSearchFormProps) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const visible = filterTenants(tenants, value);
  const suggestions = value.trim() ? visible.slice(0, 5) : [];

  function handleSuggestionClick(slug: string) {
    setError(null);
    router.push(`/${slug}`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const slug = normalizeSlug(value);

    if (!slug) {
      setError("Masukkan nama kedai dulu.");
      return;
    }
    if (slug.length < 3 || slug.length > 50 || !SLUG_RE.test(slug)) {
      setError("Nama kedai tidak valid — minimal 3 karakter (huruf kecil, angka, atau dash).");
      return;
    }

    const q = value.trim().toLowerCase();
    const exact = tenants.filter(
      (t) => t.slug === slug || t.name.toLowerCase() === q
    );

    if (exact.length === 1) {
      setError(null);
      router.push(`/${exact[0].slug}`);
      return;
    }
    if (visible.length === 0) {
      setError("Kedai tidak ditemukan");
      return;
    }
    setError(null);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Reference Input Box: Crisp 1px Navy border + Solid Navy Submit button */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5">
        <label
          htmlFor="shop-search"
          className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
        >
          Masukkan Nama Kedai
        </label>
        <div className="flex overflow-hidden rounded-[4px] border border-primary bg-background">
          <Input
            id="shop-search"
            placeholder="kopi-senja"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            className="h-12 flex-1 rounded-none border-0 bg-transparent px-4 text-sm text-foreground shadow-none focus-visible:ring-0"
          />
          <Button
            type="submit"
            className="h-12 shrink-0 rounded-none bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <span>Lanjut</span>
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        {suggestions.length > 0 ? (
          <div className="overflow-hidden rounded-[6px] border border-primary bg-card shadow-md">
            <ul role="listbox" aria-label="Saran kedai" className="divide-y divide-border">
              {suggestions.map((t: ShopTenant) => {
                const open = isShopOpen(t);
                return (
                  <li key={t.slug} role="option" aria-selected={false}>
                    <button
                      type="button"
                      onClick={() => handleSuggestionClick(t.slug)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-muted"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-serif text-base font-bold text-foreground">
                          {t.name}
                        </span>
                        {t.address ? (
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            {t.address}
                          </span>
                        ) : null}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-foreground">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            open ? "bg-success" : "bg-muted-foreground"
                          }`}
                        />
                        {open ? "Buka" : "Tutup"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </form>

      {/* Live filtered tenant list (max 5 preview cards) */}
      {tenants.length === 0 ? (
        <p className="rounded-[6px] border border-border bg-muted px-4 py-8 text-center text-sm text-muted-foreground">
          Belum ada kedai terdaftar.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visible.slice(0, 5).map((t: ShopTenant) => {
            const open = isShopOpen(t);
            return (
              <li key={t.slug}>
                <Link
                  href={`/${t.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-[6px] border border-border bg-card p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-border bg-muted">
                      <DrinkVector kind={pickDrinkVector(t.name)} size={32} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="truncate font-serif text-base font-bold text-foreground">
                        {t.name}
                      </h2>
                      {t.address ? (
                        <p className="truncate text-xs text-muted-foreground">{t.address}</p>
                      ) : null}
                      {t.openTime && t.closeTime ? (
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                          {formatHoursLabel(t.openTime, t.closeTime, t.timezone, t.phone)}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-foreground">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        open ? "bg-success" : "bg-muted-foreground"
                      }`}
                    />
                    {open ? "Buka" : "Tutup"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
