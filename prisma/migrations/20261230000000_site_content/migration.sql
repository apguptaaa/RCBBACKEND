CREATE TABLE "site_content" (
  "key" VARCHAR(100) NOT NULL,
  "value" VARCHAR(2000) NOT NULL,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "site_content_pkey" PRIMARY KEY ("key")
);
