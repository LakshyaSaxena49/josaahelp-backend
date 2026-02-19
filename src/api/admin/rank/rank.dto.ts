import { z } from "zod";

export const rankFilterSchema = z.object({
    year: z.coerce.number(),
    round: z.coerce.number(),
    examName: z.string().default("MAINS"),

    instituteId: z.coerce.number().optional(),
    academicProgramId: z.coerce.number().optional(),
    quotaId: z.coerce.number().optional(),
    seatTypeId: z.coerce.number().optional(),
    genderId: z.coerce.number().optional(),

    page: z.coerce.number().default(1),
    pageSize: z.coerce.number().default(20),
});
