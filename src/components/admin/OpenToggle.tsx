"use client";

// T28 ITEM 3 (issue #196) — Header "Buka Toko / Tutup Toko" segmented toggle.
// Shared admin layout header control, visible on every admin page.
// On mount fetchSettings() -> isOpen; click -> updateSettings({ isOpen: !isOpen })
// with optimistic state and inline error notice. No backend change — reuses
// the existing GET/PATCH /api/admin/settings contract (admin-api.ts).

import { useEffect, useRef, useState } from "react";
import { fetchSettings, updateSettings } from "@/lib/admin-api";
import { nextBoundary } from "@/lib/open";
import type { TenantSettings } from "@/types/admin";

interface OpenToggleProps {
  /** Fired with the fresh settings after load and after each successful PATCH. */
  onLoaded?: (settings: TenantSettings) => void;
}

export default function OpenToggle({ onLoaded }: OpenToggleProps) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;
  // #207 v2: schedule stays authoritative — the toggle is a time-boxed
  // override. openTime/closeTime (HH:mm UTC) drive nextBoundary() so the
  // override expires at the next open/close boundary.
  const scheduleRef = useRef({ openTime: "07:00", closeTime: "21:00" });

  useEffect(() => {
    let cancelled = false;
    fetchSettings()
      .then((settings) => {
        if (cancelled) return;
        setIsOpen(settings.isOpen);
        scheduleRef.current = {
          openTime: settings.openTime,
          closeTime: settings.closeTime,
        };
        onLoadedRef.current?.(settings);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Gagal memuat status kedai",
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleToggle(next: boolean) {
    if (isOpen === null || busy || next === isOpen) return;
    const prev = isOpen;
    setBusy(true);
    setError(null);
    setIsOpen(next); // optimistic
    try {
      // Override lasts until the next schedule boundary; the schedule then
      // takes over again (auto open at openTime, auto close at closeTime).
      const settings = await updateSettings({
        isOpen: next,
        isOpenOverrideUntil: nextBoundary(
          scheduleRef.current.openTime,
          scheduleRef.current.closeTime,
        ).toISOString(),
      });
      setIsOpen(settings.isOpen);
      scheduleRef.current = {
        openTime: settings.openTime,
        closeTime: settings.closeTime,
      };
      onLoadedRef.current?.(settings);
    } catch (err) {
      setIsOpen(prev); // rollback on failure
      setError(
        err instanceof Error ? err.message : "Gagal mengubah status kedai",
      );
    } finally {
      setBusy(false);
    }
  }

  const segmentClass = (active: boolean) =>
    `rounded-full px-3.5 py-1 text-xs font-medium transition-all ${
      active
        ? "bg-white text-zinc-900 shadow-sm"
        : "bg-transparent text-zinc-500 hover:text-zinc-900"
    } disabled:cursor-not-allowed disabled:opacity-60`;

  return (
    <div className="flex items-center gap-3">
      <div
        role="group"
        aria-label="Status kedai"
        className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-0.5"
      >
        <button
          type="button"
          aria-pressed={isOpen === true}
          disabled={busy || isOpen === null}
          onClick={() => void handleToggle(true)}
          className={segmentClass(isOpen === true)}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Buka Toko
          </span>
        </button>
        <button
          type="button"
          aria-pressed={isOpen === false}
          disabled={busy || isOpen === null}
          onClick={() => void handleToggle(false)}
          className={segmentClass(isOpen === false)}
        >
          Tutup Toko
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
