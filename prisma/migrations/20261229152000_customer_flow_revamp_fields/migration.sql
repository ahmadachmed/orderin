-- AlterTable Tenant: storefront home & promo config
ALTER TABLE "Tenant"
  ADD COLUMN "tagline" TEXT,
  ADD COLUMN "heroImageUrl" TEXT,
  ADD COLUMN "promoText" TEXT,
  ADD COLUMN "promoCtaText" TEXT,
  ADD COLUMN "instagramHandle" TEXT,
  ADD COLUMN "mapsUrl" TEXT;

-- AlterTable MenuItem: barista choice + cup size & sugar level flags
ALTER TABLE "MenuItem"
  ADD COLUMN "isRecommended" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "hasSizeOptions" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "hasSugarOptions" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable OrderItem: allow multiple customizations of same item + store options JSON
DROP INDEX IF EXISTS "OrderItem_orderId_menuItemId_key";
ALTER TABLE "OrderItem" ADD COLUMN "options" JSONB;
CREATE INDEX IF NOT EXISTS "OrderItem_orderId_idx" ON "OrderItem"("orderId");

-- CreateTable MenuReview
CREATE TABLE "MenuReview" (
  "id" UUID NOT NULL,
  "tenantId" UUID NOT NULL,
  "orderId" UUID NOT NULL,
  "menuItemId" UUID NOT NULL,
  "rating" INTEGER NOT NULL,
  "comment" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "MenuReview_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "MenuReview_orderId_menuItemId_key" ON "MenuReview"("orderId", "menuItemId");
CREATE INDEX "MenuReview_menuItemId_idx" ON "MenuReview"("menuItemId");
CREATE INDEX "MenuReview_tenantId_idx" ON "MenuReview"("tenantId");

ALTER TABLE "MenuReview" ADD CONSTRAINT "MenuReview_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "MenuReview" ADD CONSTRAINT "MenuReview_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "MenuReview" ADD CONSTRAINT "MenuReview_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
