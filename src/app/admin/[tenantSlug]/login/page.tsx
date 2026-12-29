import { redirect } from "next/navigation";

export default async function LegacyAdminLoginRedirect({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  redirect(`/admin/login?slug=${encodeURIComponent(tenantSlug)}`);
}
