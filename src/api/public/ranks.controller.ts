import { z } from 'zod';
import { prisma } from '../../lib/prisma';
import { ok } from '../../utils/response';

const addSchema = z.object({
  instituteId: z.number().int(),
  academicProgramId: z.number().int(),
  quotaId: z.number().int(),
  seatTypeId: z.number().int(),
  genderId: z.number().int(),
  year: z.number().int(),
  round: z.number().int(),
  examName: z.string(),
  openingRank: z.number().int(),
  closingRank: z.number().int(),
});

export async function addRank(body: unknown) {
  const data = addSchema.parse(body);
  const saved = await prisma.rank.create({ data });
  return ok(saved);
}

const querySchema = z.object({
  instituteId: z.number().int().optional(),
  academicProgramId: z.number().int().optional(),
  quotaId: z.number().int().optional(),
  seatTypeId: z.number().int().optional(),
  genderId: z.number().int().optional(),
  year: z.number().int().optional(),
  round: z.number().int().optional(),
  examName: z.string().optional(),
  page: z.number().int().optional().default(1),
  pageSize: z.number().int().optional().default(50),
});

export async function getRankData(query: unknown) {
  const { page, pageSize, ...filters } = querySchema.parse(query);
  const where = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== undefined));

  const [rows, total] = await Promise.all([
    prisma.rank.findMany({
      where,
      include: {
        institute: true,
        academicProgram: true,
        quota: true,
        seatType: true,
        gender: true,
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.rank.count({ where }),
  ]);

  return ok({ rows, page, pageSize, total });
}

// Simple "recommended colleges" example by rank threshold
const recSchema = z.object({
  targetRank: z.number().int(),
  year: z.number().int().optional(),
  seatTypeId: z.number().int().optional(),
  quotaId: z.number().int().optional(),
  genderId: z.number().int().optional(),
  examName: z.string().optional(),
  limit: z.number().int().optional().default(50),
});

export async function getRecommendedColleges(query: unknown) {
  const { targetRank, limit, ...rest } = recSchema.parse(query);
  const rows = await prisma.rank.findMany({
    where: {
      closingRank: { gte: targetRank }, // eligible
      ...Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined)),
    },
    include: { institute: true, academicProgram: true },
    orderBy: { closingRank: 'asc' },
    take: limit,
  });
  return ok(rows);
}
