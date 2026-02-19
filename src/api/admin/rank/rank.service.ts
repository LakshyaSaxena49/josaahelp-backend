import { PrismaClient } from "@prisma/client";
import { rankFilterSchema } from "./rank.dto";
import { redisGet, redisSet } from "../../../services/cacheRedis";
import { makeKey } from "../../../utils/cacheKey";

const prisma = new PrismaClient();

const TTL = 60 * 5; // 5 minutes

export async function getRankTable(query: unknown) {
    const parsed = rankFilterSchema.parse(query);

    const {
        year,
        round,
        examName,
        instituteId,
        academicProgramId,
        quotaId,
        seatTypeId,
        genderId,
        page,
        pageSize,
    } = parsed;

    const cacheKey = makeKey("rankTable", parsed);
    const cached = await redisGet<any>(cacheKey);
    if (cached) return cached;

    const where = {
        year,
        round,
        examName,
        ...(instituteId ? { instituteId } : {}),
        ...(academicProgramId ? { academicProgramId } : {}),
        ...(quotaId ? { quotaId } : {}),
        ...(seatTypeId ? { seatTypeId } : {}),
        ...(genderId ? { genderId } : {}),
    };

    const [items, total] = await Promise.all([
        prisma.rank.findMany({
            where,
            skip: (page - 1) * pageSize,
            take: pageSize,
            orderBy: { openingRank: "asc" },
            include: {
                institute: { select: { name: true } },
                academicProgram: {
                    select: { stream: true, programType: true, duration: true },
                },
                quota: { select: { code: true } },
                seatType: { select: { code: true } },
                gender: { select: { name: true } },
            },
        }),
        prisma.rank.count({ where }),
    ]);

    const result = {
        items: items.map((r) => ({
            institute: r.institute.name,
            academicProgram: `${r.academicProgram.stream} : ${r.academicProgram.programType} : ${r.academicProgram.duration} Years`,
            quota: r.quota.code,
            seat: r.seatType.code,
            gender: r.gender.name,
            openingRank: r.openingRank,
            closingRank: r.closingRank,
        })),
        total,
        page,
        pageSize,
    };

    await redisSet(cacheKey, result, TTL);
    return result;
}
