"use client";

import { formatDuration } from "@/lib/format";

interface QueueIndicatorProps {
  /** Estimated queue time in seconds for a NEW order at this shop. */
  queueSeconds: number;
  isOpen: boolean;
}

/**
 * QueueIndicator — Crisp Whisper Mist pill (ui-prototype-v2).
 */
export default function QueueIndicator({ queueSeconds, isOpen }: QueueIndicatorProps) {
  if (!isOpen) {
    return (
      <div className="inline-flex w-full items-center gap-2 rounded-[4px] border border-border bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
        Kedai tutup — pesanan dibuka kembali sesuai jam operasional
      </div>
    );
  }

  if (queueSeconds <= 0) {
    return (
      <div className="inline-flex w-full items-center gap-2 rounded-[4px] border border-border bg-muted px-3 py-2 text-xs font-semibold text-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        <span>Antrean kosong — pesananmu langsung diproses</span>
      </div>
    );
  }

  return (
    <div className="inline-flex w-full items-center gap-2 rounded-[4px] border border-border bg-muted px-3 py-2 text-xs font-semibold text-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-warning" />
      <span className="font-mono">{formatDuration(queueSeconds)}</span>
      <span className="text-border">|</span>
      <span className="text-muted-foreground">Estimasi antrean saat ini</span>
    </div>
  );
}
