import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LegacyAdminSprintDetailRedirect({
  params,
}: {
  params: Promise<{ tenantSlug: string; sprintId: string }>;
}) {
  const { tenantSlug, sprintId } = await params;
  const session = await getSession();
  if (session) redirect(`/admin/sprints/${encodeURIComponent(sprintId)}`);
  redirect(`/admin/login?slug=${encodeURIComponent(tenantSlug)}`);
}
