import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { ok } from "../../utils/response";

// Schema for the request BODY
const saveSchema = z.object({
    examId: z.number().int(),
    jsonText: z.string().min(2),
});

/**
 * Saves a mock form *for the logged-in student*.
 */
export async function saveMockForm(userId: number, body: unknown) {
    const { examId, jsonText } = saveSchema.parse(body);

    // 'upsert' will create or update the form for this specific student and exam
    const saved = await prisma.mockForm.upsert({
        where: {
            // Use the corrected composite key from the new schema
            studentId_examId: {
                studentId: userId, // <-- Uses the logged-in student's ID
                examId: examId
            }
        },
        update: { jsonText },
        create: {
            studentId: userId, // <-- Uses the logged-in student's ID
            examId: examId,
            jsonText
        },
    });
    return ok(saved);
}

// Schema for the request QUERY (e.g., /mock-form?examId=1)
const getSchema = z.object({
    examId: z.preprocess((val) => Number(val), z.number().int())
});

/**
 * Gets a mock form *for the logged-in student*.
 */
export async function getMockForm(userId: number, query: unknown) {
    const { examId } = getSchema.parse(query);

    const form = await prisma.mockForm.findUnique({
        where: {
            studentId_examId: {
                studentId: userId, // <-- Ensures student can only get their own form
                examId: examId
            }
        },
    });

    return ok(form ?? {}); // Return the form or an empty object
}