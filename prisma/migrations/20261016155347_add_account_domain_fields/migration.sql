/*
  Warnings:

  - Added the required column `accountNumberLast4` to the `financial_accounts` table without a default value. This is not possible if the table is not empty.
  - Added the required column `balance` to the `financial_accounts` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `accountType` on the `financial_accounts` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AccountType" AS ENUM ('CHECKING', 'SAVINGS', 'CREDIT');

-- CreateEnum
CREATE TYPE "AccountConnectionStatus" AS ENUM ('CONNECTED', 'DISCONNECTED', 'NEEDS_ATTENTION');

-- AlterTable
ALTER TABLE "financial_accounts" ADD COLUMN     "accountNumberLast4" TEXT NOT NULL,
ADD COLUMN     "balance" DECIMAL(19,4) NOT NULL,
ADD COLUMN     "connectionStatus" "AccountConnectionStatus" NOT NULL DEFAULT 'DISCONNECTED',
ADD COLUMN     "lastSyncedAt" TIMESTAMP(3),
DROP COLUMN "accountType",
ADD COLUMN     "accountType" "AccountType" NOT NULL;
