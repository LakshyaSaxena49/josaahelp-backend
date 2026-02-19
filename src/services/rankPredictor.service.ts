import { prisma } from "../lib/prisma";
import { RankPredictorInput } from "../validators/rankPredictor.schema";

export async function predictColleges(input: RankPredictorInput) {
    const {
        examName,
        rank,
        quotaId,
        seatTypeId,
        genderId,
        instituteId,
        academicProgramId,
        year,
    } = input;

    // Use latest year if not provided
    const targetYear =
        year ??
        (
            await prisma.rank.findFirst({
                where: { examName },
                orderBy: { year: "desc" },
                select: { year: true },
            })
        )?.year;

    if (!targetYear) {
        return { safe: [], moderate: [], ambitious: [] };
    }

    const rows = await prisma.rank.findMany({
        where: {
            examName,
            year: targetYear,
            quotaId,
            seatTypeId,
            genderId,
            ...(instituteId ? { instituteId } : {}),
            ...(academicProgramId ? { academicProgramId } : {}),
        },
        include: {
            institute: true,
            academicProgram: true,
        },
    });

    const safe: any[] = [];
    const moderate: any[] = [];
    const ambitious: any[] = [];

    for (const r of rows) {
        const cr = r.closingRank;

        const payload = {
            institute: r.institute.name,
            program: `${r.academicProgram.stream} : ${r.academicProgram.programType} (${r.academicProgram.duration} Years)`,
            openingRank: r.openingRank,
            closingRank: cr,
            year: r.year,
        };

        if (rank <= cr * 0.9) {
            safe.push(payload);
        } else if (rank <= cr) {
            moderate.push(payload);
        } else {
            ambitious.push(payload);
        }
    }

    return {
        safe: safe.sort((a, b) => a.closingRank - b.closingRank),
        moderate: moderate.sort((a, b) => a.closingRank - b.closingRank),
        ambitious: ambitious.sort((a, b) => a.closingRank - b.closingRank),
    };
}
