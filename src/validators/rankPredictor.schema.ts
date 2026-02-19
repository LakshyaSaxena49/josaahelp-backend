import { z } from "zod";

export const rankPredictorSchema = z.object({
    examName: z.string().default("MAINS"),
    rank: z.number().int().positive(),

    quotaId: z.number().int().optional(),
    seatTypeId: z.number().int().optional(),
    genderId: z.number().int().optional(),

    instituteId: z.number().int().optional(),
    academicProgramId: z.number().int().optional(),

    year: z.number().int().optional(), // default: latest
});

export type RankPredictorInput = z.infer<typeof rankPredictorSchema>;
