import { cookies } from "next/headers";
import { verifyCustomerSession } from "@/lib/customer-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccountOrdersList from "@/components/AccountOrdersList";

export const dynamic = "force-dynamic";

export default async function AccountOrdersPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  const session = verifyCustomerSession(
    (await cookies()).get("headwaybrew_customer_session")?.value
  );
  if (!session || session.tenantSlug !== tenantSlug) {
    redirect(`/${tenantSlug}/login?next=account/orders`);
  }

  return (
    <main className="min-h-screen bg-[#0E1311] px-4 pb-10 pt-4 text-[#F7F7F5]">
      <header className="mb-5 flex items-center justify-between">
        <Link
          href={`/${tenantSlug}/order`}
          aria-label="Kembali ke menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A3530] bg-[#19201D] text-[#F7F7F5] transition-colors hover:bg-[#212A26]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="font-display text-xl tracking-tight text-[#F7F7F5]">
          Riwayat Pesanan
        </h1>
        <div className="w-10" />
      </header>
      <AccountOrdersList tenantSlug={tenantSlug} />
    </main>
  );
}
