import { z } from 'zod'; // Import Zod
import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response'; 

// This function is good
export async function getExams() {
  const exams = await prisma.exam.findMany({
    where: { active: true },
    orderBy: { createdAt: 'desc' }
  });
  return ok(exams);
}

// Add a Zod schema for validation
const idSchema = z.object({ id: z.number().int() });

// --- IMPROVED FUNCTION ---
export async function getPublicExam(query: unknown) { // Changed name for clarity
  try {
    const { id } = idSchema.parse(query); // Use Zod to parse the query

    const exam = await prisma.exam.findUnique({
      where: { id: id }
    });

    // Check if the exam exists AND is active
    if (!exam || !exam.active) {
      return fail('Exam not found');
    }

    return ok(exam);

  } catch (error) {
    // This will catch validation errors from Zod
    return fail('Invalid request');
  }
}