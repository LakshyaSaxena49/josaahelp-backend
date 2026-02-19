import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

const addSchema = z.object({ feedback: z.string().min(3) });

export async function addFeedback(userId: number, body: unknown) {
  const { feedback } = addSchema.parse(body);
  const row = await prisma.feedback.create({ data: { userId, feedback } });
  return ok(row);
}

export async function getFeedback(userId: number) {
  const rows = await prisma.feedback.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  return ok(rows);
}
