import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { ok } from "../../utils/response";
// ✅ Schema for adding/updating a score

const schema = z.object({
  examId: z.number().int(),
  percentile: z.string().optional(),
  rank: z.string().optional(),
  rollNumber: z.string().optional(),
});

/**
 * POST /api/student/scores
 * Add or update a student's exam score.
 */
export async function addScore(userId: number, body: unknown) {
  const { examId, percentile, rank, rollNumber } = schema.parse(body);
  const now = new Date();
  const result = await prisma.score.upsert({
    where: { student_exam_unique: { studentId: userId, examId } },
    update: { percentile, rank, rollNumber, createdAt: now },
    create: {
      studentId: userId,
      examId,
      percentile,
      rank,
      rollNumber,
      createdAt: now,
    },
  });
  return ok(result);
}
/**
 * GET /api/student/scores
 * Fetch all scores for the logged-in student.
 */
export async function getScores(userId: number) {
  const scores = await prisma.score.findMany({
    where: { studentId: userId },
    include: {
      exam: true, // include exam details (name, year, etc.)
    },
    orderBy: { createdAt: "desc" },
  });
  return ok(scores);
}