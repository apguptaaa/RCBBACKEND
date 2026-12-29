ALTER TABLE "promo_claims" ADD COLUMN "expires_at" TIMESTAMPTZ(6);

UPDATE "promo_claims"
SET "expires_at" = "created_at" + INTERVAL '50 minutes';

ALTER TABLE "promo_claims" ALTER COLUMN "expires_at" SET NOT NULL;

ALTER TABLE "promo_claims" ADD COLUMN "redeemed_at" TIMESTAMPTZ(6);
