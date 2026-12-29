// @vitest-environment jsdom
/**
 * T28 ITEM 1 (issue #193) — shared admin layout tests.
 * Renders the Sidebar rail (tenant-scoped) plus page children inside <main>,
 * and the shared top header (shop name + Buka/Tutup toggle, ITEM 3 / #196).
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AdminShell from "@/components/admin/AdminShell";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  usePathname: vi.fn(() => "/admin"),
}));

vi.mock("@/lib/admin-api", () => ({
  adminLogout: vi.fn(),
  fetchSettings: vi.fn().mockResolvedValue({
    id: "tnt_1",
    slug: "kopi-senja",
    name: "Kopi Senja",
    isOpen: true,
    openTime: "07:00",
    closeTime: "21:00",
    timezone: "Asia/Makassar",
    maxQueueSize: 20,
    prepTimeBuffer: 0,
    sprintDurationDays: 1,
    qrisImageUrl: null,
    qrisCode: null,
    bankAccountNumber: null,
    bankName: null,
  }),
  updateSettings: vi.fn(),
}));

describe("AdminShell", () => {
  it("renders the sidebar and page children", async () => {
    render(
      <AdminShell initialShopName="Kopi Senja">
        <p>Konten halaman</p>
      </AdminShell>
    );

    expect(screen.getByRole("link", { name: "Dasbor" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Menu" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Riwayat" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Pengaturan" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Keluar" })).toBeVisible();
    expect(screen.getByText("Konten halaman")).toBeVisible();
  });

  it("renders the shared header with the Buka/Tutup toggle and shop name", async () => {
    render(
      <AdminShell initialShopName="Kopi Senja">
        <p>Konten halaman</p>
      </AdminShell>
    );

    expect(await screen.findByText("Kopi Senja")).toBeVisible();
    expect(screen.getByRole("button", { name: "Buka Toko" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Tutup Toko" })).toBeVisible();
  });
});
