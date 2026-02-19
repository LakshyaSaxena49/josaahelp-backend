/*
  Warnings:

  - You are about to drop the column `email` on the `Otp` table. All the data in the column will be lost.
  - Added the required column `channel` to the `Otp` table without a default value. This is not possible if the table is not empty.
  - Added the required column `recipient` to the `Otp` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Otp_email_purpose_idx";

-- AlterTable
ALTER TABLE "Otp" DROP COLUMN "email",
ADD COLUMN     "channel" TEXT NOT NULL,
ADD COLUMN     "recipient" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Otp_recipient_purpose_idx" ON "Otp"("recipient", "purpose");
