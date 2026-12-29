import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { fetchQueue, etaForNewOrder, withBuffer } from "@/lib/queue";
import { effectiveOpen } from "@/lib/open";
import { getCustomerSession } from "@/lib/customer-auth";
import { can } from "@/lib/plan";
import { MenuItemView } from "@/types";
import CustomerMenuHub from "@/components/CustomerMenuHub";

export const dynamic = "force-dynamic";

export default async function ShopOrderPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const tenant = await prisma.tenant.findUnique({ where: { slug: tenantSlug } });
  if (!tenant) notFound();

  const [items, queue, reviewAgg, session] = await Promise.all([
    prisma.menuItem.findMany({
      where: { tenantId: tenant.id, isAvailable: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    fetchQueue(prisma, tenant.id),
    prisma.menuReview.groupBy({
      by: ["menuItemId"],
      where: { tenantId: tenant.id },
      _avg: { rating: true },
      _count: { rating: true },
    }),
    getCustomerSession(),
  ]);

  const ratingMap = new Map(
    reviewAgg.map((r) => [
      r.menuItemId,
      { avg: r._avg.rating, count: r._count.rating },
    ])
  );

  const menuItems: MenuItemView[] = items.map((it) => {
    const rev = ratingMap.get(it.id);
    return {
      id: it.id,
      name: it.name,
      description: it.description,
      category: it.category ?? undefined,
      price: Number(it.price),
      imageUrl: it.imageUrl,
      prepTimeSeconds: it.prepTimeSeconds,
      isRecommended: it.isRecommended,
      hasSizeOptions: it.hasSizeOptions,
      hasSugarOptions: it.hasSugarOptions,
      ratingAvg: rev?.avg ?? null,
      ratingCount: rev?.count ?? 0,
      sortOrder: it.sortOrder,
    };
  });

  const open = effectiveOpen(tenant);
  const queueSeconds = withBuffer(etaForNewOrder(queue, 0), tenant.prepTimeBuffer);
  const queueMinutes = Math.max(1, Math.round(queueSeconds / 60));

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0E1311] text-xs text-[#8E9B94]">
          Memuat menu…
        </div>
      }
    >
      <CustomerMenuHub
        tenant={{
          slug: tenant.slug,
          name: tenant.name,
          logoUrl: tenant.logoUrl,
          promoText: tenant.promoText,
          promoCtaText: tenant.promoCtaText,
        }}
        items={menuItems}
        isOpen={open}
        queueMinutes={queueMinutes}
        isLoggedIn={Boolean(session)}
        showBadge={can(tenant.plan, "showBadge")}
      />
    </Suspense>
  );
}
