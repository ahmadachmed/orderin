export interface StoredGuestOrder {
  orderId: string;
  slug: string;
  customerName: string;
  createdAt?: number;
}

export interface GuestOrderWithStatus extends StoredGuestOrder {
  status: string | null;
  total?: number;
}

export const GUEST_ORDERS_STORAGE_KEY = "headwaybrew_orders";
export const TERMINAL_ORDER_STATUSES = new Set(["PICKED_UP", "CANCELLED"]);

export function readStoredGuestOrders(tenantSlug: string): StoredGuestOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GUEST_ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: Record<string, StoredGuestOrder> = JSON.parse(raw);
    return Object.values(parsed)
      .filter((o) => o && o.slug === tenantSlug && o.orderId)
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
  } catch {
    return [];
  }
}

export async function fetchGuestOrdersWithStatus(
  tenantSlug: string
): Promise<GuestOrderWithStatus[]> {
  const candidates = readStoredGuestOrders(tenantSlug);
  if (candidates.length === 0) return [];

  const results = await Promise.all(
    candidates.slice(0, 5).map(async (c) => {
      try {
        const res = await fetch(`/api/order/${c.orderId}`, { cache: "no-store" });
        if (!res.ok) return { ...c, status: null };
        const data = await res.json();
        return {
          ...c,
          status: typeof data?.status === "string" ? data.status : null,
          total: typeof data?.total === "number" ? data.total : undefined,
        };
      } catch {
        return { ...c, status: null };
      }
    })
  );

  return results;
}
