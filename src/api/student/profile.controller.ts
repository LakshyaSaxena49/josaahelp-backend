import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok, fail } from '../../utils/response';

export async function getProfile(userId: number) {
  const student = await prisma.student.findUnique({
    where: { id: userId },
    include: { seatTypeRelation: true, scores: true },
  });
  if (!student) return fail('Student not found');

  // --- THIS IS THE FIX ---
  // Destructure the passwordHash out, return the rest
  const { passwordHash: _, ...profileData } = student;

  return ok(profileData); // Returns data *without* the hash
}

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  gender: z.string().optional(),
  mobile: z.string().optional(),
  seatType: z.number().int().nullable().optional(),
  fcmToken: z.string().nullable().optional(),
});

export async function updateStudent(userId: number, body: unknown) {
  const data = updateSchema.parse(body);
  const updatedStudent = await prisma.student.update({ // Renamed variable
    where: { id: userId },
    data,
  });

  // --- THIS IS THE SECOND FIX ---
  // The 'updated' object also contains the hash, so we remove it here too
  const { passwordHash: _, ...profileData } = updatedStudent;

  return ok(profileData); // Returns data *without* the hash
}

// --- ADD THIS FUNCTION ---

const tokenSchema = z.object({
  fcmToken: z.string().min(10), // Basic validation for a device token
});

export async function saveToken(userId: number, body: unknown) {
  try {
    const { fcmToken } = tokenSchema.parse(body);

    await prisma.student.update({
      where: { id: userId },
      data: { fcmToken: fcmToken },
    });

    return ok({ message: 'Token saved successfully.' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return fail('Invalid token data.', JSON.stringify(error.errors));
    }
    console.error('Save Token Error:', error);
    return fail('Could not save token.');
  }
}