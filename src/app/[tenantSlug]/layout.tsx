/**
 * [tenantSlug] layout — public shop shell (mobile-web-first).
 * Pure white mobile column on Whisper Mist (#F6F8FB) background (ui-prototype-v2).
 */
export default function TenantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted">
      <div className="mx-auto min-h-screen max-w-md border-x border-border bg-background px-4 pt-4">
        {children}
      </div>
    </div>
  );
}
