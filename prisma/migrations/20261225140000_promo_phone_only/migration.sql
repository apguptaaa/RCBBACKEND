ALTER TABLE "promo_claims"
  DROP CONSTRAINT "promo_claims_pkey",
  DROP CONSTRAINT "promo_claims_phone_key";

ALTER TABLE "promo_claims"
  DROP COLUMN "id",
  DROP COLUMN "created_at",
  DROP COLUMN "offer",
  DROP COLUMN "expires_at",
  DROP COLUMN "redeemed_at";

ALTER TABLE "promo_claims"
  ADD CONSTRAINT "promo_claims_pkey" PRIMARY KEY ("phone");

UPDATE "order_inquiries"
SET "details" = "details" - 'promo_claim_id' - 'promo_code' - 'promo_expires_at'
WHERE "details" ?| ARRAY['promo_claim_id', 'promo_code', 'promo_expires_at'];
