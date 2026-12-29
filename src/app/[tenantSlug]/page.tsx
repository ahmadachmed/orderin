import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, MapPin, AtSign } from "lucide-react";
import { prisma } from "@/lib/db";
import { fetchQueue, etaForNewOrder, withBuffer } from "@/lib/queue";
import { formatOperatingHours } from "@/lib/time";
import { effectiveOpen } from "@/lib/open";
import { getCustomerSession } from "@/lib/customer-auth";
import { formatRupiah } from "@/lib/format";
import { can } from "@/lib/plan";
import HomeHistoryLink from "@/components/HomeHistoryLink";

export const dynamic = "force-dynamic";

/**
 * Beranda Kedai — /[tenantSlug]
 * Storefront home screen before entering the Menu & Order hub (/[tenantSlug]/order).
 */
export default async function ShopHomePage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const tenant = await prisma.tenant.findUnique({ where: { slug: tenantSlug } });
  if (!tenant) notFound();

  const [featuredItem, queue, customerSession] = await Promise.all([
    prisma.menuItem.findFirst({
      where: { tenantId: tenant.id, isAvailable: true },
      orderBy: [{ isRecommended: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
      select: { id: true, name: true, price: true, imageUrl: true },
    }),
    fetchQueue(prisma, tenant.id),
    getCustomerSession(),
  ]);
  const isLoggedIn = Boolean(customerSession && customerSession.tenantSlug === tenant.slug);

  const queueSeconds = withBuffer(etaForNewOrder(queue, 0), tenant.prepTimeBuffer);
  const queueMinutes = Math.max(1, Math.round(queueSeconds / 60));
  const open = effectiveOpen(tenant);
  const timezone = tenant.timezone || "Asia/Jakarta";
  const { openDisplay, closeDisplay, isOvernight } = formatOperatingHours(
    tenant.openTime,
    tenant.closeTime,
    timezone
  );
  const hoursLabel = `Buka ${openDisplay}–${closeDisplay}${isOvernight ? " besok" : ""}`;
  const initials = tenant.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <main className="flex min-h-screen flex-col justify-between gap-3.5 bg-[#0E1311] px-3.5 pb-6 pt-3.5 text-[#F7F7F5]">
      {/* Hero Yellow Card */}
      <section className="relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[30px] bg-[#FAD049] px-4 pb-4 pt-5 text-[#0E1311]">
        <div className="relative z-10 flex items-center gap-2 rounded-full border border-white/20 bg-[#0E1311]/55 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full ${open ? "bg-[#91C668]" : "bg-rose-400"}`}
          />
          <span>{tenant.name}</span>
          <span className="opacity-60">·</span>
          <span>{open ? hoursLabel : "Sedang Tutup"}</span>
        </div>

        <div className="relative z-10 mt-3 text-center leading-[1.04]">
          <p className="text-xl font-medium tracking-tight text-[#5E4A11]">
            {tenant.tagline ? "Selamat datang di" : "your Coffee"}
          </p>
          <h1 className="font-display mt-0.5 line-clamp-2 text-5xl font-bold leading-tight tracking-tight text-[#131815]">
            {tenant.tagline || "your way"}
          </h1>
        </div>

        {/* Hero visual */}
        <div className="my-3 flex flex-1 items-center justify-center">
          {tenant.heroImageUrl || featuredItem?.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={(tenant.heroImageUrl || featuredItem?.imageUrl)!}
              alt={tenant.name}
              className="h-52 w-52 rounded-3xl object-cover shadow-xl"
            />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-[#0E1311]/10 text-6xl font-black text-[#131815]/80">
              {initials || "☕"}
            </div>
          )}
        </div>

        {/* Featured Item Frosted Pill */}
        {featuredItem ? (
          <Link
            href={`/${tenant.slug}/order?item=${featuredItem.id}`}
            className="relative z-10 flex w-full items-center justify-between gap-2 rounded-full bg-[#0E1311]/65 py-1.5 pl-4 pr-1.5 text-white backdrop-blur-md transition-transform active:scale-[0.99]"
          >
            <span className="truncate text-xs font-semibold">{featuredItem.name}</span>
            <span className="flex shrink-0 items-center gap-2.5">
              <span className="text-sm font-extrabold tabular-nums">
                {formatRupiah(Number(featuredItem.price))}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E1311] text-base font-bold text-white">
                +
              </span>
            </span>
          </Link>
        ) : null}
      </section>

      {/* Storefront Info Strip */}
      <section className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2 rounded-2xl border border-[#2A3530] bg-[#19201D] px-3 py-2.5">
          <Clock className="h-4 w-4 shrink-0 text-[#91C668]" />
          <div className="min-w-0">
            <p className="text-[10px] text-[#8E9B94]">Antrean</p>
            <p className="truncate font-bold text-[#F7F7F5]">
              {open ? `± ${queueMinutes} mnt (${queue.length} aktif)` : "Tutup"}
            </p>
          </div>
        </div>
        {tenant.mapsUrl ? (
          <a
            href={tenant.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-2xl border border-[#2A3530] bg-[#19201D] px-3 py-2.5 transition-colors hover:border-[#91C668]"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#FAD049]" />
            <div className="min-w-0">
              <p className="text-[10px] text-[#8E9B94]">Lokasi</p>
              <p className="truncate font-bold text-[#F7F7F5]">
                {tenant.address || "Buka Maps ↗"}
              </p>
            </div>
          </a>
        ) : (
          <div className="flex items-center gap-2 rounded-2xl border border-[#2A3530] bg-[#19201D] px-3 py-2.5">
            {tenant.instagramHandle ? (
              <>
                <AtSign className="h-4 w-4 shrink-0 text-[#F4C8CE]" />
                <div className="min-w-0">
                  <p className="text-[10px] text-[#8E9B94]">Instagram</p>
                  <p className="truncate font-bold text-[#F7F7F5]">{tenant.instagramHandle}</p>
                </div>
              </>
            ) : (
              <>
                <MapPin className="h-4 w-4 shrink-0 text-[#FAD049]" />
                <div className="min-w-0">
                  <p className="text-[10px] text-[#8E9B94]">Alamat</p>
                  <p className="truncate font-bold text-[#F7F7F5]">
                    {tenant.address || "Takeaway Counter"}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* Main CTA & Secondary Links */}
      <div className="flex flex-col gap-2.5">
        <Link
          href={`/${tenant.slug}/order`}
          className="flex w-full items-center justify-center rounded-full bg-white py-3.5 text-sm font-extrabold text-[#0E1311] transition-transform active:scale-[0.98]"
        >
          Pesan Sekarang
        </Link>
        <div className="flex items-center justify-center gap-3 text-xs text-[#8E9B94]">
          <HomeHistoryLink tenantSlug={tenant.slug} isLoggedIn={isLoggedIn} />
          {!isLoggedIn && (
            <>
              <span>·</span>
              <Link
                href={`/${tenant.slug}/login`}
                className="font-semibold text-[#F7F7F5] hover:underline"
              >
                Masuk Akun
              </Link>
            </>
          )}
        </div>
        {can(tenant.plan, "showBadge") && (
          <p className="text-center text-[10px] text-[#8E9B94]/70">
            Powered by <span className="font-semibold text-[#8E9B94]">HeadwayBrew</span>
          </p>
        )}
      </div>
    </main>
  );
}
