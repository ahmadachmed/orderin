"use client";

import { MenuItemView } from "@/types";
import { formatRupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { DrinkVector, pickDrinkVector } from "@/components/CoffeeVectors";

interface MenuListProps {
  items: MenuItemView[];
  quantities: Record<string, number>;
  onQuantityChange: (menuItemId: string, quantity: number) => void;
  disabled?: boolean;
}

/**
 * MenuList — Monochrome Navy hairline-divided menu rows (ui-prototype-v2).
 */
export default function MenuList({
  items,
  quantities,
  onQuantityChange,
  disabled = false,
}: MenuListProps) {
  if (items.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        Menu belum tersedia — coba lagi nanti.
      </p>
    );
  }

  return (
    <ul className="-mx-4 divide-y divide-border border-b border-border">
      {items.map((item) => {
        const qty = quantities[item.id] ?? 0;
        return (
          <li key={item.id} className="flex gap-3.5 px-4 py-4">
            {item.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-[6px] border border-border object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[6px] border border-border bg-muted">
                <DrinkVector
                  kind={pickDrinkVector(item.name, item.category)}
                  size={44}
                />
              </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <h3 className="truncate text-[14.5px] font-bold text-foreground">
                  {item.name}
                </h3>
                {item.description ? (
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[13.5px] font-semibold tabular-nums text-foreground">
                    {formatRupiah(item.price)}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    ±{Math.round(item.prepTimeSeconds / 60)}m
                  </span>
                </div>

                {qty === 0 ? (
                  <Button
                    type="button"
                    aria-label={`Tambah ${item.name}`}
                    disabled={disabled}
                    onClick={() => onQuantityChange(item.id, qty + 1)}
                    variant="outline"
                    className="h-7 rounded-[4px] border-primary bg-background px-3 text-xs font-semibold text-foreground hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    + Tambah
                  </Button>
                ) : (
                  <div className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-primary p-0.5 text-primary-foreground">
                    <Button
                      type="button"
                      aria-label={`Kurangi ${item.name}`}
                      disabled={disabled || qty === 0}
                      onClick={() => onQuantityChange(item.id, qty - 1)}
                      variant="ghost"
                      className="h-6 w-6 rounded-[2px] p-0 text-sm font-bold text-primary-foreground hover:bg-white/15 hover:text-primary-foreground"
                    >
                      −
                    </Button>
                    <span className="min-w-5 text-center font-mono text-xs font-semibold tabular-nums">
                      {qty}
                    </span>
                    <Button
                      type="button"
                      aria-label={`Tambah ${item.name}`}
                      disabled={disabled}
                      onClick={() => onQuantityChange(item.id, qty + 1)}
                      variant="ghost"
                      className="h-6 w-6 rounded-[2px] p-0 text-sm font-bold text-primary-foreground hover:bg-white/15 hover:text-primary-foreground"
                    >
                      +
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
