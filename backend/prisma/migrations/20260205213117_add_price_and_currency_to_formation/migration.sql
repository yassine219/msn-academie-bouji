-- AlterTable: Add price and currency columns
-- Step 1: Add columns with defaults for existing data
ALTER TABLE "formations" ADD COLUMN "currency" VARCHAR(10) NOT NULL DEFAULT 'TND';
ALTER TABLE "formations" ADD COLUMN "price" DECIMAL(10,2) NOT NULL DEFAULT 0.00;

-- Step 2: Remove the default constraint from price (it's required in new inserts)
ALTER TABLE "formations" ALTER COLUMN "price" DROP DEFAULT;
