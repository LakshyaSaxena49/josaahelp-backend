import { z } from 'zod';

export const RegisterAdminSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const NewsCreateSchema = z.object({
  title: z.string().min(3),
  body: z.string().min(10),
  link: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
  publishAt: z.string().datetime().optional(),
});

export const BlogCreateSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  content: z.string().min(20),
  coverUrl: z.string().url().optional(),
  isDraft: z.boolean().optional(),
});

export const ProgramCreateSchema = z.object({
  instituteId: z.number().int().positive(),
  name: z.string(),
  degree: z.string(),
  branch: z.string(),
  durationYrs: z.number().int().min(1).max(6).default(4),
});

export const TrendCreateSchema = z.object({
  instituteId: z.number().int(),
  programId: z.number().int().optional(),
  year: z.number().int(),
  metric: z.string(),
  value: z.number(),
  note: z.string().optional()
});

export const SeatMatrixCreateSchema = z.object({
  instituteId: z.number().int(),
  programId: z.number().int(),
  year: z.number().int(),
  quotaId: z.number().int(),
  genderId: z.number().int(),
  seats: z.number().int().min(0),
});

export const RankCutoffCreateSchema = z.object({
  instituteId: z.number().int(),
  programId: z.number().int(),
  year: z.number().int(),
  round: z.number().int().min(1),
  quotaId: z.number().int(),
  genderId: z.number().int(),
  openingRank: z.number().int().min(1),
  closingRank: z.number().int().min(1),
});

export const FeedbackCreateSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  message: z.string().min(5),
  source: z.string().optional(),
});

export const RecommendQuerySchema = z.object({
  year: z.number().int(),
  category: z.string().optional(), // quota code
  gender: z.string().optional(),   // gender code
  maxClosingRank: z.number().int().optional(),
  minClosingRank: z.number().int().optional(),
  round: z.number().int().optional(),
  preferredInstituteTypes: z.array(z.string()).optional(),
  preferredStates: z.array(z.string()).optional(),
});
