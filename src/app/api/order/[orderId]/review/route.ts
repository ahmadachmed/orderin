import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, fail, readJson } from "@/lib/api";
import { isValidUuid } from "@/lib/uuid";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  if (!isValidUuid(orderId)) return fail("Order not found", 404);

  const body = await readJson(req);
  if (!body) return fail("Invalid JSON body", 400);

  const menuItemId = typeof body.menuItemId === "string" ? body.menuItemId : "";
  const rating = Math.floor(Number(body.rating));
  const comment = typeof body.comment === "string" ? body.comment.trim() || null : null;

  if (!isValidUuid(menuItemId)) return fail("menuItemId must be a valid UUID", 400);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return fail("rating must be an integer 1-5", 400);
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { select: { menuItemId: true } } },
  });
  if (!order) return fail("Order not found", 404);
  if (order.status !== "PICKED_UP") {
    return fail("Reviews are only allowed after pickup", 422);
  }
  if (!order.items.some((i) => i.menuItemId === menuItemId)) {
    return fail("Menu item is not in this order", 400);
  }

  const review = await prisma.menuReview.upsert({
    where: { orderId_menuItemId: { orderId, menuItemId } },
    create: {
      tenantId: order.tenantId,
      orderId,
      menuItemId,
      rating,
      comment,
    },
    update: { rating, comment },
    select: { id: true, menuItemId: true, rating: true, comment: true },
  });

  return ok({ review }, 201);
}
