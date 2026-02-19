import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

export async function getInstitutes() {
  const rows = await prisma.institute.findMany({ orderBy: { name: 'asc' } });
  return ok(rows);
}

const filters = z.object({
  state: z.string().optional(),
  region: z.string().optional(),
  type: z.string().optional(),
});

export async function getInstitutesData(query: unknown) {
  const { state, region, type } = filters.parse(query);
  const rows = await prisma.institute.findMany({
    where: {
      ...(state ? { state } : {}),
      ...(region ? { region } : {}),
      ...(type ? { type } : {}),
    },
    orderBy: { name: 'asc' },
  });
  return ok(rows);
}
