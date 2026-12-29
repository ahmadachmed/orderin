/**
 * [tenantSlug] layout — public shop shell (mobile-web-first).
 * Unified deep-forest customer theme (#0E1311) for Beranda, Menu Hub, Status, and Account.
 */
export default function TenantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0E1311] text-[#F7F7F5]">
      <div className="mx-auto min-h-screen max-w-md">{children}</div>
    </div>
  );
}
