import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, History } from "lucide-react";
import { prisma } from "@/lib/db";
import { fetchQueue, etaForNewOrder, withBuffer } from "@/lib/queue";
import { formatOperatingHours } from "@/lib/time";
import { effectiveOpen } from "@/lib/open";
import { getCustomerSession } from "@/lib/customer-auth";
import { can } from "@/lib/plan";
import { MenuItemView } from "@/types";
import QueueIndicator from "@/components/QueueIndicator";
import OrderForm from "@/components/OrderForm";
import ActiveOrderBanner from "@/components/ActiveOrderBanner";
import OrderLookupForm from "@/components/OrderLookupForm";

export const dynamic = "force-dynamic";

/**
 * Shop menu page — /[tenantSlug] (Monochrome Midnight Navy & White, ui-prototype-v2).
 */
export default async function ShopMenuPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const tenant = await prisma.tenant.findUnique({ where: { slug: tenantSlug } });
  if (!tenant) notFound();

  const itemsPromise = prisma.menuItem.findMany({
    where: { tenantId: tenant.id, isAvailable: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  const queuePromise = fetchQueue(prisma, tenant.id);
  const [items, queue] = await Promise.all([itemsPromise, queuePromise]);
  const queueSeconds = withBuffer(etaForNewOrder(queue, 0), tenant.prepTimeBuffer);

  const menuItems: MenuItemView[] = items.map((it) => ({
    id: it.id,
    name: it.name,
    description: it.description,
    category: it.category ?? undefined,
    price: Number(it.price),
    imageUrl: it.imageUrl,
    prepTimeSeconds: it.prepTimeSeconds,
    sortOrder: it.sortOrder,
  }));

  const open = effectiveOpen(tenant);
  const session = await getCustomerSession();
  const isLoggedIn = Boolean(session);
  const timezone = tenant.timezone || "Asia/Jakarta";
  const { openDisplay, closeDisplay, isOvernight } = formatOperatingHours(
    tenant.openTime,
    tenant.closeTime,
    timezone,
  );
  const hoursLabel = `Buka ${openDisplay}–${closeDisplay}${isOvernight ? " besok" : ""}`;
  const closedMessage = "Kedai sedang tutup — pesanan belum bisa diterima.";

  return (
    <main className="-mx-4 -mt-4 min-h-screen bg-background pb-40">
      {/* Editorial Shop Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-md px-4 pb-3 pt-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <Link
              href="/"
              aria-label="Kembali ke beranda"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-border bg-background text-foreground transition hover:border-primary"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11.5px] font-semibold text-foreground">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    open ? "bg-success" : "bg-muted-foreground"
                  }`}
                />
                {open ? "Buka" : "Tutup"}
              </span>
              {!isLoggedIn ? <OrderLookupForm tenantSlug={tenantSlug} /> : null}
              <Link
                href={`/${tenant.slug}/account/orders`}
                aria-label="Riwayat pesanan"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-border bg-background text-foreground transition hover:border-primary"
              >
                <History className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <h1 className="font-serif text-2xl font-bold leading-tight text-foreground">
            {tenant.name}
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {tenant.address ? `${tenant.address} · ` : ""}
            {hoursLabel}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-md space-y-4 px-4 pt-4">
        <ActiveOrderBanner tenantSlug={tenantSlug} />

        <QueueIndicator queueSeconds={queueSeconds} isOpen={open} />

        <OrderForm
          tenantSlug={tenant.slug}
          items={menuItems}
          isOpen={open}
          closedMessage={closedMessage}
        />

        {can(tenant.plan, "showBadge") && (
          <p className="pt-2 text-center text-[11px] text-muted-foreground">
            Powered by{" "}
            <span className="font-serif font-semibold text-foreground">
              HeadwayBrew
            </span>
          </p>
        )}
      </div>
    </main>
  );
}
