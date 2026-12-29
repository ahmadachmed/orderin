import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LegacyAdminSprintsRedirect({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/admin/sprints");
  const { tenantSlug } = await params;
  redirect(`/admin/login?slug=${encodeURIComponent(tenantSlug)}`);
}
