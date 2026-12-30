CREATE TABLE "gifts" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "label" VARCHAR(80) NOT NULL,
  "product_id" INTEGER,
  "weight" INTEGER NOT NULL DEFAULT 10,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" TIMESTAMPTZ(6),
  CONSTRAINT "gifts_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "gifts_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "gift_claims" (
  "phone" VARCHAR(10) NOT NULL,
  "gift_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "gift_claims_pkey" PRIMARY KEY ("phone"),
  CONSTRAINT "gift_claims_gift_id_fkey" FOREIGN KEY ("gift_id") REFERENCES "gifts"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
