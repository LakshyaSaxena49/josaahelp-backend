/*
  Warnings:

  - The primary key for the `mock_forms` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `examId` on the `mock_forms` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `mock_forms` table. All the data in the column will be lost.
  - Added the required column `exam_id` to the `mock_forms` table without a default value. This is not possible if the table is not empty.
  - Added the required column `student_id` to the `mock_forms` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "mock_forms" DROP CONSTRAINT "mock_forms_pkey",
DROP COLUMN "examId",
DROP COLUMN "id",
ADD COLUMN     "exam_id" INTEGER NOT NULL,
ADD COLUMN     "student_id" INTEGER NOT NULL,
ADD CONSTRAINT "mock_forms_pkey" PRIMARY KEY ("student_id", "exam_id");

-- AddForeignKey
ALTER TABLE "mock_forms" ADD CONSTRAINT "mock_forms_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mock_forms" ADD CONSTRAINT "mock_forms_exam_id_fkey" FOREIGN KEY ("exam_id") REFERENCES "exams"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
