/*
  Warnings:

  - You are about to drop the column `otp` on the `forget_password` table. All the data in the column will be lost.
  - Added the required column `hashedOtp` to the `forget_password` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "forget_password" DROP COLUMN "otp",
ADD COLUMN     "hashedOtp" TEXT NOT NULL;
