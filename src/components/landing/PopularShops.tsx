import Link from "next/link";
import { effectiveOpen } from "@/lib/open";
import type { PrismaClient } from "@/generated/prisma/client";
import { DrinkVector, pickDrinkVector } from "@/components/CoffeeVectors";

/** One entry of the Kedai Paling Populer grid (ranked by order volume). */
export interface PopularShop {
  slug: string;
  name: string;
  address: string | null;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  timezone: string;
  isOpenOverrideUntil: Date | string | null;
  orderCount: number;
}

const WINDOW_DAYS = 30;
const TAKE = 3;

export async function getPopularShops(
  prisma: Pick<PrismaClient, "order" | "tenant">,
  now: Date = new Date(),
): Promise<PopularShop[]> {
  const since = new Date(now.getTime() - WINDOW_DAYS * 24 * 60 * 60 * 1000);

  const groups = await prisma.order.groupBy({
    by: ["tenantId"],
    where: {
      createdAt: { gte: since },
      status: { not: "CANCELLED" },
    },
    _count: { _all: true },
    orderBy: { _count: { tenantId: "desc" } },
    take: TAKE,
  });

  if (groups.length === 0) return [];

  const tenants = await prisma.tenant.findMany({
    where: { id: { in: groups.map((g) => g.tenantId) } },
    select: {
      id: true,
      slug: true,
      name: true,
      address: true,
      isOpen: true,
      openTime: true,
      closeTime: true,
      timezone: true,
      isOpenOverrideUntil: true,
    },
  });

  const byId = new Map(tenants.map((t) => [t.id, t]));

  return groups.flatMap((g) => {
    const tenant = byId.get(g.tenantId);
    if (!tenant) return [];
    return [
      {
        slug: tenant.slug,
        name: tenant.name,
        address: tenant.address,
        isOpen: tenant.isOpen,
        openTime: tenant.openTime,
        closeTime: tenant.closeTime,
        timezone: tenant.timezone,
        isOpenOverrideUntil: tenant.isOpenOverrideUntil,
        orderCount: g._count._all,
      },
    ];
  });
}

function StatusBadge({ open }: { open: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-foreground">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          open ? "bg-success" : "bg-muted-foreground"
        }`}
      />
      {open ? "Buka" : "Tutup"}
    </span>
  );
}

/**
 * Kedai Paling Populer — Monochrome Midnight Navy & White cards (ui-prototype-v2).
 */
export default function PopularShops({ shops }: { shops: PopularShop[] }) {
  if (shops.length === 0) return null;

  return (
    <section id="popular" className="bg-background px-6 py-14 md:px-10">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              Live Antrean Makassar
            </p>
            <h2 className="font-serif text-2xl font-bold text-foreground md:text-[32px]">
              Kedai Paling Populer
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Berdasarkan volume pesanan 30 hari terakhir.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {shops.map((s, i) => {
            const open = effectiveOpen({
              isOpen: s.isOpen,
              openTime: s.openTime,
              closeTime: s.closeTime,
              isOpenOverrideUntil: s.isOpenOverrideUntil,
            });
            const isTop = i === 0;

            return (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-[6px] border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary"
              >
                <div className="relative flex h-[118px] items-start justify-between border-b border-border bg-muted px-4 py-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {isTop ? "Paling Diminati" : `#${i + 1} Populer`}
                  </span>
                  <StatusBadge open={open} />
                  <div className="absolute bottom-1 right-4 scale-125">
                    <DrinkVector kind={pickDrinkVector(s.name)} size={46} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-4.5 p-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold leading-snug text-foreground">
                      {s.name}
                    </h3>
                    {s.address ? (
                      <p className="mt-1 text-xs text-muted-foreground">{s.address}</p>
                    ) : null}
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                    <span className="font-mono font-semibold text-foreground">
                      {s.orderCount} pesanan
                    </span>
                    <span className="font-semibold text-foreground group-hover:underline">
                      {open ? "Pesan →" : "Menu →"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
